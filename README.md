# BIT329 — Group 22 · Agile G22

Takoradi Marine & Safety Supplies product catalogue — Scrum take-home practical.

## Team

| Name | Index number | Role | GitHub |
|---|---|---|---|
| Lord Hackman Asare Aboagye | BC/ITS/24/134 | Product Owner | `00Hackman` |
| Bismark Valley | BC/ITS/24/264 | Developer *(to confirm)* | *to confirm* |
| Emmanuel Tawiah | BC/ITS/24/242 | Developer *(to confirm)* | *to confirm* |
| Emmanuella Adomah | BC/ITS/24/176 | Developer *(to confirm)* | *to confirm* |
| Rose Amponsah Awuah | BC/ITS/24/031 | Developer *(to confirm)* | *to confirm* |

Full detail in [docs/team.md](docs/team.md). **A Scrum Master has not yet been appointed** — see
open items in that file.

## Case

Takoradi Marine & Safety Supplies sells safety equipment, pumps, ropes and deck fittings at
Takoradi harbour. The owner has a printed price list and a WhatsApp catalogue but no website.
The target product is a **static** catalogue — no database server, no online payment — with a
shortlist a customer can show at the counter.

All 12 supplied products (`MS-101` … `MS-112`) are used with the exact code, name, category,
price and description from the brief. No product field has been altered.

## Current state

This repository currently holds the **planning and flow-measurement** work:

- [docs/product-backlog.md](docs/product-backlog.md) — 14 user stories, 66 story points, MoSCoW
  priorities, acceptance criteria, and planning-poker reasoning for the two largest estimates.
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
  the acceptance criteria in `docs/product-backlog.md`, and to prepare the flow-metrics
  calculations and this README.
- The Product Owner reviewed and edited that output. **Story-point values and the poker reasoning
  must be confirmed by the team** before they are presented as the team's own estimation, because
  the brief awards zero for AI-generated work the submitter cannot explain.
- No third-party libraries, images or code snippets have been used so far.

## Known issues

1. Scrum Master unappointed; four GitHub usernames missing.
2. Flow metrics in Assignment 2 are measured over a compressed window on planning work, not a
   full week of build work. This is stated explicitly in the analysis rather than hidden.
3. No product code exists yet, so no pull-request or review evidence exists yet.
