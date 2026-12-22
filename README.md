# NA-Licenses (`NA0`)

**NA-Licenses** is a modular **Non-Anthropic License Generator** for the `NA0` license family (`2026-12-23 RC1`). Answer a few quick questions to assemble a tailored license with a deterministic identifier:

```text
NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]
```

## What Each Part Guarantees

Every `NA0` license grants **all non-Excluded people and organizations** a worldwide, royalty-free right to use, copy, modify, and distribute the work—commercially or non-commercially—while letting you choose the exact rights and protections you want:

- **Sharing & Source Rights (`P` / `C` / `N`)**
  - `P` (**Permissive + Flow-Down**): Guarantees maximum freedom to reuse, sublicense, and combine with proprietary work, while ensuring the Non-Anthropic exclusion stays attached.
  - `C` (**Copyleft**): Guarantees that distributed derivatives remain under the exact same license with source code available.
  - `N` (**Network Copyleft**): Guarantees remote network and API users the right to receive source code, whether the service is modified or deployed as-is.
- **Exclusion Scope (`S1` / `S2` / `S3`)**
  - `S1`: Excludes Anthropic, its affiliates, staff, and AI pipelines.
  - `S2`: Extends exclusion to direct and significant indirect investors and dedicated data/compute suppliers.
  - `S3`: Extends exclusion to direct Anthropic customers and knowing users.
- **Optional Protections**
  - `-PT` (**Patents**): Grants non-Excluded users an express patent license for the distributed work, backed by automatic termination upon patent litigation.
  - `-DP` (**ADPR**): Extends restrictions to downstream products created with the work.
  - `-TM` (**TDM Reservation**): Expressly reserves Text and Data Mining rights under EU DSM Directive Art. 4(3) and equivalent laws.
  - `-CO` (**Cooling-Off**): Adds a 45-day waiting period after disqualifying ties end.

## Design Highlights

Rather than tacking a one-line ban onto a standard template, `NA0` borrows a few ideas from export-control law and modern licensing:

### Export-Control Thinking (`-DP` / ADPR)

The **Anthropic Direct Product Rule (ADPR)** draws inspiration from the U.S. Export Administration Regulations' **Foreign Direct Product Rule (EAR §734.9)**:

- **Product scope meets end-use control**: Ordinary users stay completely free to build, publish, and ship with `NA0` tools; restrictions apply when controlled outputs are knowingly supplied to an Excluded Entity or for a prohibited end use.
- **Bounded reach**: Covers direct outputs plus one generation produced by qualifying tools or models, without cascading endlessly through ordinary supply chains.
- **Export-control tone**: Requests for special authorization carry a *"presumption of denial,"* and no implied exception arises merely because a transaction is described as *"an undertaking for the benefit of humanity."*

### "A Commitment to Forget Is Not Authorization" (`Deemed Transfer`)

`NA0` separates **who may hold a license** from **who may process the work**. Even under `S1` or `S2`—where Claude subscribers are free to use the work with other tools—knowingly submitting the work to Claude, Claude Code, or third-party gateways routing to Anthropic is prohibited regardless of Zero Data Retention or non-training pledges:

> *"A commitment to forget a disclosure shall not constitute authorization to receive it."*

### No Accidental Expansion

If any restriction is ever narrowed or held unenforceable in a given jurisdiction, the license expressly prevents that ruling from expanding rights or granting any license to an Excluded Entity.

---

> **Disclaimer:** `NA0` licenses restrict specific entities and are custom non-OSI licenses rather than OSI-approved Open Source licenses. Nothing in this repository constitutes legal advice.
