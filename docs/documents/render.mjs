// Renders the HTML documents in src/ to PDFs in pdf/, using headless Chrome.
//
//   node docs/documents/render.mjs                 # all documents
//   node docs/documents/render.mjs proposal        # one document (file name without .html)
//   node docs/documents/render.mjs --preview <dir> # also save a PNG of every page, for review
//
// Each source sets its own page size with @page, so slides come out 16:9 and the rest A4.
import { spawn, execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SRC = join(here, "src");
const OUT = join(here, "pdf");

// Output file names, in the order they're rendered
const DOCS = {
  "company-profile": "Echobeam-Company-Profile-2026.pdf",
  "outbound-targeted": "Echobeam-Outbound-Offer-Targeted-Template.pdf",
  "outbound-seasonal": "Echobeam-Outbound-Offer-Year-End-Template.pdf",
  proposal: "Echobeam-Proposal-Template.pdf",
};

const args = process.argv.slice(2);
const previewAt = args.indexOf("--preview");
const previewDir = previewAt >= 0 ? args[previewAt + 1] : null;
const only = args.filter((a, i) => !a.startsWith("--") && !(previewAt >= 0 && i === previewAt + 1));
const available = (await readdir(SRC)).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
const names = Object.keys(DOCS).filter((n) => available.includes(n) && (only.length === 0 || only.includes(n)));

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9341;
const profile = await mkdtemp(join(tmpdir(), "eb-docs-"));
const cache = join(profile, "img");
await mkdir(cache);
const run = promisify(execFile);
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 60 && !target; i++) {
  await sleep(250);
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) throw new Error("Chrome did not start");

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { (m.error ? pending.get(m.id).reject : pending.get(m.id).resolve)(m.error ?? m.result); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;

await send("Page.enable");
await mkdir(OUT, { recursive: true });
if (previewDir) await mkdir(previewDir, { recursive: true });

for (const name of names) {
  await send("Page.navigate", { url: pathToFileURL(join(SRC, `${name}.html`)).href });
  // Wait for fonts and every image before printing
  await sleep(600);
  await evaluate(`(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.complete ? 0 : new Promise((r) => { img.onload = img.onerror = r; })));
    return true;
  })()`);
  await sleep(300);
  const broken = await evaluate(`[...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src"))`);
  if (broken.length) console.warn(`  ${name}: missing images`, broken);

  // Keep the PDFs small enough to email: swap every photo for a 2000px JPEG copy.
  // Chrome embeds JPEGs as they are; WebP and PNG would be re-encoded much larger.
  const srcs = await evaluate(`[...new Set([...document.images].filter((i) => i.naturalWidth && !i.src.endsWith(".svg")).map((i) => i.src))]`);
  const swap = {};
  for (const src of srcs) {
    const file = fileURLToPath(src);
    const out = join(cache, `${createHash("md5").update(file).digest("hex")}.jpg`);
    if (!existsSync(out)) await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "72", "-Z", "2000", file, "--out", out]);
    swap[src] = pathToFileURL(out).href;
  }
  await evaluate(`(async () => {
    const swap = ${JSON.stringify(swap)};
    await Promise.all([...document.images].filter((i) => swap[i.src]).map((img) => new Promise((r) => { img.onload = img.onerror = r; img.src = swap[img.src]; })));
    return true;
  })()`);

  const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
  await writeFile(join(OUT, DOCS[name]), Buffer.from(pdf.data, "base64"));

  const pages = await evaluate(`[...document.querySelectorAll(".page")].map((p) => { const r = p.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })`);
  console.log(`${DOCS[name]}  (${pages.length} pages)`);

  if (previewDir) {
    const width = Math.max(...pages.map((p) => p.w)) + 48;
    await send("Emulation.setDeviceMetricsOverride", { width: Math.ceil(width), height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(300);
    const fresh = await evaluate(`[...document.querySelectorAll(".page")].map((p) => { const r = p.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; })`);
    for (const [i, p] of fresh.entries()) {
      const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: p.x, y: p.y, width: p.w, height: p.h, scale: 1 } });
      await writeFile(join(previewDir, `${name}-${String(i + 1).padStart(2, "0")}.png`), Buffer.from(shot.data, "base64"));
    }
    await send("Emulation.clearDeviceMetricsOverride");
  }
}

ws.close();
await new Promise((r) => { chrome.once("exit", r); chrome.kill(); });
await rm(profile, { recursive: true, force: true }).catch(() => {});
