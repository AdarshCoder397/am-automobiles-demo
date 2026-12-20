# Presentation review

## Composition

Reviewed the rendered Chrome build across home, profile, services, catalogue, illustrated and text-only products, gallery, comparison, quote, contact and invalid routes at 1440 and 390 pixels. Automated layout checks covered 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 pixels for those eleven views. No page-level horizontal overflow was found. The populated comparison scrolls inside its labelled region. Screenshots in this directory's screenshots folder include full pages and opening crops. The capture script sizes the browser to the measured document height to avoid an initial repeated-viewport capture defect.

## Independent critiques and refinements

Two reviewers assessed the integrated work. The visual QA critique is in critique.md. The art director separately flagged the short-page footer gap, ambiguous About title, unbalanced last gallery image, compact quote progress and homepage gallery spacing. The revised layout keeps the footer at the bottom, names vehicle bodywork directly, spans the final landscape image, shows the step total and uses a single row for the desktop photo preview. Text-only catalogue rows now have quieter outlined actions. The header mark scales down at 320px. The cover retains the original framing and manual controls.

The final detail review checked new captures at compact, standard phone, tablet, laptop, desktop and ultrawide sizes. The bus source has a tight edge and the van watermark remains visible by design. The limited five-photo set means some images repeat between sections. Recommend approved high-resolution replacement photography before any public launch.

## Tests and measurements

Strict TypeScript and production build passed. Chrome with axe-core found no violations on the eleven tested route states at 390 and 2560 pixels after correcting a skipped heading and conflicting image link labels. Keyboard checks include modal close and focus return. WebKit initially failed lightbox focus restoration, addressed by explicitly focusing the opener before showing the dialog. See functional.md for journey coverage.

Lighthouse mobile on the local production homepage with simulated throttling scored 99 performance, 100 accessibility and 100 best practices. LCP was 2.1 seconds, CLS 0.001, FCP 0.8 seconds and total blocking time 0 ms. Initial LCP was 2.9 seconds. Changes included an early cover request and a 768px responsive source. See lighthouse.json for raw metric values. This is a single final lab run. Field INP, live network behaviour, physical devices, screen readers and formal WCAG conformance remain unverified.

## Lead evaluation

Subjective weighted assessment for private presentation, separate from automated results.

| Criterion | Awarded | Review |
|---|---:|---|
| Art direction | 31/35 | Strong cover and restrained service index. Utility pages are quieter. |
| Photography | 12/15 | Clear focal hierarchy, limited by watermark and source framing. |
| Typography and spacing | 14/15 | Consistent hierarchy and tight cover setting. |
| Mobile | 9/10 | Dedicated tablet and phone layouts. Comparison requires a horizontal gesture. |
| Motion | 4/5 | Manual image changes and reduced motion support. |
| Functionality | 10/10 | Core demo journeys passed. |
| Performance and accessibility | 4/5 | Lab targets met where measured. Field and assistive testing outstanding. |
| Maintainability | 4/5 | Typed content, local adapters and separated routes. Some company copy remains in page components. |
| Total | 88/100 | Suitable for private review. Client verification remains open. |
