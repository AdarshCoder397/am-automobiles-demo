# Interaction plan

## Routes by buyer intent

| Visitor question | Starting point | Next action |
| --- | --- | --- |
| What does this firm do? | Home or About | Follow an example to its product or browse Capabilities |
| Can I see the interior? | Projects | Filter, open a photograph, step through the filtered set and return to the same position |
| Which vehicle fits my use? | Catalogue | Narrow the list by category and use, inspect individual pages, compare up to three |
| What do I need for a quote? | Product or comparison | Carry choices into Request a Quote and describe the work |
| Can I discuss repair work? | Capabilities or Contact | Pick a service or try the local contact form with sample details |

## Navigation and content hierarchy

Keep the wordmark linked to Home. Keep About, Capabilities, Catalogue, Projects and Contact one step away and give Request a Quote the strongest visual emphasis. Keep the catalogue index directly reachable even when categories have their own menu. Give comparison a persistent entry from product discovery. Put verification notices close to the affected material. Distinguish a vehicle body from a complete vehicle and an interior from either. Only show directly relevant imagery. Do not use unrelated images to fill out search results.

Use URL state for discovery so refreshing and returning from a detail view preserves the search. Combine search and facets with AND. Keep zero results recoverable with a reset action. Announce result totals and comparison limits. Retain product identifiers locally, deduplicate on read and discard unknown identifiers. Keep free text and personal fields out of URLs, durable storage and network requests.

## Small screens and accessibility

Prioritise the company name, primary action and menu trigger at narrow widths. Avoid hover-only discovery. Keep filters and sorting reachable with native controls, visible labels and adequate spacing. If the comparison table overflows, give the table its own labelled, keyboard-scrollable region and a visible cue to scroll. Keep the rest of the page within the viewport.

Use landmarks, a skip link, one page heading, real links for routes and buttons for actions. Preserve visible focus. Modal views should contain keyboard focus, allow Escape and restore the trigger on exit. Lightbox controls and captions must survive short landscape windows. Provide non-gesture alternatives and respect reduced motion.

At each enquiry step show the current position, retain prior answers and make the first error easy to find. Offer uncertainty for technical decisions. Review should include only applicable answers. Disable repeated completion during processing. A simulated failure should leave the review intact. Explicitly state that nothing was sent and provide routes to review, start over and browse.

## Review gates

Test narrowing results, opening a detail and using Back. Try duplicate and fourth comparison items, replacement, reload and transfer into an existing enquiry. Exercise a mixed selection, remove an item, inspect conditional answers and retry a simulated error. Check keyboard-only use, focus return, 320 px overflow, 200% zoom and reduced motion. These are design checks. See the QA report for measured coverage.
