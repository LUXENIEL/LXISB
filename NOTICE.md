# NOTICE

LUXENIEL is proprietary software, copyright [HOLDER - TO BE SUPPLIED], all rights reserved. See `LICENSE` and `COPYRIGHT.md`.
Nothing in this repository or in any release is offered under an open-source licence, unless a file or component states otherwise in its own header.

## Third-party components
LUXENIEL's own code is written against the Python standard library. The vendored Windows/Linux portable builds additionally include:

| Component | Version | Licence (as read from the package metadata during Phase 10 J) | Where |
|---|---|---|---|
| cryptography | 50.0.1 | Apache-2.0 OR BSD-3-Clause | `vendor/` in vendored builds |
| cffi | 2.1.1 | MIT-0 | `vendor/` in vendored builds |
| pycparser | 3.12 | BSD-3-Clause | `vendor/` in vendored builds |

These components stay under their own licences. Their licence files ship in their `*.dist-info` folders inside `vendor/`; do not remove them. A bundled Python interpreter (optional installer feature) carries the Python Software Foundation licence. `DEPENDENCY_INVENTORY.md` is the maintained list; this table was written from it and must be re-checked at each release.
Status: the licence texts have been read by the engineering process only. **No legal review and no vulnerability (CVE) review have been done** (KI-0147, KI-0148).

## Brand
The LUXENIEL name and logo are not licensed to third parties.
