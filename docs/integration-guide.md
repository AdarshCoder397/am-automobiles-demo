# Local architecture and integration guide

React, strict TypeScript, React Router and Vite keep all 21 paths usable from one local static preview. A client-only implementation fits the private demo and keeps enquiry data inside the tab. Route components for catalogue, detail, comparison, quote and contact load on demand. The Vite preview supplies the history fallback. The intentionally designed unknown route is client-side and returns the shell's HTTP status.

## Editing

* Edit the Product objects, categories and service choices in src/data.ts. Preserve slugs and service values in saved drafts or migrate them in src/state.ts. The current product name, application and category drive search. Review ordered cover and featured keys in Home.tsx whenever images change.
* For a future CMS, validate an export at build time against ContentSource in src/integrations.ts and generate data.ts from it. Carry forward only approved records. Populate specifications by slug with approved display names and values. Update the availability copy only after verification. Gallery references are derived from product image keys. Photo descriptions are in ui.tsx. See the asset register for optional regeneration. The included WebPs are sufficient for the build.
* Edit profile and capability copy in Company.tsx. After sign-off, populate Business fields for Contact.tsx, reconcile the footer in main.tsx and replace the map adapter only after address verification. There is no active mapping provider.
* src/base.css owns tokens and shared components. Page styling is scoped in home.css, catalogue.css and forms.css. Keep the cover preload sizes in public/cover.js aligned with ui.tsx. Fontsource packages provide local Latin variable fonts under their included licences.

## Integration boundaries

Quote.tsx uses a local timer in demo.simulate with a failure flag and callback. Contact.tsx only validates and clears local state. Neither mock passes form contents to an adapter. Compare and quote selections use am-compare and am-quote in localStorage with an in-memory fallback. Free text and personal fields stay in React memory. Navigating away discards them.

For a separately approved live product, define a server-side lead schema with consent, explicit retention, duplicate handling and abuse controls. Connect CRM and transactional email on that server only. Model actual delivery outcomes separately from demo confirmation. Do not store credentials in Vite client variables. demo.track is inert. Any future analytics should use consented events with no form values. Preserve the local-only content policy and disabled submission guard in the demonstration. Metadata is rendered in the browser and includes no public canonical domain or unverified structured claims. Before public release, separately review hosting, indexing, server-rendered metadata, HTTP status handling, information security and licences.
