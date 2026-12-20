# Functional review

Executed in installed Chrome 159.0.8154.108 with Playwright against the loopback production preview. Start it with `npm run build` and `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. In a second terminal run `node tests/flows.mjs`. The suite creates an isolated browser context, uses sample details and blocks requests outside the local origin and all methods except GET.

| Area | Observed result |
| --- | --- |
| Linked routes | Passed. All 21 linked paths rendered, including 13 product pages. Checked noindex, image decoding and invalid path and product fallback. |
| Navigation | Passed. Featured vehicle controls, category menu, mobile open and close, return and forward history. |
| Discovery | Passed. Combined application, category and text, persisted URL, no matches, reset and alphabetical order. |
| Comparison | Passed. Three-item limit, duplicate exclusion, reload, replace, remove, clear, add and transfer to enquiry. |
| Enquiry | Passed. Product entry, saved selection, interior-only conditional fields, required and invalid fields, previous answers, edited quantity, review, disabled processing control, failure, retry, confirmation review and reset. Sample email absent from saved browser storage. |
| Gallery | Passed. Interior filter, arrows, sequence, Escape and focus return, touch activation and navigation at 390 px. |
| Contact | Passed. Required fields, local completion and reset with sample data. |
| Runtime | No browser exceptions, error console entries, failed HTTP response statuses, third-party requests or non-GET requests observed. |

The crawl checks linked paths once per pathname and separately exercises representative query combinations. Touch input was simulated in Chrome. These checks do not certify physical device behaviour, other browser engines, every possible input or assistive technology support.

The final suite also passed in Playwright WebKit 27.2 after the focus correction. Both engines checked 21 paths from 47 distinct links. WebKit is an engine test on the host machine, with simulated touch rather than a physical iPhone. Run npm run webkit with the local preview active.
