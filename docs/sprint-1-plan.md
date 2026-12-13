# Sprint 1 Plan

**Group 22 · Agile G22** · Sprint window: hour 1 to hour 5 · Owner: Product Owner (`00Hackman`)

## Sprint goal

Ship a deployable static catalogue that lists all 12 Takoradi Marine & Safety products correctly and
lets a visitor open a product, on a phone at 375 px, live on the internet.

Nothing in this sprint is "nice to have". If the goal is met, the owner can already replace her
printed price list, and Sprint 2 only has to add the ways of narrowing the list.

## Stories selected

| Story | Title | Priority | Points |
|---|---|---|---|
| US-01 | Product data source for the 12 supplied products | Must | 3 |
| US-02 | Catalogue grid showing all 12 products | Must | 5 |
| US-03 | Product detail view | Must | 5 |
| US-10a | Mobile-first shell — 375 px and 768 px pass | Must | 3 |
| US-13a | First static deployment live over HTTPS | Must | 5 |
| **Total** | | | **21** |

US-01 is scheduled first because US-02, US-03, US-10a and US-13a all consume it. It is not
independently valuable, which is why it is a technical story rather than a customer story.

**Two stories were split to make the window fit.** Part C of the brief puts *first deployment* inside
hour 1–5, but the original plan deferred US-13 (8 points) to Sprint 2 — that was a planning defect
found while forecasting, and the plan is corrected here. US-13a is "the site is reachable at the team's
`ifnotus.space` address over HTTPS"; US-13b ("deep links survive refresh, rollback documented", 3
points) moves to Sprint 2. US-10 splits the same way: the phone and tablet passes are in Sprint 1
because every acceptance test below is run at those widths, and the 1366 px laptop pass (US-10b, 2
points) is a re-check, not new work.

**Deliberately deferred to Sprint 2:** US-04 home page, US-05 search, US-06 filter, US-07 sort,
US-08 shortlist, US-09 related products, US-10b desktop pass, US-11 accessibility, US-12 site chrome,
US-13b routing and rollback.

US-04 is the one Must story pushed out, and it is the deliberate cut: the brief's Sprint 1 increment is
"the catalogue page lists all 12 products and a product detail view opens from a card", which is met
without a home page. Q4's three featured products are Sprint 2 work.

## Question breakdown

- US-01 — one member: transcribe the supplied table into a single data file, then diff it against
  the brief line by line.
- US-02 — one member: card component plus grid; the 12-item render is the acceptance test.
- US-03 — one member: detail route, back control, deep link that survives refresh.
- US-10a — shared: every member checks their own work at 375 px and 768 px before raising a PR.
- US-13a — one member: static build output pushed to the team's `ifnotus.space` allocation, verified
  in a private window over HTTPS. Started in hour 1, not hour 5, so failure is found early.

## Team capacity

- 5 members × 4 hours = **20 hours** nominal for the sprint.
- Reduced to **14 effective hours** after two stand-ups, the review, the retrospective and the
  first-time GitHub deployment friction (70% effectiveness, stated as an assumption).
- 21 points selected against an assumed throughput of 1.5 points per effective hour.
- **The sprint is at full commitment with no slack.** This is the primary risk below, not a footnote.

## Main risks

1. **Over-commitment.** 21 points against a velocity that has never been measured. If the team is
   slower than assumed the cut line is US-10a (the tablet pass) — a phone-only catalogue still meets
   Q2's increment, an undeployed one does not.
2. **First-ever deploy on the critical path.** US-13a was pulled into Sprint 1 because the brief puts
   first deployment at hour 1–5, which also means it is the least practised work on the board. If the
   host cannot serve a deep link without rewriting, US-03 has to be reopened for hash routing — 5
   points of finished work returning as rework.
3. **Single-person dependency.** Four members' GitHub usernames are still unrecorded, so commit and
   review evidence currently traces to one account. If that is not fixed inside the sprint, the
   brief's requirement that every member appear in the evidence fails regardless of how good the
   catalogue is.
4. **Data fidelity.** The brief forbids altering any product field. A transcription error in a price
   is invisible in review and destroys the catalogue marks. Mitigation: US-01 is checked against the
   supplied table before any other story consumes it.

## Definition of Done

Inherited unchanged from `docs/definition-of-done.md`. A story is not Done until its board card has
moved Todo → In Progress → Done, so the sprint also produces the flow data Assignment 2 needs.
