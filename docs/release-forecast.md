# Release Forecast — Takoradi Marine & Safety Supplies

**Group 22 · Agile G22** · Product Owner: `00Hackman` (BC/ITS/24/134)  
**Method:** velocity-based sprint forecast (story points per sprint × number of sprints).

This document answers one question: *how much of the backlog can the team realistically commit to
for v1.0, and what happens if it cannot?*

## 1. Scope being forecast

| Set | Stories | Points |
|---|---|---:|
| Must | US-01, 02, 03, 04, 05, 06, 08, 10, 13 | 52 |
| Should | US-07, 09, 11 | 11 |
| Could | US-12 | 3 |
| **In release scope** | | **66** |
| Won't (this release) | US-14 | 5 |
| **Full backlog** | **14 stories** | **71** |

US-14 stays out of the forecast because the team marked it Won't, not because it is cheap.
The 52 Must points are the non-negotiable core of the release.

## 2. The delivery window is fixed, not the scope

Part C of the brief gives the team two build windows — hour 1–5 (Sprint 1) and hour 6–10
(Sprint 2). The forecast therefore cannot move the date; it can only report scope at risk.
Every number below is "points completed by the end of Sprint 2", not "days late".

## 3. Velocity scenarios

| Case | Effective hours / sprint | Throughput (pts per effective hour) | Velocity (pts/sprint) |
|---|---:|---:|---:|
| Best | 14 | 1.8 | 25 |
| Likely | 14 | 1.5 | 21 |
| Worst | 11 | 1.4 | 15 |

- **Best** assumes the Sprint 1 component work (US-02 grid, US-03 detail) is reusable in Sprint 2
  and the ceremony overhead has already been paid once (1.8 pts/h vs 1.5).
- **Likely** is the Sprint 1 commitment used unchanged: 21 points against 14 effective hours.
- **Worst** assumes one member is unavailable for part of the window (16 h nominal → 11 effective)
  and the first-ever ifnotus.space deploy or the US-08 shared-store design overruns.

## 4. Forecast table

| Case | Velocity | Sprints to clear 66 in-scope pts | Sprints to clear 52 Must-only | Whole-story points delivered by end of Sprint 2 | Scope % |
|---|---:|---:|---:|---:|---:|
| Best | 25 | 2.6 → 3 | 2.1 → 3 | **45** (21 S1 + 24 S2) | **68%** |
| Likely | 21 | 3.1 → 4 | 2.5 → 3 | **42** (21 S1 + 21 S2) | **64%** |
| Worst | 15 | 4.4 → 5 | 3.5 → 4 | **26** (13 S1 + 13 S2) | **39%** |

Rounded up to whole sprints, because a half-finished story is not shippable.
Whole-story delivery is lower than raw throughput when partial work exists — the partial is
counted as in-progress, not delivered. The §7 Product Owner decision caps v1.0 scope further
regardless of velocity.

## 5. What actually ships in the two windows

| Case | Sprint 1 | Sprint 2 | Not delivered in v1.0 |
|---|---|---|---|
| **Best** | US-01, 02, 03, 10a, 13a (21) | US-04, 05, 06, 13b, 08a, 12 (24) | US-08b page/total, US-08c drawer, US-10b (1366 px), US-07, US-09, US-11 |
| **Likely** | US-01, 02, 03, 10a, 13a (21) | US-04, 05, 06, 13b, 08a (21 exactly) | US-08b page/total, US-08c drawer, US-10b, US-07, US-09, US-11, US-12 |
| **Worst** | US-01, 02, 03 (13) + US-13a started (2 partial) | US-13a finishes (5), US-04 (3), US-05 (5) = 13 | US-06, US-08 entirely, US-10a/b, US-13b, US-07, US-09, US-11, US-12 |

Splits referenced above:
- **US-10** → US-10a = 375/768 px pass (3), US-10b = 1366 px pass (2).
- **US-13** → US-13a = first static deploy live over HTTPS (5), US-13b = deep-link refresh + rollback documentation (3).
- **US-08** → US-08a = add/remove + count badge + reload survival (5), US-08b = dedicated shortlist page + GHS total (5), US-08c = drawer (3).

Splits change when value lands, not the point totals: the backlog still sums to 71 (66 in scope).

## 6. The finding that matters

At likely velocity, **US-08 — the persistent shortlist, the one thing the owner explicitly asked for
— does not fit inside the brief's two sprints**.

Without splitting US-08: Sprint 1 delivers 21 (US-01, 02, 03, 10a, 13a). Sprint 2 has 21 points.
US-04 (3) + US-05 (5) + US-06 (5) + US-13b (3) = 16, leaving **5 points**. US-08 is 13 points whole,
so it cannot fit. Likely Must delivery without the split is 21 + 16 = **37**, a **15-point shortfall**
against 52 Must.

With the US-08 split: US-08a (5) fits exactly into the 5 points left in Sprint 2. Likely Must
delivery becomes 21 + 21 = **42**, a **10-point shortfall** (52 − 42). US-08b (5) and US-08c (3)
still do not fit — 08b needs 5 points that do not exist, and 08c is 3 more on top.

This is not a rounding argument. US-08 is the only story that owns state in an otherwise stateless
product, so it cannot be quietly dropped, and it is the story the counter workflow depends on.

## 7. Options the Product Owner is choosing between

| Option | What it means | Cost |
|---|---|---|
| **A. Raise commitment** | 5 h per member instead of 4 → 25 nominal, 17.5 effective → 17.5 × 1.5 = 26 pts/sprint → **52 across two sprints** | Fits Must exactly with **zero slack** for bugs, unknowns or US-07/09/11/12 |
| **B. Split US-08 now** | 13 → 08a (5), 08b (5), 08c (3); ship 08a, defer 08b/c | Removes all-or-nothing risk but Must is still 44 and capacity is 42 — **2 points short** |
| **C. Descope to Must** | Freeze Should and Could out of v1.0, release as v1.1 | Removes 14 pts from release scope but **does not reduce Must**; capacity still 42 vs Must 52 |
| **D. Do nothing** | Commit 21 + 21 and hope | Most likely outcome is a shortlist 60% built at submission |

**Decision taken by the Product Owner: B + C together.** US-08 is split before Sprint 2 planning;
**US-08b (5), US-08c (3) and US-10b (2) are deferred to v1.1**; US-07, US-09, US-11 and US-12 are
moved to a v1.1 list. Must scope falls from 52 to **42** (52 − 5 − 3 − 2), which matches the
21 + 21 likely capacity exactly.

What v1.0 loses under this decision: the dedicated shortlist page, the GHS total, the drawer,
the 1366 px pass, sort, related products, the accessibility pass, the 404/favicon/meta chrome,
and US-10b. What v1.0 keeps: all 12 products in a working catalogue, browse, detail, home,
search, filter, add/remove shortlist with badge and reload survival, first deploy over HTTPS,
deep-link refresh and rollback, and 375/768 px layouts.

## 8. Assumptions (all of them)

1. A "sprint" is one 5-hour build window from Part C of the brief.
2. Capacity is 5 members × 4 h = 20 nominal hours, discounted 30% to 14 effective hours for
   stand-ups, review, retro and tooling friction. The 30% is an assumption, not a measurement.
3. There is no historical velocity. Sprint 1's own commitment is being used as the likely value,
   which makes this forecast circular until Sprint 1 actually ends. It must be recalculated from
   the real completed-points figure at the Sprint 1 review.
4. Points are converted to throughput linearly (pts per effective hour). Story points are not
   time, and US-08 at 13 is the story where that approximation is weakest.
5. Release scope is 66 points; US-14 (Won't) is excluded rather than deleted, so it can return
   in v1.1.
6. All five members are assumed available in the best and likely cases; the worst case assumes
   one member unavailable for part of the window. One teammate's GitHub username (BC/ITS/24/176)
   is still not recorded and there is no per-member velocity history, so the model is team-level only.
7. No external dependency delays the deploy. US-13 assumes the team's ifnotus.space allocation
   and credentials are ready at hour 1; if they are not, the worst case becomes the base case,
   because the deploy story is on the critical path for 10 marks.
8. Bug-fixing after Sprint 2 (hour 10–11) is not counted as productive velocity — it is treated
   as overhead already inside the 30% discount.
9. The submission clock in the brief is fixed, so scope, date and velocity cannot all move.
   Two of the three are held here; the third is what the team is negotiating.

Scenario-specific assumptions (Best: Sprint 1 work is reusable and ceremony overhead is paid
once; Worst: one member unavailable and US-08/deploy overruns) are stated in §3.

## 9. What would make this forecast wrong

- Sprint 1 completing materially fewer than 21 points (then the Likely case is optimistic).
- One member carrying the whole catalogue (the single-person risk in `docs/sprint-1-plan.md`) —
  the team-level velocity would hold while the bus factor destroys it.
- The deploy requiring hash routing, which retro-opens US-03 and US-09 and turns a finished
  story into rework the model does not price.
- The Product Owner decision in §7 being reversed mid-sprint (re-adding US-08b or US-10b would
  break the 42-point fit and push the Must shortfall back up).
