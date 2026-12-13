# Release Forecast — Takoradi Marine & Safety Supplies

**Group 22 · Agile G22** · Product Owner: `00Hackman` (BC/ITS/24/134)
Method: **velocity-based sprint forecast** (story points per sprint × number of sprints).
This document answers one question: *how much of the backlog can the team realistically commit to
for v1.0, and what happens if it cannot?*

## 1. Scope being forecast

| Set | Stories | Points |
|---|---|---|
| Must | US-01, 02, 03, 04, 05, 06, 08, 10, 13 | 52 |
| Should | US-07, 09, 11 | 11 |
| Could | US-12 | 3 |
| **In release scope** | | **66** |
| Won't (this release) | US-14 | 5 |
| Full backlog | 14 stories | 71 |

US-14 stays out of the forecast because the team marked it Won't, not because it is cheap.

## 2. The delivery window is fixed, not the scope

Part C of the brief gives the team two build windows — hour 1–5 (Sprint 1) and hour 6–10
(Sprint 2). **The forecast therefore cannot move the date; it can only report scope at risk.**
Every number below is "points completed by the end of Sprint 2", not "days late".

## 3. Velocity scenarios

| Case | Effective hours / sprint | Throughput (pts per effective hour) | Velocity (pts/sprint) |
|---|---|---|---|
| **Best** | 14 | 1.8 | **25** |
| **Likely** | 14 | 1.5 | **21** |
| **Worst** | 11 | 1.4 | **15** |

- *Best* assumes the Sprint 1 component work (US-02 grid, US-03 detail) is reusable in Sprint 2 and
  the ceremony overhead has already been paid once.
- *Likely* is the Sprint 1 commitment used unchanged: 21 points against 14 effective hours.
- *Worst* assumes one member is unavailable for part of the window (16 h nominal → 11 effective)
  **and** the first-ever `ifnotus.space` deploy or the US-08 shared-store design overruns.

## 4. Forecast table

| Case | Velocity | Sprints to clear 66 in-scope pts | Sprints to clear 52 Must-only | Points delivered by end of Sprint 2 | Scope % |
|---|---|---|---|---|---|
| Best | 25 | 2.6 → **3 sprints** | 2.1 → 3 | 46 | 70% |
| Likely | 21 | 3.1 → **4 sprints** | 2.5 → 3 | 42 | 64% |
| Worst | 15 | 4.4 → **5 sprints** | 3.5 → 4 | 36 | 55% |

Rounded up to whole sprints, because a half-finished story is not shippable.

## 5. What actually ships in the two windows

| Case | Sprint 1 (21 committed) | Sprint 2 | Not delivered in v1.0 |
|---|---|---|---|
| Best | US-01, 02, 03, 10a, 13a | US-04, 05, 06, 13b, 08a + start of 08b | US-08 page/total and drawer, US-10b (1366 px pass), US-07, US-09, US-11, US-12 |
| Likely | US-01, 02, 03, 10a, 13a | US-04, 05, 06, 13b, 08a (21 exactly) | **US-08b/c — the shortlist has no page, no GHS total, no drawer** |
| Worst | US-01, 02, 03, 10a, 13a | US-04, 05, 06 (13) + US-13b unfinished | US-13b unfinished, **US-08 entirely**, US-10b, US-07, US-09, US-11, US-12 |

Splits referenced above: **US-10a** = 375/768 px pass (3), **US-10b** = 1366 px pass (2);
**US-13a** = first static deploy live over HTTPS (5), **US-13b** = deep-link refresh + rollback
documentation (3); **US-08a** = add/remove + count badge + reload survival (5), **US-08b** = dedicated
shortlist page + GHS total (5), **US-08c** = drawer (3). Splits change *when* value lands, not the
point totals: the backlog still sums to 71 (66 in scope).

## 6. The finding that matters

**At the likely velocity, US-08 — the persistent shortlist, which is the one thing the owner
explicitly asked for — does not fit inside the brief's two sprints.** The Must-only backlog is 52
points; two sprints at 21 points is 42. The shortfall is **10 points**, roughly half a sprint.

This is measured on the backlog as estimated, before any splitting: 13-point US-08 lands whole or not
at all, and 13 > the 6 points of Must left after US-04/05/06/13b consume the second window. This is not
a rounding argument. US-08 is the only story that owns state in a stateless product, so it cannot be
quietly dropped, and it is the story the counter workflow depends on.

## 7. Options the Product Owner is choosing between

| Option | What it means | Cost |
|---|---|---|
| A. Raise commitment | 5 h per member instead of 4 → 25 nominal, 17.5 effective → 26 pts/sprint = **52 across two sprints** | Fits Must exactly, with zero slack for US-07/09/11/12 |
| B. Split US-08 now | 13 → US-08a badge + `localStorage` (5), US-08b dedicated shortlist page + total (5), US-08c drawer (3); ship a and b, defer c | Removes the all-or-nothing risk; Must drops to 49, still 7 over |
| C. Descope to Must | Freeze Should and Could out of v1.0, release them as v1.1 | Guarantees a live catalogue but loses the "related products" and accessibility marks in Q4 |
| D. Do nothing | Commit 21 + 21 and hope | Most likely outcome is a shortlist that is 60% built at submission |

**Decision taken by the Product Owner: B + C together.** US-08 is split before Sprint 2 planning, and
US-07/09/11/12 are moved to a v1.1 list. This buys back the 10-point shortfall without asking members
for hours the team charter has not agreed to.

## 8. Assumptions (all of them)

1. A "sprint" is one 5-hour build window from Part C of the brief.
2. Capacity is 5 members × 4 h = 20 nominal hours, discounted 30% to **14 effective hours** for
   stand-ups, review, retro and tooling friction. The 30% is an assumption, not a measurement.
3. **There is no historical velocity.** Sprint 1's own commitment is being used as the likely value,
   which makes this forecast circular until Sprint 1 actually ends. It must be recalculated from the
   real completed-points figure at the Sprint 1 review.
4. Points are converted to throughput linearly (pts per effective hour). Story points are not time,
   and US-08 at 13 is the story where that approximation is weakest.
5. Release scope is 66 points; US-14 (Won't) is excluded rather than deleted, so it can return in v1.1.
6. All five members are available for both windows. This is unverified — four teammates' GitHub
   usernames are still not recorded, so no per-member forecast is possible and the model is
   team-level only.
7. No external dependency delays the deploy. US-13 assumes the team's `ifnotus.space` allocation and
   credentials are ready at hour 1; if they are not, the worst case becomes the base case, because the
   deploy story is on the critical path for 10 marks.
8. Bug-fixing after Sprint 2 (hour 10–11) is not counted as productive velocity — it is treated as
   overhead already inside the 30% discount.
9. The submission clock in the brief is fixed, so scope, date and velocity cannot all move. Two of the
   three are held here; the third is what the team is negotiating.

## 9. What would make this forecast wrong

- Sprint 1 completing materially fewer than 21 points (then the Likely case is optimistic).
- One member carrying the whole catalogue (the single-person risk in `docs/sprint-1-plan.md`) — the
  team-level velocity would hold while the *bus factor* destroys it.
- The deploy requiring hash routing, which retro-opens US-03 and US-09 and turns a finished story into
  rework the model does not see.
