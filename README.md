# A. M. Automobiles

Private client demonstration. [Local preview](http://127.0.0.1:4173/)

Use sample information only. The site has no submission service. The red AM mark and wordmark are proposed identities. Business information, product range, photography and usage rights need approval. Keep this build local. A noindex tag does not provide access control.

## Run locally

Use Node 24 and npm. From the studio directory run the following for development.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

For a production preview, stop the development server and use the following commands. If the linked preview is already running, reuse it.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

The build includes strict TypeScript checking. Open the loopback URL through the preview server so history routes and assets resolve. Stop the process with Control-C. Vite may report React Router's framework directive during bundling. This is a browser-only build.

## Verify

With the production preview running, use a second terminal in studio. Tests assume installed Google Chrome and macOS or a compatible Unix shell. The WebKit installation is only needed for the last test.

```sh
npm test
npx playwright install webkit
npm run webkit
npx lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless" --only-categories=performance,accessibility,best-practices
```

The Chrome test refreshes docs/screenshots. To demonstrate the complete flow, add a school bus and water tanker to Compare, transfer the pair to an enquiry, complete sample fields, then select the failure simulation on Review. Retry, review the confirmation and start a new enquiry. Clear the comparison separately. Only vehicle and service selections persist locally.

## Project notes

- [Design system](docs/design-system.md), [benchmarks](docs/research.md) and [interaction plan](docs/ux.md)
- Business review notes are kept locally. See the [image rights](docs/asset-register.md)
- [Implementation guide](docs/integration-guide.md)
- [Functional tests](docs/functional.md), [independent review](docs/critique.md) and [final QA](docs/qa-report.md)
