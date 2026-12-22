# NA-Licenses (`NA0`)

A static, pre-rendered SvelteKit web application for choosing, inspecting, and downloading modular **Non-Anthropic** software & dataset licenses (`NA0`, Text Revision `2026-12-23 (RC1)`).

## Canonical Identifier Format

```text
NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]
```

- **Version Prefix**: `NA0` (Version `0`)
- **`<BASE>`** (Required):
  - `P` — Permissive + Exclusion Flow-Down
  - `C` — Copyleft / Share-Alike
  - `N` — Network Copyleft (covers both modified and unmodified remote deployments)
- **`<SCOPE>`** (Required, cumulative `S1 ⊂ S2 ⊂ S3`):
  - `S1` — Core Entity & Restructuring, Controlling Affiliates, Personnel, Automated Systems / Crawlers & AI Pipelines, Proxies
  - `S2` — `S1` + Capital Ties (direct equity holders of any amount, dedicated SPVs, ≥0.1% indirect investors; rank-and-file investor personnel exempted), Dario Amodei & Controlled Ventures, Dedicated Suppliers
  - `S3` — `S2` + Direct Customers / Users / Subscribers & Knowing Personnel, Operation-Level Knowing Indirect Users
- **Base Behavioral Rule (All Variants)**:
  - **Deemed Transfer**: Prohibits knowingly submitting any copy or portion of the Work or Derivative Works for automated processing by Excluded Entities (including Claude, Claude Code, and third-party model gateways, regardless of Zero Data Retention or non-training commitments), while preserving safe harbors for mere tool installation and non-targeted public hosting.
- **Optional Modifiers** (canonical order):
  - `-PT` — Patent License (limited to the Work as distributed) & Litigation Retaliation
  - `-DP` — Anthropic Direct Product Rule (`ADPR`: two-prong Product Scope × End-User/End-Use Scope, one-hop Production System / Major Component extension, non-recursion, public availability safe harbor with no general screening duty, Anti-Evasion, presumption of denial, and post-termination survival)
  - `-TM` — Express EU DSM Art. 4(3) Text and Data Mining (TDM) Rights Reservation (respecting non-waivable statutory exceptions)
  - `-CO` — 45-Day Cooling-Off Period commencing after the applicable Cessation Date

## Recommended Declarations

| Context | Recommended Declaration |
|---|---|
| NA0 License Identifier | `NA0-N-S3-PT-DP-CO` |
| Custom SPDX Reference | `LicenseRef-<FULL-NA0-ID>` (e.g. `LicenseRef-NA0-N-S3-PT-DP-CO`) |
| Source File Header | `SPDX-License-Identifier: LicenseRef-NA0-N-S3-PT-DP-CO` |
| npm (`package.json`) | `"license": "SEE LICENSE IN LICENSE"` |
| Rust (`Cargo.toml`) | `license-file = "LICENSE"` |

## Features

- Step-by-step multi-language license chooser (`en`, `zh`, `ja`)
- Pre-rendered canonical pages (`/{en,zh,ja}/license/NA0-*`) and pure legal-text endpoints (`/raw/NA0-*.txt`)
- Multi-language plain-language summaries, specification & comparison page, and filterable index

## Development

```bash
pnpm install
pnpm dev       # Start dev server
pnpm check     # TypeScript + Svelte check
pnpm test      # Run Vitest suite (validates all 144 variants)
pnpm build     # Prerender static site to ./build
pnpm preview   # Preview built static output
```

> **Note:** NA0 licenses restrict specific entities and are custom non-OSI licenses rather than OSI-approved Open Source licenses. This project does not provide legal advice.
