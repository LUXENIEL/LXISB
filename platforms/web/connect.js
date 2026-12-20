"use strict";
// Connect mode (ADR-0042). The ONLY script allowed to use fetch. It talks to exactly one origin, taken from the page's own
// <meta name="luxeniel-backend">, which scripts/web_configure.py also writes into this page's CSP connect-src. Unconfigured => inert.
const cid = id => document.getElementById(id);
const csay = t => { cid("msg").textContent = t; };
const BACKEND = (document.querySelector('meta[name="luxeniel-backend"]') || {}).content || "";
let token = "";                                                    // memory only; never written to storage or the URL

async function post(path, payload) {
  if (!BACKEND) throw new Error("No backend is configured for this page.");
  let r;
  try {
    r = await fetch(BACKEND + path, { method: "POST", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", cache: "no-store",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(payload) });
  } catch (e) { throw new Error("Could not reach the backend."); }
  let env; try { env = await r.json(); } catch (e) { throw new Error("Backend returned a non-JSON answer (HTTP " + r.status + ")."); }
  if (!env || typeof env !== "object") throw new Error("Unexpected answer from the backend.");
  if (!env.ok) throw new Error(((env.error && env.error.code) || "error") + " (HTTP " + r.status + ")");
  return env;
}
const call = (operation, params) => post("/api/call", { operation, params: params || {} });
const row = (...cells) => { const tr = document.createElement("tr"); for (const c of cells) { const td = document.createElement("td"); if (c instanceof Node) td.append(c); else td.textContent = c === null || c === undefined ? "unknown" : String(c); tr.append(td); } return tr; };
const btn = (text, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.addEventListener("click", fn); return b; };

async function showRemote(c, d) {
  try {
    const rec = (await post("/api/remote", { action: "get", collector_id: c, device_id: d })).data;
    const r = await classify(parseStrict(rec.canonical_json), rec.canonical_json);
    renderImported(cid("detail"), r, "Source: collector " + c + " via backend (remote_collector), received " + rec.received_at + "; not observed by this browser. ");
    csay("Pushed passport loaded.");
  } catch (e) { csay("Failed: " + e.message); }
}
async function showFindings(id) {
  try {
    const env = await call("findings.list", { device_id: id }), box = cid("detail"), f = env.data.items;
    box.replaceChildren(vel("h3", `Findings for ${id} (${f.length}) - source: backend (remote_backend)`), ...f.map(x => vel("p", `${x.severity} / ${x.classification}: ${x.observed}`)));
    csay("Findings loaded.");
  } catch (e) { csay("Failed: " + e.message); }
}
async function showPassport(id) {
  try {
    const d = (await call("passport.build", { device_id: id, format: "json" })).data, box = cid("detail");
    const r = await classify(parseStrict(d.canonical_json), d.canonical_json);
    renderImported(box, r, "Source: backend (remote_backend), not observed by this browser. ");
    csay("Passport loaded.");
  } catch (e) { csay("Failed: " + e.message); }
}
cid("connect").addEventListener("click", async () => {
  token = cid("token").value.trim(); cid("token").value = "";
  try {
    const info = (await call("app.info")).data, dl = cid("info-dl"), items = [["platform", info.platform], ["profile", info.profile], ["cloud AI enabled", info.cloud_enabled], ["contract", info.contract]];
    for (const [k, v] of Object.entries(info.implementation)) items.push(["implementation: " + k, v]);
    dl.replaceChildren(...items.flatMap(([k, v]) => [vel("dt", k), vel("dd", String(v))])); cid("info").hidden = false;
    const devs = (await call("device.list")).data.items;
    cid("dev-rows").replaceChildren(...devs.map(d => row(d.label || d.device_id, d.kind, d.identity_strength, (() => { const s = document.createElement("span"); s.append(btn("Findings", () => showFindings(d.device_id)), btn("Passport", () => showPassport(d.device_id))); return s; })())));
    cid("devs").hidden = false;
    let rem = null;
    try { rem = (await post("/api/remote", { action: "list" })).data.items; } catch (e) { rem = null; }   // backend without collector storage: section stays hidden
    if (rem) cid("rem-rows").replaceChildren(...rem.map(x => row(x.label || x.device_id, x.collector_id, x.received_at, btn("View", () => showRemote(x.collector_id, x.device_id)))));
    cid("remote").hidden = !rem; csay(`Connected. ${devs.length} device(s)` + (rem ? `, ${rem.length} pushed passport(s).` : "."));
  } catch (e) { token = ""; cid("info").hidden = true; cid("devs").hidden = true; cid("remote").hidden = true; cid("detail").replaceChildren(); csay("Not connected: " + e.message); }
});
cid("where").textContent = BACKEND ? "Backend origin: " + BACKEND : "This copy of the page is not configured with a backend, so it makes no network requests.";
csay(BACKEND ? "Ready." : "Not configured.");
