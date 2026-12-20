# LUXENIEL

**The Light of Intelligence.** Offline-first device intelligence: device inventory and passport, diagnostics, read-only security posture, compatibility checks and reports.

## Download (v0.9.0)

| Platform | File | Notes |
|---|---|---|
| Windows 10/11 (64-bit) | [Luxeniel-Setup-0.9.0.exe](https://github.com/LUXENIEL/LXISB/releases/download/v0.9.0/Luxeniel-Setup-0.9.0.exe) | Unsigned installer: Windows SmartScreen will warn. Needs administrator rights. |
| Android | [Luxeniel-0.9.0.apk](https://github.com/LUXENIEL/LXISB/releases/download/v0.9.0/Luxeniel-0.9.0.apk) | Debug-signed test build (not Play Store). Allow "install unknown apps" for your browser when asked. |

All releases: <https://github.com/LUXENIEL/LXISB/releases>

### Verify your download
Compare the SHA-256 value with `SHA256SUMS` on the release page.

- Windows (PowerShell): `Get-FileHash .\Luxeniel-Setup-0.9.0.exe -Algorithm SHA256`
- Android/Linux: `sha256sum Luxeniel-0.9.0.apk`

The checksum detects corruption only. Nothing is code-signed yet.

## What is in this repository
Product website (`site/`), the static Web/PWA frontend (`platforms/web/`), brand assets and public notices. The application source code is **not** published here.

## Licence
Proprietary software. All rights reserved. No open-source licence is granted. See [LICENSE](LICENSE), [COPYRIGHT.md](COPYRIGHT.md) and [NOTICE.md](NOTICE.md).
