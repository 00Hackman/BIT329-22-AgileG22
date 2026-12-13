# Definition of Done

**Group 22 · Agile G22** · Applies to every user story in `docs/product-backlog.md`.

A story is not Done until all of the following are true. Anything unchecked means the story moves
back to In Progress, not to Done with a caveat.

## Every story

- [ ] Acceptance criteria from the issue are each demonstrated, not assumed.
- [ ] Code is on a feature branch, merged through a pull request that another member reviewed and
      approved. No self-merge to `main`.
- [ ] Commit history shows the work was built during the sprint, not bulk-committed at the end.
- [ ] The change is reflected in the running build, not only in source files.
- [ ] No console errors in the browser while using the feature.

## Catalogue and content stories

- [ ] All 12 supplied products (`MS-101` … `MS-112`) render with the **exact** code, name, category,
      price and description from the brief. A single altered field fails the story.
- [ ] Prices display to two decimal places in GHS.
- [ ] The five categories (Safety, Pumps, Ropes, Deck Fittings, Electrical) are all reachable.
- [ ] Empty states are real messages, not a blank area.

## Layout and device stories

- [ ] Verified at **375 px**, **768 px** and **1366 px** with no horizontal scroll and no clipped text.
- [ ] Tap targets are at least 44 px on the phone layout.

## Accessibility and chrome

- [ ] Every image has meaningful `alt` text; decorative images use `alt=""`.
- [ ] All controls are reachable and operable by keyboard, with a visible focus state.
- [ ] Text contrast meets WCAG AA.
- [ ] Custom 404 page, favicon, unique page title and meta description are present.

## Deployment stories

- [ ] Build output is static and deploys to the team's ifnotus.space address over HTTPS.
- [ ] Every route loads from the live URL, and refreshing a route works (or hash routing is used).
- [ ] Tested in a private browser window, so it does not depend on a signed-in session.
- [ ] Rollback to the previous release is written in the README and has been practised once.

## Process

- [ ] The board card has moved Todo → In Progress → Done, so cycle time is recorded.
- [ ] Estimate and Start Date fields are filled on the board.
- [ ] Any external library, image, snippet or AI assistance used is acknowledged in the README.

## Explicitly not required for Done

- Performance budgets or Core Web Vitals targets — not asked for in the brief.
- Automated tests — useful, but the brief's evidence is the working product and the board.
