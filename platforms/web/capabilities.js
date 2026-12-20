"use strict";
// Browser capability detection (CONTRACT-WEB-001). Every row is source=browser, method named, confidence stated.
// Values are what the browser REPORTS; browsers may cap, mask or spoof them. Nothing is sent anywhere.
const NOT_AVAILABLE = ["Installed software list", "Drivers", "Firmware / BIOS / UEFI data", "Serial numbers and hardware IDs", "Disk or battery health (SMART)",
  "Running processes", "Local network devices", "Other applications' files", "Exact RAM size (deviceMemory is a coarse, capped hint)"];

function row(id, status, value, method, limitation, confidence) {
  return { id, status, value: value === undefined ? null : value, source: "browser", provenance: "browser_reported", method, confidence, limitation: limitation || "", observed_at: Date.now() / 1000 };
}
function probe(id, method, fn, limitation, confidence = 0.6) {
  try { const v = fn(); return v === undefined ? row(id, "unavailable", null, method, limitation || "API not exposed by this browser", 1.0) : row(id, "available", v, method, limitation, confidence); }
  catch (e) { return row(id, "restricted", null, method, "Blocked or failed: " + (e && e.name || "error"), 1.0); }
}
function webglInfo() {
  const c = document.createElement("canvas"), gl = c.getContext("webgl") || c.getContext("experimental-webgl");
  if (!gl) return undefined;
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  return ext ? { vendor: gl.getParameter(ext.UNMASKED_VENDOR_WEBGL), renderer: gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) } : { vendor: "masked", renderer: "masked" };
}
function storageWorks(kind) { const s = window[kind]; const k = "__lux_probe"; s.setItem(k, "1"); s.removeItem(k); return true; }

async function detectCapabilities() {
  const n = navigator, out = [];
  out.push(probe("browser.secure_context", "window.isSecureContext", () => window.isSecureContext, "", 1.0));
  out.push(probe("browser.online", "navigator.onLine", () => n.onLine, "Only says whether the browser thinks it has a network link", 0.5));
  out.push(probe("browser.user_agent", "navigator.userAgent", () => n.userAgent, "Can be changed or reduced by the browser", 0.4));
  out.push(probe("browser.platform_brands", "navigator.userAgentData", () => n.userAgentData ? { mobile: n.userAgentData.mobile, brands: n.userAgentData.brands.map(b => b.brand + " " + b.version) } : undefined, "Chromium only", 0.5));
  out.push(probe("cpu.logical_count", "navigator.hardwareConcurrency", () => n.hardwareConcurrency, "May be capped for privacy; not the physical core count", 0.5));
  out.push(probe("ram.device_memory_gb", "navigator.deviceMemory", () => n.deviceMemory, "Chromium only; rounded and capped (max 8)", 0.4));
  out.push(probe("gpu.webgl", "WebGL WEBGL_debug_renderer_info", webglInfo, "May be masked; no VRAM size", 0.4));
  out.push(probe("gpu.webgpu", "navigator.gpu", () => n.gpu ? true : undefined, "Presence only; adapter details not read", 0.8));
  out.push(probe("display.screen", "window.screen", () => ({ width: screen.width, height: screen.height, pixel_ratio: window.devicePixelRatio }), "", 0.8));
  out.push(probe("locale.language", "navigator.language", () => n.language, "", 0.8));
  out.push(probe("storage.local", "localStorage write test", () => storageWorks("localStorage"), "", 1.0));
  out.push(probe("storage.indexeddb", "indexedDB", () => window.indexedDB ? true : undefined, "Presence only", 0.8));
  out.push(probe("offline.service_worker", "navigator.serviceWorker", () => n.serviceWorker ? true : undefined, "Needs HTTPS or localhost", 0.8));
  out.push(probe("fs.file_input", "File API", () => typeof FileReader === "function" ? true : undefined, "Import works through a file picker only", 1.0));
  if (n.getBattery) {
    try { const b = await n.getBattery(); out.push(row("power.battery", "available", { level: b.level, charging: b.charging }, "navigator.getBattery", "Chromium only; no health or cycle count", 0.5)); }
    catch (e) { out.push(row("power.battery", "restricted", null, "navigator.getBattery", "Blocked", 1.0)); }
  } else out.push(row("power.battery", "unavailable", null, "navigator.getBattery", "API not exposed by this browser", 1.0));
  if (n.storage && n.storage.estimate) {
    try { const e = await n.storage.estimate(); out.push(row("storage.quota_mb", "available", { usage: Math.round(e.usage / 1048576), quota: Math.round(e.quota / 1048576) }, "navigator.storage.estimate", "Browser quota for this site, not disk size", 0.5)); }
    catch (e) { out.push(row("storage.quota_mb", "restricted", null, "navigator.storage.estimate", "Blocked", 1.0)); }
  }
  return { format: "luxeniel.web.browser_report/1", contract: "CONTRACT-WEB-001", generated_at: Date.now() / 1000, capabilities: out, not_available: NOT_AVAILABLE };
}
