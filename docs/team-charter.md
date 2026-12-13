# Team Charter — Group 22 · Agile G22

## Members and roles

| Name | Index number | Role | GitHub username |
|---|---|---|---|
| Lord Hackman Asare Aboagye | BC/ITS/24/134 | Product Owner | `00Hackman` |
| Bismark Valley | BC/ITS/24/264 | Developer *(role to confirm)* | *pending* |
| Emmanuel Tawiah | BC/ITS/24/242 | Developer *(role to confirm)* | *pending* |
| Emmanuella Adomah | BC/ITS/24/176 | Developer *(role to confirm)* | *pending* |
| Rose Amponsah Awuah | BC/ITS/24/031 | Developer *(role to confirm)* | *pending* |

**Unresolved at the time of writing:** the brief requires a named Scrum Master, and four GitHub
usernames are still outstanding. Both are recorded as open items in `docs/team.md` rather than
invented here. Until they are filled, the Product Owner is the only person who can be shown
appearing in commits and reviews, which is itself the main flow constraint in this charter.

## Working hours

- Sprint 1: hour 1 to hour 5. Sprint 2: hour 6 to hour 10, per the supplied schedule.
- Agreed availability: **4 hours per member per sprint**, giving a nominal team capacity of
  **20 hours per sprint**. This is the figure used in the release forecast.
- Stand-ups: two per sprint, at the start and at the midpoint, logged in `docs/standups.md`.
- No member is expected to be online simultaneously; work is claimed from the board rather than
  assigned in a meeting.

## Communication channel

- Primary: WhatsApp group for the team (async, low bandwidth, already used for the shop's own
  catalogue so it is the channel members actually read).
- Secondary: GitHub issue comments for anything tied to a card, so the decision lives with the work.
- Rule: a blocker raised on WhatsApp that affects a card must be copied to that card, otherwise it
  does not count as recorded.

## Branch rules

- `main` is always deployable. Nothing is committed directly to `main` except documentation.
- One feature branch per substantial change: `feature/US-08-shortlist`, `fix/US-02-overflow-375`.
- Branch from `main`, keep it single-purpose, delete it after merge.
- No force-push to a shared branch, and no rewriting history after submission — Part F forbids both.

## Pull-request rules

- Every substantial change goes through a PR with a description that states which story it closes.
- **At least one review from a different member before merge.** No self-merges.
- The reviewer checks the Definition of Done, not just the diff — specifically the 12-product
  fidelity rule and the 375 px layout.
- Commits must be spread across the sprint. One bulk commit at the end does not satisfy the brief.

## Board rules

- Columns: Todo → In Progress → Done.
- **Work-in-progress limit: 1 card in In Progress per person.** The team is small and context
  switching is the known failure mode, so the limit is deliberately tight.
- Moving a card to Done closes its issue, so the board is the single source of truth for flow data.
- Estimate (story points) and Start Date must be set before a card leaves Todo.

## Escalation

If a card is blocked for more than one working session, the Product Owner either re-prioritises the
board or cuts the card from the sprint and records the reason in the review document. Silent
stalling is not acceptable.
