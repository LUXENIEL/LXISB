"use strict";
// Registers the offline shell and shows the browser's own online/offline report. navigator.onLine only says whether the browser has a
// network interface; it is not proof that any server is reachable, and the text says so.
(function () {
  const chip = document.getElementById("net-chip");
  const draw = () => {
    const on = navigator.onLine !== false;
    if (chip) { chip.dataset.state = on ? "online" : "offline"; chip.textContent = on ? "Online (browser report)" : "Offline: local features still work"; }
  };
  draw(); addEventListener("online", draw); addEventListener("offline", draw);
  if ("serviceWorker" in navigator && (isSecureContext || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* not installable here (e.g. file:// or blocked); the page still works online */ }));
  }
})();
