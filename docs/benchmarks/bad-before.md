# Recall on the W3C BAD "before" pages (2026-12-12)

Summary and other benchmarks: [../BENCHMARKS.md](../BENCHMARKS.md).

Source of truth: W3C's annotated "before" pages (`/WAI/demos/bad/before/annotated/*.html`, 35 notes)
and the per-page conformance reports (`/before/reports/*.html`). Audit: A11y Audit `main` at `f04b58f`
(2026-12-12; first run 2026-12-05 at `d656bba`), the pages pinned in `scripts/bad-manifest.json`
(`npm run test:bad -- --dump <file>`, and `--judge` for prompts on), 4 pages, desktop, every check on; once with `judgementPrompts` off (default) and
once on. Every row was matched by hand to the element in the audit result.

V = violation, R = review, M = missed. Out of scope: AAA or advisory only.

## Annotated barriers

| Page | Note | Barrier | WCAG | Default | Prompts on | Found by |
|---|---|---|---|---|---|---|
| home | 01 | Logo alt text is a long description, not the logo text | 1.1.1 F30 | M | R | image-name-descriptive |
| home | 02 | Image without alt | 1.1.1 F65 | V | V | axe image-alt |
| home | 03 | Link not visually distinct | 1.4.8 (AAA) | out | out | |
| home | 04 | CSS background image, title="image" | 1.1.1 F3 F30 | M | R | image-of-text |
| home | 05 | "Read more..." links | 2.4.4 | R | R | tree-ambiguous-links |
| home | 06 | Reading sequence not meaningful (layout columns) | 1.3.1 1.3.2 | M | M | |
| home | 07 | Image link with empty alt | 2.4.4 4.1.2 F89 | V | V | axe link-name |
| home | 08 | Decorative bullet with alt="bullet" | 1.1.1 F39 | M | R | image-name-descriptive |
| home | 09 | List not marked up as a list | 1.3.1 F2 | R | R | list-not-marked |
| home | 10 | Image with wrong alt | 1.1.1 F30 | M | R | image-name-descriptive |
| news | 01 | Heading not marked up (font element) | 1.3.1 F2 | R | R | heading-not-marked |
| news | 02 | Font hard to read | 1.4.8 (AAA) | out | out | |
| news | 03 | Columns too close | 1.4.8 (AAA) | out | out | |
| news | 04 | Reading sequence not meaningful | 1.3.2 | M | M | |
| news | 05 | Image link, purpose unclear | 2.4.4 | M | R | link-purpose |
| news | 06 | Link distinguished by colour only | 1.4.1 F73 | M | M | |
| news | 07 | Emphasis not marked up | 1.3.1 | M | M | |
| news | 08 | Deprecated markup | advisory | out | out | |
| news | 09 | Chart with alt="" | 1.1.1 F30 | R | R | image-hidden-decorative |
| news | 10 | Image with wrong alt | 1.1.1 F30 | M | R | image-name-descriptive |
| tickets | 01 | Image of text as heading, no alt | 1.1.1 1.3.1 1.4.5 | V | V | axe image-alt |
| tickets | 02 | Table column headings not marked up | 1.3.1 F2 F43 | M | M | |
| tickets | 03 | CSS used for meaning | 1.3.1 F2 | M | M | |
| tickets | 04 | Image of text with wrong alt | 1.1.1 1.4.5 F30 | M | R | image-name-descriptive |
| tickets | 05 | Data table without caption or headers | 1.3.1 | R | R | table-no-headers |
| tickets | 06 | Contrast #41545D on #A9B8BF | 1.4.3 | V | V | axe color-contrast |
| tickets | 07 | Abbreviations not expanded | 3.1.4 (AAA) | out | out | |
| tickets | 08 | Heading and list not marked up | 1.3.1 F88 | R | R | heading-not-marked, list-not-marked |
| survey | 01 | Instructions needed to fill the form are missing | 3.3.2 | M | M | |
| survey | 02 | Radio buttons not grouped | 1.3.1 3.3.2 | R | R | component-group-label |
| survey | 03 | Radio button not associated with its label | 3.3.2 | V | V | axe label |
| survey | 04 | Select without a label | 3.3.2 | V | V | axe select-name |
| survey | 05 | Long select not grouped for keyboard use | 2.1.1 | M | M | |
| survey | 06 | Reading sequence of the form not meaningful | 1.3.2 2.4.3 | M | M | |
| survey | 07 | Data table read in the wrong order | 1.3.1 F2 F43 | M | M | |

In scope (A/AA): 30.

| | Default | Prompts on |
|---|---|---|
| Violation | 6 (20 %) | 6 (20 %) |
| Review | 7 (23 %) | 14 (47 %) |
| Missed | 17 (57 %) | 10 (33 %) |
| False positives | 0 | 0 |

Every violation is axe's. Prompts on adds 338 review elements over the 4 pages (link-purpose 174,
image-of-text 121) to cover 7 more barriers.

## Template barriers in the W3C reports, not annotated

| Barrier | WCAG | Result | Found by |
|---|---|---|---|
| Navigation links remove their own focus (`onfocus="blur();"`) | 2.1.1 2.4.7 3.2.1 F55 | R | focus-skipped ("Tab skipped a visible control"; the cause is not named) |
| Quick menu select navigates on change | 3.2.2 | R | context-change-on-input |
| No page language | 3.1.1 | V | axe html-has-lang |
| Page titles not descriptive | 2.4.2 | M (R with prompts) | page-title-descriptive |
| No way to bypass blocks | 2.4.1 | M | axe bypass passes: the page has one heading |
| Inconsistent identification | 3.2.4 | M | |
| Parsing | 4.1.1 | out | obsolete in WCAG 2.2 |

## What it shows

1. **No false positive, low recall.** 6 of 30 barriers are reported as violations, all by axe.
2. **One certain failure is reported only as review:** focus removed by script (W3C failure F55,
   2.1.1, 2.4.7, 3.2.1). Focusing the element and finding focus gone at once is a measurement, not
   a judgement. It is the strongest new own violation candidate, ahead of Tier A in
   `PLAN-VIOLATIONS.md`, and the review text should name the cause today. Done in PR #40
   (`focus-removed`).
3. **Structure (1.3.1) is the largest gap:** 8 of 21 misses. Headings, lists and data tables built
   from presentational markup. These are review candidates from measured facts (text styled as a
   heading with no heading role, a table with text in every cell and no header cell, bullet images
   with line breaks), never violations. Done in PR #40 (`heading-not-marked`, `table-no-headers`,
   `list-not-marked`).
4. **Reading order (1.3.2, 2.4.3):** 3 misses. A review candidate: DOM order compared with visual
   order from the element boxes.
5. **Judgement prompts work but cost:** +7 barriers covered as review, +338 review elements. They
   need "review a finding once" (`PLAN-NEXT-RELEASE.md` section 1) before they can be on by default.

Changes since 2026-12-05: four notes moved from missed to review, from the rules added in PR #40
(`heading-not-marked`, `list-not-marked`, `table-no-headers`). Three findings sit near a note but are
not counted, because they are about another element or another problem: `visual-order-differs` on
news (the "Return To Sender" text, not the "Your Shout" section of note 04), `table-irregular` on
survey (the newsletter table, about structure, not the reading order of note 06), and
`color-contrast` on the tickets table of note 02 (that is note 06).
