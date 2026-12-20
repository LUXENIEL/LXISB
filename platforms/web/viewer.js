"use strict";
// Passport / browser-report import. Imported files are UNTRUSTED data: validated, size-capped, rendered with textContent only.
// Everything shown is tagged provenance=user_supplied (never "directly observed by this browser").
const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
const PASSPORT_REQUIRED = ["schema_version", "passport_id", "generated_at", "device", "sections", "diagnostics", "known_limitations", "content_hash"];
const vel = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };

// Python sorts object keys by code point; JS `<` compares UTF-16 units, which orders an astral character before U+E000..U+FFFF (P10-F2).
function cmpCodePoints(a, b) {
  const x = Array.from(a, c => c.codePointAt(0)), y = Array.from(b, c => c.codePointAt(0));
  for (let i = 0; i < x.length && i < y.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  return x.length - y.length;
}
function canon(text, skipTop) {                           // Canonical form of Python json.dumps(sort_keys, separators=(",",":"), ensure_ascii=False).
  let i = 0, depth = 0;                           // Number lexemes are kept as written: JSON.parse would turn 1.0 into 1 and break the hash.
  const ws = () => { while (" \t\n\r".includes(text[i])) i++; };
  const val = () => {
    ws(); const c = text[i];
    if (c === "{") { i++; const top = depth++ === 0, o = []; ws(); if (text[i] === "}") { i++; depth--; return "{}"; }
      for (;;) { ws(); const k = str(); ws(); i++; const v = val(); if (!(top && k === skipTop)) o.push([k, v]); ws(); if (text[i++] === "}") break; }
      depth--; return "{" + o.sort((x, y) => cmpCodePoints(x[0], y[0])).map(([k, v]) => JSON.stringify(k) + ":" + v).join(",") + "}"; }
    if (c === "[") { i++; const a = []; ws(); if (text[i] === "]") { i++; return "[]"; }
      for (;;) { a.push(val()); ws(); if (text[i++] === "]") break; } return "[" + a.join(",") + "]"; }
    if (c === '"') return JSON.stringify(str());
    const m = /^(?:true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(text.slice(i, i + 64));
    i += m[0].length; return m[0];
  };
  const str = () => { const st = i; i++; while (text[i] !== '"') i += text[i] === "\\" ? 2 : 1; i++; return JSON.parse(text.slice(st, i)); };
  return val();
}
async function sha256(text) {
  if (!(window.crypto && crypto.subtle)) return null;
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, "0")).join("");
}
function parseStrict(text) {
  if (text.length > MAX_IMPORT_BYTES) throw new Error("File is larger than 2 MiB.");
  let v; try { v = JSON.parse(text); } catch (e) { throw new Error("Not valid JSON."); }
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error("Expected a JSON object.");
  return v;
}
async function classify(v, text) {
  if (v.format === "luxeniel.web.browser_report/1") {
    if (!Array.isArray(v.capabilities)) throw new Error("Browser report has no capabilities list.");
    return { kind: "browser_report", doc: v, integrity: "none" };
  }
  const missing = PASSPORT_REQUIRED.filter(k => !(k in v));
  if (missing.length) throw new Error("Not a Luxeniel Device Passport (missing: " + missing.join(", ") + ").");
  const h = await sha256(canon(text, "content_hash"));
  const integrity = h === null ? "unchecked" : ("sha256:" + h === v.content_hash ? "hash_matches" : "hash_mismatch");
  return { kind: "passport", doc: v, integrity };
}
function renderValue(v) { return typeof v === "object" && v !== null ? JSON.stringify(v) : String(v); }
function renderImported(box, r, note) {
  const d = r.doc, frag = document.createDocumentFragment();
  frag.append(vel("p", (note || "Source: file you chose (user_supplied). This page did not observe this device. ") + (r.kind === "passport"
    ? { hash_matches: "Integrity hash matches; this detects modification only and is NOT a signature or proof of origin.", hash_mismatch: "WARNING: integrity hash does NOT match; the file was changed or is not genuine.", unchecked: "Integrity could not be checked (needs a secure context)." }[r.integrity]
    : "Browser reports carry no integrity hash.")));
  if (r.kind === "passport") {
    frag.append(vel("h3", "Device: " + renderValue(d.device.label || d.device.id)));
    for (const [name, sec] of Object.entries(d.sections)) {
      const a = document.createElement("article");
      a.append(vel("h4", `${name} (${sec && sec.status})`));
      const dl = document.createElement("dl");
      for (const it of (sec && Array.isArray(sec.items) ? sec.items : [])) dl.append(vel("dt", String(it.key)), vel("dd", `${renderValue(it.value)} [${it.provenance}, confidence ${it.confidence}]`));
      a.append(dl);
      for (const l of (sec && sec.limitations || [])) a.append(vel("p", "Limitation: " + renderValue(l)));
      frag.append(a);
    }
    const f = (d.diagnostics && d.diagnostics.findings) || [];
    frag.append(vel("h4", `Findings (${f.length})`));
    for (const x of f) frag.append(vel("p", `${x.severity} / ${x.classification}: ${x.observed}`));
    for (const l of d.known_limitations) frag.append(vel("p", "Known limitation: " + renderValue(l)));
  } else {
    for (const c of d.capabilities) frag.append(vel("p", `${renderValue(c.id)}: ${renderValue(c.status)} ${renderValue(c.value)}`));
  }
  box.replaceChildren(frag);
}
