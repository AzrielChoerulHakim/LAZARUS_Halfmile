# Design decisions — Halfmile

Source: user brief (4 December 2026), project-supplied `halfmile-landing.html`, Lazarus Design OS `AGENTS.md`, `DESIGN.md`, typography/voice/mobile/scroll and originality protocols. Verified facts are facts about the *concept*, not about real courier operations. No reviews or business results were provided.

**Thesis:** a dispatch poster becomes a traceable sample journey; direct movement is the service.

## A — Dispatch poster / journey
Order: Service promise → Sample route with milestones → Rates → Interactive dispatch → FAQ

Type: Condensed street-poster display, readable sans, monospaced time. Media: Original angular bicycle/city vector; schematic route. Interaction: One scroll-linked route and explicit milestone controls. Tradeoff: Longer editorial experience, but directly demonstrates the service. Selected.

## B — Dispatch ticket first
Order: Sample request → Fare → Status → Service details

Type: Compact form labels, prominent values, plain reading prose. Media: Ticket and stamps; no hero scene. Interaction: Complete the sample form first. Tradeoff: Utility is clear but reduces visual first impression. Rejected in favor of A.

## C — Street atlas
Order: Route overview → Stops → Service bands → Dispatch

Type: Map hierarchy and map labels, restrained headings. Media: Large static street diagram. Interaction: Select individual route stops. Tradeoff: May resemble a real geolocation product despite fictional data. Rejected in favor of A.

## D — Courier field journal
Order: Pickup vignette → Crossing vignette → Handoff vignette → Service details

Type: Narrative paragraphs with modest typographic chapters. Media: Sequential original illustrations. Interaction: Linear reading only. Tradeoff: Story feels personal but hides pricing and booking too long. Rejected in favor of A.

## E — Rate board
Order: Distance options → Comparison → Sample request → Process

Type: Aligned prices, dense comparison rows, plain language. Media: Typographic tables, no atmospheric art. Interaction: Fare band comparison. Tradeoff: Practical but visually less useful for a studio showcase. Rejected in favor of A.

## F — Four-frame comic
Order: Request frame → Pickup frame → Ride frame → Handoff frame → Rates

Type: Caption-first speechless comic panels with short headings. Media: Four independent illustrations. Interaction: Sequential static panels. Tradeoff: Higher illustration workload and risk of small text on phones. Rejected in favor of A.

## G — Service dossier
Order: Concept disclosure → Service scope → Workflow → FAQ → Sample booking

Type: Document-like headings and longer measures. Media: Small diagrams and clean document margins. Interaction: Anchor navigation, native details. Tradeoff: Credible but may read like an administrative document rather than a brand. Rejected in favor of A.

## Chosen system
One dominant mechanism: SVG journey trace (documented fictional timeline). No supporting scroll effects, no forced pin lengths, no GSAP, no WebGL. Original vector illustrations are not testimonial evidence. Preserve the supplied red/cream/ink identity while replacing its multi-stage pinned layout. No fabricated client testimony. Prototype source is the user-supplied HTML, not a license to copy unrelated source projects.

## Delivery limits
Design decisions and type specimens are recorded; the full Design OS design/release validators, screenshot inspection and independent review have not been run. This is a committed implementation, not a certified release.
