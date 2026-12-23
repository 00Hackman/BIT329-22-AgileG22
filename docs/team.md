# Team — Group 22 · Agile G22

**Course:** BIT329 Agile Methodologies
**Repository naming rule (Part E):** `BIT329-<Group>-<TeamName>` → `BIT329-22-AgileG22`
GitHub does not permit parentheses in repository names, so the registered team name
"Agile G22 (PRODUCT OWNER)" is rendered as `AgileG22` here and in the repo slug.

| Full name | Index number | Scrum role | GitHub username |
|---|---|---|---|
| Lord Hackman Asare Aboagye | BC/ITS/24/134 | Product Owner | `00Hackman` |
| Ahinful — *full name to confirm* | BC/ITS/24/264 | Developer — *role to confirm* | [`root-YB`](https://github.com/root-YB) |
| Emmanuel Tawiah | BC/ITS/24/242 | Developer — *role to confirm* | [`Tawia-Commit`](https://github.com/Tawia-Commit) |
| Emmanuella Adomah | BC/ITS/24/176 | Developer — *role to confirm* | [`Nuellarh-dev`](https://github.com/Nuellarh-dev) |
| Rose Amponsah Awuah | BC/ITS/24/031 | Team leader — proposed Scrum Master | [`Brainiegal`](https://github.com/Brainiegal) |

Access: every member is added as a `write` collaborator on this repository, so each can push a
branch and open a pull request. Invitations are sent from GitHub by email and must be accepted
before the account appears under **People**.

Each handle is tied to its owner by the index number that account publishes: `root-YB` created
`bit329-BC-ITS-24-264` for Assignment 1, which is the repository BC/ITS/24/264 requires, so the
account belongs to that member. The name carried on the class register for 24/264 does not match the
name that member is known by, and the two have not been reconciled; the index number is the field the
lecturer can verify, so it is recorded with certainty and the full name is marked pending.
`Tawia-Commit` carries the same proof for 24/242 — that account owns `bit329-BC-ITS-24-242`, whose
`index.html` states "Emmanuel Tawiah / BC-ITS-24-242 / Information Technology (Software)", which
matches the register line for that index exactly.
`Nuellarh-dev` carries the same proof for 24/176 — that account owns `bit329-bc-its-24-176`, whose
`index.html` states "Name: Emmanuella Adomah / Index Number: BC/ITS/24/176 / Programme: Computer
science (IT)", matching the register line for that index exactly.

Rose accepted her invitation on 13 December 2026 and took **US-01 Product data source** (issue #9)
as her first card, since it is the dependency for seven other stories. PR #24 merged `data/products.json`
and `data/README.md` on 22 December 2026, closing issue #9 and moving US-01 to Done. She is now
assigned **US-02 Catalogue grid showing all 12 products** (issue #10, `Todo`).

Ahinful (`root-YB`, BC/ITS/24/264) accepted on 14 December 2026 and took **US-10 Mobile-first
responsive shell** (issue #18). US-10 was chosen because it is a Must story in Sprint 1 and its
deliverable is layout rather than data, so it proceeds in parallel with US-01 instead of blocking on
it. US-12 was considered and rejected: it is a Could story scheduled for Sprint 2, so assigning it
now would contradict the release forecast. PR #23 merged `index.html` and `styles.css` on
22 December 2026; issue #18 remains open and `In Progress` on the board.

Emmanuel Tawiah (`Tawia-Commit`, BC/ITS/24/242) was invited on 18 December 2026 and has since
accepted his `write` collaborator invitation. He is assigned **US-03 Product detail view**
(issue #11, `Todo`).

Emmanuella Adomah (`Nuellarh-dev`, BC/ITS/24/176) was invited on 23 December 2026 (UTC) and
accepted her `write` collaborator invitation the same day. She is assigned **US-13 Static build
and live deployment to ifnotus.space** (issue #21, `Todo`), scoped to **US-13a** (5 pts, Must:
first static deployment live over HTTPS) for Sprint 1 per `docs/sprint-1-plan.md`, while **US-13b**
(3 pts: deep-link refresh + verified rollback docs) remains in Sprint 2. US-13a does not block on
US-02 or US-03 because `data/products.json`, `index.html` and `styles.css` are already on `main`.

## Open items before submission

1. **Scrum Master confirmation outstanding.** Part B requires a Product Owner, a Scrum Master and
   the remaining members as developers. Rose Amponsah Awuah leads the group and is the proposed
   Scrum Master; the role is not final until the other members confirm.
2. **GitHub connectivity is complete.** All five handles are verified and recorded, and all five
   members (`00Hackman`, `Brainiegal`, `root-YB`, `Tawia-Commit`, `Nuellarh-dev`) have active
   `write` access and assigned work. Issue 5 of the marking scheme still requires every member to
   appear in commits and reviews before final submission.
3. **Contact numbers are deliberately excluded.** The register carries a phone number per
   member; this repository is public so the lecturer can review it, and publishing five personal
   numbers for a coursework artefact is unnecessary. Keep them in the private team channel.
