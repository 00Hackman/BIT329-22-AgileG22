# BIT329 — Group 22 · Agile G22

Takoradi Marine & Safety Supplies product catalogue — Scrum take-home practical.

## Team

| Name | Index number | Role | GitHub |
|---|---|---|---|
| Lord Hackman Asare Aboagye | BC/ITS/24/134 | Product Owner | [`00Hackman`](https://github.com/00Hackman) |
| Ahinful *(full name to confirm)* | BC/ITS/24/264 | Developer | [`root-YB`](https://github.com/root-YB) |
| Emmanuel Tawiah | BC/ITS/24/242 | Developer | [`Tawia-Commit`](https://github.com/Tawia-Commit) |
| Emmanuella Adomah | BC/ITS/24/176 | Developer *(to confirm)* | [`Nuellarh-dev`](https://github.com/Nuellarh-dev) *(invite pending)* |
| Rose Amponsah Awuah | BC/ITS/24/031 | Team leader · proposed Scrum Master | [`Brainiegal`](https://github.com/Brainiegal) |

All five GitHub handles are known and verified. Three invited members have accepted `write`
collaborator access alongside the Product Owner (four of five active): **BC/ITS/24/031** completed
[US-01](https://github.com/00Hackman/BIT329-22-AgileG22/issues/9) via
[PR #24](https://github.com/00Hackman/BIT329-22-AgileG22/pull/24) and is now assigned
[US-02](https://github.com/00Hackman/BIT329-22-AgileG22/issues/10) (`Todo`); **BC/ITS/24/264** merged
[PR #23](https://github.com/00Hackman/BIT329-22-AgileG22/pull/23) and remains on
[US-10](https://github.com/00Hackman/BIT329-22-AgileG22/issues/18) (`In Progress`); and
**BC/ITS/24/242** (`Tawia-Commit`) accepted and is assigned
[US-03](https://github.com/00Hackman/BIT329-22-AgileG22/issues/11) (`Todo`). **BC/ITS/24/176**
(`Nuellarh-dev`) was invited on 23 December 2026 (UTC) and has not yet accepted, so she holds no
card until she does.

Full detail in [docs/team.md](docs/team.md). **A Scrum Master has not yet been confirmed** — Rose
Amponsah Awuah leads the group and is the proposed holder of the role, pending the other members.

## Case

Takoradi Marine & Safety Supplies sells safety equipment, pumps, ropes and deck fittings at
Takoradi harbour. The owner has a printed price list and a WhatsApp catalogue but no website.
The target product is a **static** catalogue — no database server, no online payment — with a
shortlist a customer can show at the counter.

All 12 supplied products (`MS-101` … `MS-112`) are used with the exact code, name, category,
price and description from the brief. No product field has been altered.

## Current state

This repository currently holds the **planning and flow-measurement** work:

- [docs/product-backlog.md](docs/product-backlog.md) — 14 user stories, 71 points estimated / 66 in
  release scope, MoSCoW priorities, acceptance criteria, and planning-poker reasoning for the two
  largest estimates.
- [docs/product-vision.md](docs/product-vision.md), [docs/definition-of-done.md](docs/definition-of-done.md),
  [docs/team-charter.md](docs/team-charter.md) — vision with two personas, the DoD, and the branch,
  pull-request and WIP rules.
- [docs/sprint-1-plan.md](docs/sprint-1-plan.md) — goal, capacity and the 21-point selection.
- [docs/release-forecast.md](docs/release-forecast.md) — best / likely / worst velocity scenarios and
  nine numbered assumptions.
- [docs/flow-analysis.md](docs/flow-analysis.md) with [docs/flow-metrics.json](docs/flow-metrics.json)
  — measured cycle and lead time, plus the limits of that measurement.
- [wip_check.py](wip_check.py) — counts cards against the charter's WIP limit and exits non-zero on a
  breach.
- [docs/team.md](docs/team.md) — team, roles and open items.
- [data/products.json](data/products.json) and [data/README.md](data/README.md) — product data source
  merged via [PR #24](https://github.com/00Hackman/BIT329-22-AgileG22/pull/24) (US-01).
- [index.html](index.html) and [styles.css](styles.css) — mobile-first responsive shell merged via
  [PR #23](https://github.com/00Hackman/BIT329-22-AgileG22/pull/23) (US-10).

The remaining catalogue features, the completed sprints, the `v1.0` tag and the ifnotus.space
deployment are **not yet built**. Do not submit this repository as the complete take-home until
those exist.

## Build and deployment

Not applicable yet. This section will document the static build command, the ifnotus.space
address, how to verify it at 375 px and 1366 px, and how to roll back to the previous release.

## Catalogue source

The product table is taken verbatim from the supplied brief
*BIT329 Agile Take-Home — Regular (Takoradi Marine & Safety)*, Part A.

## External sources and AI assistance

Per Part F of the brief, this section is the required acknowledgement.

- **AI assistance was used** to draft the product backlog structure, the user-story wording and
  the acceptance criteria in `docs/product-backlog.md`, to prepare the flow-metrics
  calculations, and to write up this README and the roster in `docs/team.md`. The collaborator
  invitations themselves are real GitHub actions recorded as they happened.
- The Product Owner reviewed and edited that output. **Story-point values and the poker reasoning
  must be confirmed by the team** before they are presented as the team's own estimation, because
  the brief awards zero for AI-generated work the submitter cannot explain.
- No third-party libraries, images or code snippets have been used so far.

## Known issues

1. Scrum Master proposed but unconfirmed; BC/ITS/24/176 (`Nuellarh-dev`) has been invited but has not yet accepted, and the register name for BC/ITS/24/264 has not been reconciled with the name that member uses.
2. Flow metrics in Assignment 2 are measured over a compressed window on planning work, not a full week of build work. This is stated explicitly in the analysis rather than hidden.
3. Catalogue build is in progress (`data/products.json`, `index.html` and `styles.css` are merged via PR #24 and PR #23), but the interactive catalogue features, full sprint completion, `v1.0` tag and ifnotus.space deployment are still outstanding.
