"use strict";
// Introduction dialog (P11-K). Static text only: what LUXENIEL is, who designed and built it, and the proprietary-use notice.
// It states what the product does TODAY; it never promises anything the capability map marks planned. The wording is mirrored in
// the web edition (platforms/web/about.js), the site generator, Android (AboutActivity) and iOS (AboutView); tests/test_about.py keeps them in step.
// Copyright holder and credit were supplied by the owner. Registration number, address and legal review are NOT supplied and are not claimed.
const LUX_ABOUT = {
  title: "Introduction to LUXENIEL",
  tagline: "The Light of Intelligence. From Light to Intelligence. From Intelligence to Wisdom.",
  paragraphs: [
    "LUXENIEL Intelligent System helps you understand a device, find its problems, check its security posture and plan improvements, using evidence the device itself reports.",
    "It works on your own computer first. Device inventory, diagnostics, the Device Passport, compatibility checks and reports run locally and need no internet connection. Nothing is uploaded unless you switch a cloud feature on in Settings, and cloud AI is off by default.",
    "Built-in agents (hardware, operating system, performance, security guardian, verification and reporting) work from stored observations and always show their evidence. Anything the system cannot know is reported as unknown rather than guessed. The Overview and the capability map state plainly what is available, limited, experimental or planned.",
  ],
  credit: "Designed and built by Mehdi Alireza.",
  copyright: "Copyright \u00a9 2026 Mehdi Alireza. All rights reserved.",
  legal: "LUXENIEL is proprietary software. No open-source licence is granted. Seeing or downloading it does not give permission to copy, modify, redistribute, sublicense or commercially exploit it. Third-party components keep their own licences (see NOTICE). Further legal details (registration, address) have not been supplied and are not claimed.",
};
(function () {
  const btn = document.getElementById("intro"), dlg = document.getElementById("intro-dlg");
  if (!btn || !dlg) return;
  const mk = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
  const close = mk("button", "Close"); close.type = "button";
  const h = mk("h2", LUX_ABOUT.title); h.id = "intro-h";
  dlg.setAttribute("aria-labelledby", "intro-h");
  dlg.replaceChildren(h, mk("p", LUX_ABOUT.tagline, "eyebrow"), ...LUX_ABOUT.paragraphs.map(t => mk("p", t)),
    mk("p", LUX_ABOUT.credit, "intro-credit"), mk("p", LUX_ABOUT.copyright, "intro-credit"), mk("p", LUX_ABOUT.legal, "hint"), close);
  const open = () => { if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", ""); };
  const shut = () => { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); btn.focus(); };
  btn.addEventListener("click", open);
  close.addEventListener("click", shut);
  dlg.addEventListener("click", e => { if (e.target === dlg) shut(); });   // click on the backdrop
})();
