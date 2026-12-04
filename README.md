# HALFMILE — Lazarus Dev showcase

A fictional same-day bicycle courier website for prospective design clients. Static, standalone HTML: open `index.html` or serve the directory using any static host. No build, external JS libraries, booking backend, payment, real customer testimonials or live GPS. Google Fonts are optional; fallback stacks are defined.

The central interaction is a schematic route synchronized with four sample milestones on desktop, with explicit controls on compact/reduced-motion layouts. A sample dispatch form generates and copies a local slip only.

Design records: [decisions](DESIGN_DECISIONS.md), [contract](design-contract.json), [typography](TYPE_SPEC.md), [specimens](type-specimens.html), [voice](TONE_OF_VOICE.md), [mobile](MOBILE_VISUAL_QA.md), [scroll plan](scroll-plan.json).

Browser QA harness: `npm install --no-save playwright` then `npx playwright install chromium` and `node qa/browser.mjs`. Artifacts written to `qa-output/`. Browser evidence and live deployment have not been verified at the time of writing.
