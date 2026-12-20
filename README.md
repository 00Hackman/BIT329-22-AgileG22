# BIT329 — Group 22 · Agile G22

Takoradi Marine & Safety Supplies product catalogue — Scrum take-home practical.

## Team

| Name | Index number | Role | GitHub |
|---|---|---|---|
| Lord Hackman Asare Aboagye | BC/ITS/24/134 | Product Owner | [`00Hackman`](https://github.com/00Hackman) |
| Ahinful *(full name to confirm)* | BC/ITS/24/264 | Developer | [`root-YB`](https://github.com/root-YB) |
| Emmanuel Tawiah | BC/ITS/24/242 | Developer | [`Tawia-Commit`](https://github.com/Tawia-Commit) |
| Emmanuella Adomah | BC/ITS/24/176 | Developer *(to confirm)* | *to confirm* |
| Rose Amponsah Awuah | BC/ITS/24/031 | Team leader · proposed Scrum Master | [`Brainiegal`](https://github.com/Brainiegal) |

Four of five GitHub handles are known. Three members are connected to this repository as `write`
collaborators; two of them accepted and are holding cards — **BC/ITS/24/264** on
[US-10](https://github.com/00Hackman/BIT329-22-AgileG22/issues/18) and **BC/ITS/24/031** on
[US-01](https://github.com/00Hackman/BIT329-22-AgileG22/issues/9). BC/ITS/24/242 was invited on
18 December and has not yet accepted, so he holds no card until he does.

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

The catalogue front end, the two executed sprints, the `v1.0` tag and the ifnotus.space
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

1. Scrum Master proposed but unconfirmed; BC/ITS/24/176 has not supplied a Github
   handle, and the register name for BC/ITS/24/264 has not been reconciled with
   the name that uses.

2. BC/ITS/24/242 (Tawia-Commit) has accepted the collaborator
   invitation and has write access.
   
3. Flow metrics in Assignment 2 are measured over a compressed window on planning work, not a
   full week of build work. This is stated explicitly in the analysis rather than hidden.
4. No product code exists yet, so no pull-request or review evidence exists yet.
