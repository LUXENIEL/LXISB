"use strict";
const wid = id => document.getElementById(id);
const say = t => { wid("msg").textContent = t; };
let lastReport = null;
function saveFile(name, text) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
wid("detect").addEventListener("click", async () => {
  try {
    lastReport = await detectCapabilities();
    const tb = wid("caps").querySelector("tbody");
    tb.replaceChildren(...lastReport.capabilities.map(c => { const tr = document.createElement("tr"); for (const t of [c.id, c.status, c.value === null ? "unknown" : (typeof c.value === "object" ? JSON.stringify(c.value) : String(c.value)), c.limitation]) tr.append(vel("td", t)); return tr; }));
    wid("caps").hidden = false; wid("h-no").hidden = false; wid("no").hidden = false; wid("save-caps").hidden = false;
    wid("no").replaceChildren(...lastReport.not_available.map(t => vel("li", t)));
    say("Browser check finished. Values are what the browser reports.");
  } catch (e) { say("Check failed: " + e.message); }
});
wid("save-caps").addEventListener("click", () => { if (lastReport) saveFile("luxeniel-browser-report.json", JSON.stringify(lastReport, null, 2)); });
wid("file").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    if (f.size > MAX_IMPORT_BYTES) throw new Error("File is larger than 2 MiB.");
    const text = await f.text(); renderImported(wid("imported"), await classify(parseStrict(text), text)); say("Imported (user_supplied).");
  } catch (err) { wid("imported").replaceChildren(); say("Import refused: " + err.message); }
});
say("Ready.");
