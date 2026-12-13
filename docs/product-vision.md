# Product Vision — Takoradi Marine & Safety Supplies Catalogue

**Group 22 · Agile G22** · Product Owner: Lord Hackman Asare Aboagye (BC/ITS/24/134, `00Hackman`)

## Vision statement

Give every boat owner and fishing crew at Takoradi harbour a phone-fast way to see exactly what
Takoradi Marine & Safety Supplies stocks, at what price, so they arrive with a shortlist instead
of a guess.

## Target customer

Small-scale fishing crews and private boat owners who buy safety equipment, pumps, ropes and deck
fittings from the shop at the harbour. Today they work from a printed price list and a WhatsApp
catalogue, which means they cannot search the range, compare prices, or confirm what exists before
travelling to the counter. The buyer is often on a shared or low-bandwidth phone, standing at the
quay, and is price- and stock-sensitive rather than brand-driven.

The owner is the secondary customer: she needs fewer wasted counter visits and a shortlist she can
read straight off a screen.

## Personas

### Persona 1 — Kojo Bentum, skipper of a 7 m open fishing boat

- **Context:** owns and operates one boat with three crew; buys rope, flares, pumps and life jackets
  four or five times a year, usually the same week he lands a good catch.
- **Goal today:** walks to the harbour shop, finds the price list in a folder, discovers the 12 mm
  rope is out, and leaves without buying the shackle set he also needed.
- **What he wants from the site:** search for `MS-107` or type "rope", see the price in GHS
  immediately, and hold a shortlist he can show at the counter.
- **Constraint:** shared family phone, patchy data at the quay, one hand free while working.
- **Success looks like:** he arrives already knowing he wants the 12 mm Boat Rope at GHS 95.00 and
  the Anchor Rope at GHS 160.00, and the shop has his list ready.

### Persona 2 — Auntie Adjoa, owner of the shop

- **Context:** runs the business alone with one assistant; maintains the printed list and a WhatsApp
  catalogue of photos that nobody can search.
- **Goal today:** stop answering the same three WhatsApp questions — *do you have it, how much, can
  I get it today* — and stop the counter queue from stalling while she flips through the folder.
- **What she wants from the site:** customers arrive with a shortlist they can hand over, with
  prices already agreed in their head.
- **Constraint:** no database server, no online payment, no time to maintain a CMS. The catalogue
  has to be a static file the team edits.
- **Success looks like:** a customer shows a saved shortlist of four items and the sale closes in
  under two minutes.

## Success measures

1. **Range findability.** A first-time visitor can locate any of the 12 supplied products by name or
   code within 30 seconds on a 375 px phone screen, measured by timing five people on the live site.
2. **Shortlist use.** At least one saved shortlist survives a reload and reaches its own view with a
   correct GHS total — the counter workflow the owner actually asked for, verified on the deployed
   URL rather than locally.
3. **Catalogue fidelity.** All 12 products render with the exact code, name, category, price and
   description from the brief, with zero altered fields, checked against the supplied table before
   each release.

## Deliberate exclusions

No database server, no online payment, no stock-counting integration — the brief specifies a static
catalogue. US-14 (print-friendly shortlist) is scoped out of this release so the forecast reflects
what the team will actually commit to.
