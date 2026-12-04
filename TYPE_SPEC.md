# Halfmile typography

Audience: prospective studio clients / fictional courier users. Content: user-supplied Halfmile HTML and explicitly fictional editorial draft. English. Long labels include “Longer / dedicated” and “Today — earliest available.”

Thesis: a street poster needs a recognizable, compact masthead and immediate operational clarity. The body must not inherit condensed uppercase.

## Same-copy monochrome alternatives
See [three specimens](type-specimens.html). A: restrained Archivo, most neutral but less distinctive. B: Anton display, Archivo reading, compact line lengths, operational readout; selected. C: density-led Archivo and data-first columns; clearer for a dispatch tool but less expressive on arrival. These HTML specimens are authored proposals, not visually verified screenshots.

| Role | Family | Behavior |
|---|---|---|
| Masthead / display | Anton 400 | responsive clamp, compact line height, wrapping permitted |
| Body / controls | Archivo 400–800 | 16px nominal, 1.6 leading, readable measure, native controls |
| Time and reference | system monospace | tabular numeric rendering, only real interface labels |

Anton and Archivo are SIL Open Font License 1.1, verified via https://raw.githubusercontent.com/google/fonts/main/ofl/anton/OFL.txt and https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/OFL.txt . Google Fonts CSS delivery; no binary redistribution. Fallback: Arial Narrow, Impact, Arial, system monospace. Heading hierarchy: h1 brand, section h2, stop h3. Native text remains selectable.

Browser, 200% resize, contrast, long labels, fallback, 320px reflow and independent reading feedback: NOT TESTED. See QA harness. Release sign-off: NOT YET VERIFIED.
