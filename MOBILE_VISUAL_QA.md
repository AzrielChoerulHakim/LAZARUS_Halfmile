# Mobile plan and QA status

Normal reading sequence: hero → promise → journey → rates → dispatch → FAQ. Navigation wraps rather than overlays. Illustration is a complete scalable vector in normal flow; no text laid over it. At widths ≤740 or heights ≤650 the route panel is unpinned and all milestones remain visible; controls select stages without scrolling. Reduced motion likewise avoids a pinned route. Without JS, the full route is visible, all text survives, the sample form is disabled.

Review every section at 320 and 390, then 640/768/1024/1440 and 844×390. Risk: wordmark fallback, short viewport route size, SVG labels, fare columns, keyboard/form, text spacing. Require real screenshot inspection; automated geometry checks do not certify aesthetics. None of the browser captures or independent reviews have yet been performed. Use `qa/browser.mjs` to collect evidence.
