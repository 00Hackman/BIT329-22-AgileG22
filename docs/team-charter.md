# Flow Analysis — Group 22 · Agile G22

## Definitions and where the numbers come from

- **Cycle time** = the moment a card first entered In Progress to the moment it entered Done,
  read from `flow_log.jsonl`, which `board.py` writes on every real board transition.
- **Lead time** = the GitHub issue's `created_at` to its `closed_at`, read back from the Issues
  API. Moving a card to Done closes the issue automatically, so these stamps are GitHub's, not
  ours. The two sources agree to within 2–23 s (API latency), which is the cross-check.
- **Flow efficiency** = average cycle time ÷ average lead time (ratio of averages, not average
  of ratios).
- Six cards are measured. Issue #1 is excluded because it was moved to Done during board
  set-up, before the transition logger existed — its cycle time is unknown, so it is not counted.

## Results

| # | Card | Est | In Progress | Done | Cycle | Lead |
|---|---|---|---:|---|---:|---:|
| 2 | Product vision and two personas | 3 | 18:27:58 | 18:28:34 | 36 s | 11 m 11 s |
| 3 | Definition of done | 2 | 18:28:40 | 18:30:32 | 1 m 52 s | 13 m 24 s |
| 4 | Team charter | 3 | 18:30:54 | 18:32:30 | 1 m 36 s | 15 m 00 s |
| 6 | Sprint 1 plan | 5 | 18:32:32 | 18:36:51 | 4 m 19 s | 19 m 01 s |
| 7 | Release forecast | 5 | 18:36:53 | 18:42:30 | 5 m 37 s | 24 m 34 s |
| 5 | WIP-limited board | 3 | 18:42:32 | 18:49:08 | 6 m 36 s | 31 m 21 s |

All stamps 13 Dec 2026, UTC, snapshot taken at 18:49:08Z (card #8 — this analysis — closes
after it, so it is not counted in its own averages). Average cycle **3 m 26 s** (median
3 m 06 s, range 36 s – 6 m 36 s). Average lead **19 m 05 s** (max 31 m 21 s). Flow efficiency
**18%**. 21 points completed across 1270 s of work window, of which 1236 s had a card in
progress — 34 s idle between cards.

## What the data shows

The WIP rule was measurable. The charter sets a per-person limit of 1 card in In Progress
(Board rules). The maximum number of cards simultaneously In Progress over the whole window
was 1, and nothing was started before something was finished. Because this batch was authored
by a single member, the run exercises the per-person limit only; the team ceiling (5 across
five members) was never tested and a full-team week would be needed to test it.

82% of lead time was queue, not work. Cards waited an average of 15 m 39 s between being
created and being started, against 3 m 26 s of actual work. The issues were batch-created at
18:17:26–18:17:59 and pulled one at a time. Even in a 20-minute window the pattern is the
classic one: batch-creating the backlog hides waiting time inside lead time, and only cycle
time shows the work itself. Reporting one of the two without the other would flatter the team.

The estimate scale is not calibrated yet. Card 5 (3 points) took 396 s; card 2 (3 points)
took 36 s. Same estimate, eleven times the duration. Card 2 was over-estimated for a solo
author; the spread at equal points says the numbers currently rank stories against each other
and cannot yet be converted to time — which is exactly why `release-forecast.md` flags its
velocity as circular.

## Bottleneck

The slowest card was #5, the board itself — the only card whose constraint sat outside the
team. It took 6 m 36 s for a 3-point setup task because `gh project` calls failed until the
personal access token was re-authorised with the project scope, and the CLI's project number
is positional rather than a flag, so two item-add calls failed silently before being retried
individually. The queue was never in In Progress capacity; it was waiting on credentials and
on tool syntax — neither of which appears in any acceptance criterion. Nothing on this board
had a card for "the token must be able to write to Projects", so the delay surfaced as an
unexplained 4-minute overrun instead of as a blocker.

## The one change to make next sprint

Add an explicit Blocked state and a readiness check at Sprint Planning: no card enters
In Progress unless its external dependencies — access, credentials, a host allocation, an
upstream story — are already resolved, and if they are not, the dependency gets its own card.
Concretely for Sprint 2: one "tooling access verified for all five accounts" card at hour 6,
labelled blocker, because the same class of gate currently threatens US-13a (first deploy on
an unpractised host) and the unrecorded teammate usernames that put Q5's "commits from every
member" at risk. That converts an invisible wait into a card with an owner and a visible
cycle time.

## Validity limits (stated, not buried)

These are real measurements of real transitions, taken inside a single ~21-minute working
sitting rather than across the brief's 12-hour schedule. Throughput here is 59.5 points/hour,
roughly 40× the 1.5 points/effective-hour used in the forecast, because the cards were
authored back-to-back by one person with no meetings, no reviews and no waiting for a
teammate. The absolute values are therefore not a velocity forecast and must not be read as
one. What transfers to the real sprint is the shape: cycle far smaller than lead, WIP held at
1, and a bottleneck in external access rather than in coding.
