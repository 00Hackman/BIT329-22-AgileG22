# Product Backlog — Takoradi Marine & Safety Supplies

**Group:** 22 · **Course:** BIT329 Agile Methodologies
**Product Owner:** Asare Aboagye Lord Hackman (BC/ITS/24/134, `00Hackman`)
**Estimation:** planning poker, Fibonacci (1, 2, 3, 5, 8, 13)
**Case:** static product catalogue, no database server, no online payment; shortlist shown at the counter.

All 12 products from the supplied catalogue (`MS-101`…`MS-112`) must appear with the exact
code, name, category, price and description. That constraint is written into US-01 and is
inherited by every story that renders product data.

| ID | User story | Acceptance criteria (abridged) | Priority | Points |
|---|---|---|---|---|
| US-01 | As a developer I want the 12 supplied products in one data source so every page renders identical figures. | 12 records; fields `code, name, category, price, description`; prices to 2 dp in GHS; 5 categories (Safety, Pumps, Ropes, Deck Fittings, Electrical); no field altered from the brief. | Must | 3 |
| US-02 | As a customer I want to browse the whole range in a grid so I can see what the shop has before travelling. | All 12 cards render name, code, category, price; 1 column at 375 px, 2–3 at 768 px, 3–4 at 1366 px; no horizontal scroll. | Must | 5 |
| US-03 | As a customer I want a product detail view so I can read the full description and price. | Openable from any card and by keyboard; shows code, name, category, price, full description; back control; deep-linkable URL that survives refresh. | Must | 5 |
| US-04 | As a customer I want a home page with three featured products and a link to the full catalogue. | Exactly 3 featured items; link reaches the catalogue; page title and meta description present. | Must | 3 |
| US-05 | As a customer I want to search by name or code so I can find a product fast at the harbour. | Case-insensitive substring match on name **and** code (`pump`, `MS-105`); result count shown; useful empty state; clear control restores the list. | Must | 5 |
| US-06 | As a customer I want to filter by category so I can see only safety gear or only ropes. | All 5 categories selectable; active filter visibly marked; reset returns to 12 products; empty state if a filter yields nothing. | Must | 5 |
| US-07 | As a customer I want to sort by price or name so I can compare cost across the range. | Price low→high and high→low; name A→Z; sort holds while a filter is active; reset returns to catalogue order. | Should | 3 |
| US-08 | As a customer I want a shortlist that survives a reload so I can show it at the counter. | Add/remove from card **and** detail view; live count badge; persists across reload via `localStorage`; dedicated page or drawer; total value in GHS; empty state; all operable by keyboard. | Must | 13 |
| US-09 | As a customer I want related products on a detail page so I can see alternatives from the same category. | At least 3 products from the same category; the current product excluded; categories with fewer than 3 items handled gracefully. | Should | 3 |
| US-10 | As a customer I want a mobile-first shell so the site is usable on a phone at the quay. | Verified at 375 px, 768 px and 1366 px; tap targets ≥ 44 px; no clipped text or overflowing cards. | Must | 5 |
| US-11 | As a customer using a keyboard or a screen reader I want the site to be accessible. | Alt text on every image; all controls keyboard-reachable with visible focus; AA contrast; landmark regions; zero console errors. | Should | 5 |
| US-12 | As a customer I want proper site chrome so the page behaves like a real product. | Custom 404 page; favicon; unique title per route; meta description present. | Could | 3 |
| US-13 | As the team I want the build deployed to our ifnotus.space address so the lecturer can test it. | Static build output; loads over HTTPS; route refresh works or hash routing is used; no console errors on live; rollback steps documented in README. | Must | 8 |
| US-14 | As the owner I want a print-friendly shortlist so I can tick items at the counter. | Shortlist prints without navigation; prices and total visible; ≤ 1 page at A4. | Won't (this release) | 5 |

**Totals:** 14 stories · 71 points estimated · Must 52 · Should 11 · Could 3 · Won't 5 ·
**66 points in release scope** (the 5-point US-14 is Won't for this release, so it is excluded from
the forecast in `docs/release-forecast.md`).

## Planning-poker reasoning for the two largest estimates

### US-08 — Persistent shortlist (13 points)

Open-ended: it is the only story that owns *state* in a product that otherwise has none. The
case explicitly rules out a database server, so the shortlist has to live in the browser and
still survive a reload, which forces a persistence layer, a serialisation shape, and migration
thinking if the shape changes.

It is also the only story with four surfaces at once — the add/remove control on each of 12
cards, the same control on the detail view, a count badge in the header, and a dedicated page
or drawer — and all four must agree at all times. That is the reason it scored higher than the
catalogue grid (5) even though the grid renders more content: the grid is stateless and each
card is the same component, whereas US-08 needs a shared store and subscription model.

The team opened at 8 and 13. The 8 assumed a single page with no drawer; the 13 assumed the
drawer *and* the page sharing one store. The discussion settled the acceptance criteria to
require both, plus the GHS total and keyboard operation, so 13 was kept. It is the release
risk: if it slips, the counter workflow the owner actually asked for is missing.

### US-13 — Static build and live deployment (8 points)

Highest *uncertainty* rather than the most code. Nobody on the team has deployed to an
ifnotus.space address before, so there is no known baseline. The story is not just "upload
files": it must produce a reproducible static build, serve over HTTPS, and keep deep links
working on refresh — which for a multi-route front end usually means either rewriting routes
on the host or converting the app to hash routing, and that choice touches every link in
US-03 and US-09.

It scored above US-10 (5) even though US-10 spans three breakpoints, because US-10's work is
visible and testable locally in minutes, while US-13's failure mode is invisible until it is
live and can only be diagnosed on the deployed host. The team also weighted the rollback
documentation, which has to be verified by actually rolling back. Opened 5 and 8; the member
who has broken a deploy before held 8 and carried the argument.

## Refinement notes

- US-01 is a dependency for US-02, US-03, US-05, US-06, US-07, US-08 and US-09; it is scheduled first.
- US-14 is explicitly out of scope for this release so the forecast reflects the real commitment, not the wish list.
- No story exceeds 13; anything larger would be split before it enters a sprint.
- **Splits recorded during forecasting** (see `docs/release-forecast.md`), done so no 13-point card
  sits unsplittable on the critical path:
  - US-08 → US-08a add/remove + count badge + reload survival (5), US-08b dedicated page + GHS total
    (5), US-08c drawer (3).
  - US-13 → US-13a first static deploy live over HTTPS (5), US-13b deep-link refresh + rollback
    documentation (3). US-13a moved into Sprint 1 because Part C puts first deployment at hour 1–5.
  - US-10 → US-10a 375 px and 768 px pass (3), US-10b 1366 px pass (2).
  Point totals are unchanged by splitting; only the order value can land in changes.
