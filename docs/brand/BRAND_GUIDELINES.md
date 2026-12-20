# LUXENIEL Brand Guidelines (v1, Phase 11 P11-B)

Tagline: **LUXENIEL — The Light of Intelligence.** Philosophy: *From Light to Intelligence. From Intelligence to Wisdom.*

## 1. Source of truth
`assets/brand/source/luxeniel-logo-original.png` (1536×1024, 8-bit RGB, **opaque, no alpha**, pure-black background, SHA-256 in `SHA256SUMS`) is never edited. Every other asset is derived by `scripts/build_brand_assets.py` using only crop, black-plate letterboxing and Lanczos resampling. There is no redraw and no recolour. Re-running the script reproduces the files.

## 2. What the logo is (measured)
- **Symbol**: a diamond/crystal pendant between two curved diamond-set arms, flanked by pearl-white and gold wings, with a four-point star above.
- **Wordmark**: "LUXENIEL" in a gold-and-diamond serif with a swash X, a gold rule with two diamond ornaments below.
- **Palette** (sampled from the image): gold `#E69A23` (median), highlight gold `#FDDC64`, glow `#FFFA76`, ivory/diamond white `#FBF9F5`, pearl cream `#DFCFC2`, background `#000000`.
- **Limitation:** the artwork contains soft glow and reflections that blend into black. It cannot be made transparent or placed on a light background without visible halos. **All variants therefore keep a black plate. There is no true "light-background variant" and none is faked.** On light surfaces place the logo on a black panel (§4).

## 3. Variants (`assets/brand/`)
| File | Use |
|---|---|
| `logo/luxeniel-logo-full*.png` (1200/600/300 w) | hero, splash, About, docs |
| `logo/luxeniel-symbol.png`, `luxeniel-mark-{40,56,80}h.png` | narrow headers, loading, empty states |
| `logo/luxeniel-wordmark.png` | footers, installer banners |
| `logo/luxeniel-header-{48,64,96}h.png` | application header lockup (symbol + wordmark) |
| `icons/luxeniel-icon-*.png`, `luxeniel.ico`, `favicon.ico` | app/desktop/web icons (symbol on black, 10% padding) |
| `icons/pwa-maskable-{192,512}.png` | PWA maskable (symbol inside central safe zone) |
| `icons/android/mipmap-*/ic_launcher.png` + `ic_launcher_foreground_opaque.png` | Android legacy + adaptive foreground (background colour `#000000`) |
| `icons/ios/AppIcon-*.png` | iOS sizes, opaque, square (iOS applies its own mask) |
| `splash/*.png` | portrait/landscape/square launch screens |

## 4. Rules
- **Clear space:** at least 12% of the symbol height on every side. **Minimum size:** symbol ≥ 24 px tall, full lockup ≥ 48 px tall; below that use the symbol only; below 24 px use the 16–32 px icon (detail is lost, expect only the gold/white silhouette).
- Never stretch, rotate, recolour, add outlines/drop shadows, change opacity of the logo itself, or recreate it in CSS/SVG. Scale uniformly only.
- **Light surfaces:** put the logo on a `#000` plate (rounded `--lx-r2`) with ≥ 8 px padding; the Header uses a black plate in both themes.
- **Background use (allowed, by judgment):** hero of the public site, welcome/splash, large empty states. Place the image **unmodified and undistorted**, centred, on a flat black field; keep text on separate opaque or solid panels beside/under it. Never behind tables, forms, logs or dense text; never tiled; never with a colour filter. A low-opacity watermark on dense dashboards is **not** used, because it lowers contrast (measured gold-on-dark is fine, but a faded logo would read as noise).
- Header: logo lockup left (symbol-only under 640 px), current module name, global search/command, offline/online indicator, settings. Nothing else.

## 5. Colour roles and accessibility
Dark is primary. Contrast (WCAG 2.x, computed): gold `#E69A23` on `#000` **9.0:1**, on `#14141A` 7.9:1; bright gold `#FDDC64` on `#000` 15.6:1; ivory on `#14141A` 17.5:1; muted `#B8B8C4` on `#14141A` 9.3:1; `#1A1203` text on gold buttons 8.0:1. Logo gold on a light page is only 2.8:1 so it must **not** carry text there; on light surfaces text uses bronze `#7A4E00` (6.9:1 on `#FBF9F5`). Status colours are never colour-only (icon/word is always present). Tokens: `assets/brand/design-tokens.css` (single source; JSON/Kotlin/Swift mirrors to be generated from it in P11-C).

## 6. Typography
Titles may use a Trajan-style display serif (`Cinzel`) **only if bundled locally** (offline-first: no remote font fetch; falls back to the system serif). Body/UI: system UI font stack for performance and native feel. Mono for ids/hashes. No claim is made that Cinzel is bundled yet; the licence (SIL OFL) must be reviewed and the file vendored in P11-C.

## 7. Iconography
Functional icons: 1.5 px stroke, rounded joins, single colour (inherits text colour), 24 px grid; no gradients; gold only for the active/primary item. The ornate brand mark is **never** used as a functional icon.

## 8. Platform notes
Desktop/web: header plate black, content on `--lx-bg`. Android: adaptive icon = foreground on `#000000`, status bar black. iOS: asset catalogue from `icons/ios`, no alpha. PWA: maskable icon provided. Splash: logo ≤ 90% of the short side, centred, never stretched.

## 9. Status
Assets and tokens: **Source Implemented**. Nothing is wired into an application yet, so no application has a branded header (P11-C). Not yet checked at actual device sizes or by a designer; 16–32 px legibility is an expectation, not a verified result.
