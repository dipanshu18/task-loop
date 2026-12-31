#!/usr/bin/env node
// Measures a rendered page: type, spacing, colour, icons, motion, and layout problems.
// Usage: node look.mjs [--full] [--click selector] <url> [width=1280] [screenshot.png]
// Logged-in page: start Chrome with --remote-debugging-port=N, open it, then CDP=N node look.mjs <url>
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let full = false;
const clicks = [], pos = [];
const rawArgs = process.argv.slice(2);
for (let i = 0; i < rawArgs.length; i++) {
	if (rawArgs[i] === "--full") full = true;
	else if (rawArgs[i] === "--click" && rawArgs[i + 1]) clicks.push(rawArgs[++i]);
	else pos.push(rawArgs[i]);
}
const [url, w = "1280", shot] = pos;
if (!url || typeof WebSocket === "undefined") {
	console.log(url ? "needs Node 22 or newer" : "usage: look.mjs [--full] [--click selector] <url> [width] [screenshot.png]");
	process.exit(2);
}
const width = Number(w);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function measure(phone) {
	const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n);
	const add = (m, k, n = 1) => k && m.set(k, (m.get(k) || 0) + n);
	const type = new Map(), space = new Map(), radius = new Map(), ink = new Map(), ground = new Map();
	const icons = new Map(), motion = new Map(), shadow = new Set(), problems = new Map();
	const name = (e) => {
		const t = (e.getAttribute("aria-label") || e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 28);
		return `<${e.tagName.toLowerCase()}>${t ? ` "${t}"` : ""}`;
	};
	const flag = (kind, e, extra = "") => {
		if (!problems.has(kind)) problems.set(kind, []);
		problems.get(kind).push(name(e) + extra);
	};
	const px = (v) => Math.round(Number.parseFloat(v) * 10) / 10 || 0;
	const vw = document.documentElement.clientWidth;
	const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
	for (const e of document.body.querySelectorAll("*")) {
		if (!seen(e)) continue;
		const r = e.getBoundingClientRect();
		if (r.width < 2 || r.height < 2) continue;
		const s = getComputedStyle(e);
		if (e.tagName === "svg") {
			if (r.width <= 48) {
				const shape = e.querySelector("path,circle,rect,line,polyline,polygon");
				const sw = px(s.strokeWidth) || (shape ? px(getComputedStyle(shape).strokeWidth) : 0);
				add(icons, `${Math.round(r.width)}px stroke ${sw}`);
			}
			continue;
		}
		if (e.closest("svg")) continue;
		const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join("");
		if (own) {
			const lh = s.lineHeight === "normal" ? "normal" : (Number.parseFloat(s.lineHeight) / Number.parseFloat(s.fontSize)).toFixed(2);
			add(type, `${s.fontFamily.split(",")[0].replace(/"/g, "")} ${px(s.fontSize)}/${lh} w${s.fontWeight}${s.letterSpacing === "normal" ? "" : ` ls${(Number.parseFloat(s.letterSpacing) / Number.parseFloat(s.fontSize)).toFixed(2)}em`}`, own.length);
			add(ink, s.color, own.length);
			if (e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(s.overflowX) && s.textOverflow !== "ellipsis") flag("text cut off", e);
			if (e.tagName === "P" && own.length > 120 && r.width / (Number.parseFloat(s.fontSize) * 0.5) > 90) flag("line too long", e);
		}
		if (s.display !== "inline") {
			for (const k of ["paddingTop", "paddingLeft", "rowGap", "columnGap", "marginTop", "marginBottom"]) {
				const v = Math.abs(px(s[k]));
				if (v >= 2 && v <= 160) add(space, v);
			}
		}
		if (px(s.borderTopLeftRadius)) add(radius, s.borderTopLeftRadius.includes("%") || px(s.borderTopLeftRadius) > 99 ? "round" : px(s.borderTopLeftRadius));
		if (!/, 0\)$|transparent/.test(s.backgroundColor)) add(ground, s.backgroundColor, Math.round((r.width * r.height) / 1000));
		if (s.boxShadow !== "none") shadow.add(s.boxShadow);
		if (Number.parseFloat(s.transitionDuration) > 0) add(motion, `${s.transitionProperty.slice(0, 40)} ${s.transitionDuration.split(",")[0]} ${s.transitionTimingFunction.split(/,(?![^(]*\))/)[0]}`);
		if (r.right > vw + 1 && s.position !== "fixed") {
			let p = e.parentElement;
			while (p && !/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)) p = p.parentElement;
			if (!p || p === document.body || p === document.documentElement) flag("wider than the page", e, ` +${Math.round(r.right - vw)}px`);
		}
		if (e.matches("button,a[href],input,select,textarea,[role=button],[role=tab],[role=checkbox]") && !(s.display === "inline" && e.closest("p,li"))) {
			const min = phone ? 44 : 24;
			// A hit area may be extended with a pseudo-element or a wrapping label.
			const grown = ["::before", "::after"].some((q) => { const a = getComputedStyle(e, q); return a.content !== "none" && a.position === "absolute"; });
			if ((r.height < min - 0.5 || r.width < min - 0.5) && !grown && !e.closest("label")) flag(`target under ${min}px`, e, ` ${Math.round(r.width)}x${Math.round(r.height)}`);
			if (!(e.textContent.trim() || e.getAttribute("aria-label") || e.title || e.labels?.length || e.getAttribute("aria-labelledby") || e.placeholder || e.querySelector("[aria-label],img[alt]"))) flag("control without a name", e);
		}
		const kids = [...e.children].filter((k) => seen(k) && !/absolute|fixed/.test(getComputedStyle(k).position) && k.getBoundingClientRect().height > 2);
		if (kids.length > 1 && s.display !== "inline") {
			const b = kids.map((k) => k.getBoundingClientRect());
			for (let i = 1; i < b.length; i++) {
				const dx = Math.abs(b[i].left - b[0].left);
				if (b[i].top >= b[i - 1].bottom - 1 && dx > 0.9 && dx < 4 && !/center|right|end/.test(s.textAlign + s.alignItems)) { flag("left edges almost line up", kids[i], ` off by ${dx.toFixed(1)}px`); break; }
			}
			if (s.display.includes("flex") && s.flexDirection === "row" && s.alignItems === "center") continue;
			if (s.display.includes("flex") && s.flexDirection === "row" && s.flexWrap === "nowrap") {
				const i = kids.findIndex((k) => k.tagName === "svg");
				if (i >= 0) { const o = b[i ? 0 : 1], d = Math.abs(b[i].top + b[i].height / 2 - (o.top + o.height / 2)); if (d > 1.5 && o.height < 30) flag("icon and text not on one line", e, ` off by ${d.toFixed(1)}px`); }
			}
		}
	}
	// Feedback is written in rules, not in the resting style, so read the stylesheets.
	const rules = { hover: 0, press: 0, enter: 0 };
	const walk = (list) => {
		for (const r of list) {
			const t = r.selectorText || "";
			if (t.includes(":hover")) rules.hover++;
			if (t.includes(":active")) rules.press++;
			if (/@starting-style|starting-style|ending-style|data-(open|closed|state)/.test(t) || r.constructor.name === "CSSStartingStyleRule" || r.constructor.name === "CSSKeyframesRule") rules.enter++;
			if (r.cssRules) walk(r.cssRules);
		}
	};
	let hidden = 0;
	for (const sheet of document.styleSheets) { try { walk(sheet.cssRules); } catch { hidden++; } }
	if (!hidden && document.querySelector("button,a[href]")) {
		if (!rules.hover) problems.set("no hover feedback in any stylesheet", [""]);
		if (!rules.press) problems.set("no press feedback in any stylesheet", [""]);
	}
	const total = [...space.values()].reduce((a, b) => a + b, 0);
	const off = [...space].filter(([v]) => v % 4 && v !== 2 && v !== 6);
	const fmt = (m, n) => top(m, n).map(([k, c]) => `${k} (${c})`).join(", ") || "none";
	const sizes = new Set([...type.keys()].map((k) => k.match(/ ([\d.]+)\//)?.[1]));
	return [
		`type (by characters): ${top(type, 9).map(([k, c]) => `${k} (${c})`).join("; ")}`,
		`sizes: ${[...sizes].sort((a, b) => a - b).join(", ")}`,
		`spacing: ${fmt(space, 12)}`,
		`off the 4px grid: ${total ? Math.round((off.reduce((a, [, c]) => a + c, 0) / total) * 100) : 0}%${off.length ? ` ${top(new Map(off), 8).map(([k]) => k).join(", ")}` : ""}`,
		`radius: ${fmt(radius, 6)}`, `text colours: ${fmt(ink, 6)}`, `grounds (by area): ${fmt(ground, 6)}`,
		`shadows: ${shadow.size}`, `icons: ${fmt(icons, 6)}`, `motion: ${fmt(motion, 6)}`,
		`feedback rules: hover ${rules.hover}, press ${rules.press}, enter or exit ${rules.enter}${hidden ? ` (${hidden} stylesheets unreadable)` : ""}`,
		problems.size ? `problems:\n${[...problems].map(([k, v]) => `  ${k} (${v.length}): ${[...new Set(v)].slice(0, 5).join(" | ")}`).join("\n")}` : "problems: none",
	].join("\n");
}

const chrome = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && existsSync(p));
let port = process.env.CDP, proc, dir;
const stop = async () => {
	if (!proc) return;
	const gone = new Promise((r) => proc.once("exit", r));
	proc.kill();
	await Promise.race([gone, sleep(3000)]);
	rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
};
try {
	if (!port) {
		if (!chrome) throw new Error("Chrome not found: set CHROME=/path/to/chrome");
		dir = mkdtempSync(join(tmpdir(), "look-"));
		proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });
		const f = join(dir, "DevToolsActivePort");
		for (let i = 0; i < 100 && !existsSync(f); i++) await sleep(100);
		await sleep(100);
		port = readFileSync(f, "utf8").split("\n")[0];
	}
	const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
	const own = !process.env.CDP;
	const tab = tabs.find((t) => t.type === "page" && (own || t.url.startsWith(url)));
	if (!tab) throw new Error(`no open tab at ${url}`);
	const ws = new WebSocket(tab.webSocketDebuggerUrl);
	await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
	let id = 0;
	const wait = new Map();
	ws.onmessage = (m) => { const d = JSON.parse(m.data); wait.get(d.id)?.(d); wait.delete(d.id); };
	const send = (method, params = {}) => new Promise((ok, no) => {
		wait.set(++id, (d) => (d.error ? no(new Error(d.error.message)) : ok(d.result)));
		ws.send(JSON.stringify({ id, method, params }));
	});
	await send("Emulation.setDeviceMetricsOverride", { width, height: width < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 600 });
	if (own) {
		const nav = await send("Page.navigate", { url });
		if (nav.errorText) throw new Error(nav.errorText);
		const ready = "document.readyState==='complete' && document.fonts.status==='loaded'";
		for (let i = 0; i < 60; i++) { await sleep(250); if ((await send("Runtime.evaluate", { expression: ready })).result.value) break; }
		await sleep(1200);
	}
	for (const sel of clicks) {
		const clicked = await send("Runtime.evaluate", { expression: `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return false; el.click(); return true; })()`, returnByValue: true });
		if (!clicked.result.value) throw new Error(`--click selector not found: ${sel}`);
		await sleep(300);
	}
	const out = await send("Runtime.evaluate", { expression: `(${measure})(${width < 600})`, returnByValue: true });
	if (out.exceptionDetails) throw new Error(out.exceptionDetails.exception?.description);
	console.log(`${url} at ${width}px\n${out.result.value}`);
	if (shot) { writeFileSync(shot, Buffer.from((await send("Page.captureScreenshot", { format: shot.endsWith("png") ? "png" : "jpeg", captureBeyondViewport: full })).data, "base64")); console.log(`screenshot: ${shot}`); }
	if (!own) await send("Emulation.clearDeviceMetricsOverride");
	ws.close();
	await stop();
} catch (e) {
	await stop();
	console.log(`could not measure: ${e.message ?? e}`);
	process.exit(1);
}
