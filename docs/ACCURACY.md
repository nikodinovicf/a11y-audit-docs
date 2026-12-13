# Accuracy contract

A11y Audit must never report a failure that is not real. What it can check with certainty, it
reports. What it cannot, it marks for a person to check by hand. This document defines the rules
every check follows and lists, for every rule that may report a failure, the evidence behind it.

## Three kinds of result

| Kind | In the report | What it means | Effect on the VPAT |
|---|---|---|---|
| `violation` | Verified failure | The rule observed a failure with certainty. | A person confirms or rejects every failing element in the checklist. Only confirmed failures count towards "Partially Supports" or "Does Not Support". |
| `review` | Needs a person | An exact observation that a person must judge, with test steps. | None. It shows where to look. |
| `info` | Information | A fact about the page, for example how many images it has. | None. |

There is no automated pass. "No violations" never means "Supports": only a person can rate a
criterion Supports, with a sign-off and manual evidence.

## When a rule may report a violation

A rule may report `violation` only if all of these hold:

1. **It is listed** in `src/core/accuracy.ts` (`AXE_VIOLATION_RULES` or `OWN_VIOLATION_RULES`)
   and has a row in the tables below. Any other rule's violation is reported as `review`. A rule
   added by a new axe-core version is therefore a review until it is checked.
2. **The observation is deterministic or measured without interpretation.** For example, an
   attribute is missing, a name is empty, or a click changed the page and Enter did not.
3. **It has no false positive on the test corpora**: the W3C ACT Rules test cases
   (`npm run test:act`, CI fails on any false positive) and the W3C BAD "after" pages
   (`npm run test:bad`, run before each release; it fetches from www.w3.org, so it is not in CI),
   and every violation it reports on the [real-site corpus](#real-site-corpus) is reviewed as correct.
4. **It has test pages** where it must report the failure and at least one where it must not.
5. **Low confidence is never a violation.** `finding()` turns a low-confidence violation into a review.

A rule that fails one of these is changed to report `review` with the exact observation, or it is
removed. A rule shown wrong in practice (a failure a person rejected in the checklist, with a
reason) goes back to this review.

## How a result is written

Every result says three things:

- **Observed:** what exactly was found, as a fact. Not "may not be announced", but "the text X
  appeared after submit and no live region changed".
- **Where:** the page, state, viewport, CSS selector and, where available, a screenshot.
- **Check by hand:** the steps a person follows to decide.

Words that guess ("may", "might", "possibly", "likely") do not belong in a violation.

## Rules that may report a violation

Keyboard rules wait up to 1 second for a late effect of the key (animation, debounce, lazy
loading) before the comparison click, so a delayed reaction is not counted as the click's.

Status (2026-11-30): every rule listed here passed the W3C ACT corpus with no false positive, and
every violation it reported on the [real-site corpus](#real-site-corpus) was reviewed as correct.
Rules that failed that review were fixed or became reviews. "No real-site occurrence yet" means the
rule found nothing on the 67 real pages, so its evidence is the ACT corpus and its test pages only.
A rule whose evidence says "None yet" or lacks a must-not-report test does not meet condition 4 yet.

### A11y Audit checks

| Rule | Criterion | How it decides | Evidence | Status |
|---|---|---|---|---|
| `keyboard-activation-enter` | 2.1.1 | A click on a custom control changed the page; Enter did not. | `test/rule-review.test.ts`: must report (span with onclick only, handler on mousedown only); must not (Enter with a 400 ms delay, delegated document handler, control re-rendered on activation, a click that lands on a link inside the control; a button that changes only its aria-label). ACT corpus: reported only on real failures | Violation; real sites: 1 of 1 correct |
| `keyboard-activation-space` | 2.1.1 | A click toggled a custom control; Space did not. | `test/rule-review.test.ts`: must report (checkbox toggled by click only); must not (Space handled on keyup) | Violation; rule test pages, no real-site occurrence yet |
| `focus-indicator-missing` | 2.4.7 | No pixel changes between focused and unfocused screenshots, measured twice. Never a violation on iframes, embedded objects, form fields (screenshots cover them, and the text caret is their focus sign), or when the page moves focus during the measurement. A review when a parent changes its style on focus (`:focus-within`): the indicator can be drawn on the parent, outside the measured area (wordpress.org plugin cards, 2026-12-12). | Unit and browser tests; `test/rule-review.test.ts`: must report (outline removed); must not (box-shadow with a 250 ms transition), and `test/act-regressions.test.ts` (iframes, page moves focus). ACT corpus: 0 false positives | Violation; real sites: 5 of 5 correct |
| `focus-removed` | 2.4.7 | The element received focus (a focus event reached it) and focus was on the page itself when focus() returned and still after the settle time, measured twice: a script removed it (W3C failure F55). Focus moved to another element, or given back to a re-rendered control, is not reported. The Tab review for 2.1.1 names the cause. | `test/rule-review.test.ts`: must report (onfocus="blur()", a focus listener that blurs); must not (focus moved to another control, control re-rendered and focused again) | Violation; rule test pages, W3C BAD demo (navigation links) |
| `dialog-open-keyboard` | 2.1.1 | A click opened a dialog; Enter did not. | `test/rule-review.test.ts`: must report (div role=button opens the dialog on click only); must not (native button, dialog opens after 300 ms) | Violation; rule test pages, no real-site occurrence yet |
| `menu-open-keyboard` | 2.1.1 | A click opened a menu; Enter and Arrow Down changed nothing that the click changed. | `test/rule-review.test.ts`: must report (span opens the menu on click only); must not (Enter opens a popup without a menu role, as on vuejs.org and IKEA) | Violation; real-site false positives fixed (see [Real-site corpus](#real-site-corpus)), none left |
| `accordion-keyboard` | 2.1.1 | A click toggled the panel; Enter did not. | Browser test `test/deep-audit.test.ts` (must report) | Violation; rule test pages, no real-site occurrence yet |
| `disclosure-keyboard` | 2.1.1 | A click toggled the panel; Enter did not. | `test/rule-review.test.ts`: must report (div role=button toggles on click only); must not (native button, panel toggles after 300 ms) | Violation; rule test pages, no real-site occurrence yet |
| `tabs-arrow-keys` | 2.1.1 | Arrow keys do not move between tabs and only one tab has tabIndex 0 or more. | `test/rule-review.test.ts`: must report (no arrow keys, one tab in the Tab order); must not (arrows on a document handler, 250 ms delay, tabs beyond the focus walk's last stop) | Violation; real-site false positives fixed (see [Real-site corpus](#real-site-corpus)), none left |
| `radio-group-arrow-keys` | 2.1.1 | Arrow keys do not move between radios and only one is in the Tab order. | `test/rule-review.test.ts`: must report (no arrow keys, one radio in the Tab order); must not (arrows with a 250 ms delay, native radios) | Violation; rule test pages, no real-site occurrence yet |
| `menubar-arrow-keys` | 2.1.1 | Arrow keys do not move between menubar items and only one is in the Tab order. | `test/rule-review.test.ts`: must report (no arrow keys, one item in the Tab order); must not (arrow keys move focus) | Violation; rule test pages, no real-site occurrence yet |
| `link-colour-only` | 1.4.1 | W3C failure F73. A link in running text (a paragraph, list item or cell with words of its own) has a colour under 3:1 against that text. The link and everything in it have no underline, border, box shadow, background, image, icon or `::before`/`::after` content, and the same font family, size, weight, style, case, variant and letter spacing as the text. Any other cue, or 3:1 or more, leaves it a review. | `test/rule-review.test.ts`: must report (a paragraph, a list item, a table cell); must not (a gradient underline, an arrow after the link, a code font, weight 500, small caps, an image in the link, links in a list). Real sites: 34 of 34 correct on 5 sites, checked on replay screenshots 2026-12-11 | Violation since 2026-12-11 (after 0.10.0) |

### axe-core rules (4.14.1, WCAG 2.x A and AA)

ACT evidence is from the W3C ACT Rules test cases at commit 4ce3d61, for the ACT rules that axe
maps to (`actIds`). "Failed detected" counts ACT failed examples where the axe rule reported a
violation; an ACT rule is often broader than the axe rule, so a low number is not a false negative
of the axe rule.

| Rule | Criteria | Evidence | Status |
|---|---|---|---|
| `area-alt` | 2.4.4, 4.1.2 | ACT: 17 passed/inapplicable, 0 false positive(s); 1 of 11 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-allowed-attr` | 4.1.2 | ACT: 15 passed/inapplicable, 0 false positive(s); 2 of 2 failed detected; real sites: 2 false positive(s) | Review only: An attribute the role does not allow is ignored, which harms a user only when it carried needed information; the ACT rule (5c01ea) is only proposed. |
| `aria-braille-equivalent` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-command-name` | 4.1.2 | ACT: 12 passed/inapplicable, 0 false positive(s); 1 of 5 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-conditional-attr` | 4.1.2 | ACT: 15 passed/inapplicable, 0 false positive(s); 0 of 2 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-deprecated-role` | 4.1.2 | ACT: 9 passed/inapplicable, 0 false positive(s); 0 of 2 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-hidden-body` | 1.3.1, 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-hidden-focus` | 4.1.2 | ACT: 9 passed/inapplicable, 0 false positive(s); 5 of 6 failed detected | Violation; real sites: 33 of 33 correct |
| `aria-input-field-name` | 4.1.2 | ACT: 13 passed/inapplicable, 0 false positive(s); 3 of 9 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-meter-name` | 1.1.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-progressbar-name` | 1.1.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-prohibited-attr` | 4.1.2 | ACT: 15 passed/inapplicable, 0 false positive(s); 0 of 2 failed detected; real sites: 5 false positive(s) | Review only: A name on an element without a role is ignored, which harms a user only when it carried needed information; the ACT rule (5c01ea) is only proposed. |
| `aria-required-attr` | 4.1.2 | ACT: 11 passed/inapplicable, 0 false positive(s); 5 of 5 failed detected | Violation; real sites: 1 of 1 correct |
| `aria-required-children` | 1.3.1 | ACT: 25 passed/inapplicable, 0 false positive(s); 11 of 14 failed detected | Violation; real sites: 12 of 12 correct. Review when the role and its context meet through an `<li>` of a `<ul>`/`<ol>` whose role is changed (`ul role="tablist"`, rts.rs): Chrome leaves that `<li>` out of the accessibility tree, axe does not |
| `aria-required-parent` | 1.3.1 | ACT: 11 passed/inapplicable, 0 false positive(s); 3 of 4 failed detected | Violation; real sites: 120 of 120 correct. Review when the role and its context meet through an `<li>` of a `<ul>`/`<ol>` whose role is changed (`ul role="tablist"`, rts.rs): Chrome leaves that `<li>` out of the accessibility tree, axe does not |
| `aria-roledescription` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-roles` | 4.1.2 | ACT: 9 passed/inapplicable, 0 false positive(s); 2 of 2 failed detected | Violation; real sites: 1 of 1 correct |
| `aria-tab-name` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-toggle-field-name` | 4.1.2 | ACT: 13 passed/inapplicable, 0 false positive(s); 0 of 9 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `aria-tooltip-name` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `aria-valid-attr` | 4.1.2 | ACT: 6 passed/inapplicable, 0 false positive(s); 2 of 2 failed detected | Violation; real sites: 1 of 1 correct |
| `aria-valid-attr-value` | 4.1.2 | ACT: 14 passed/inapplicable, 0 false positive(s); 7 of 7 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `audio-caption` | 1.2.1 | No ACT test cases | Review only: WCAG 1.2.1 accepts a transcript for prerecorded audio; a missing caption track is not by itself a failure. |
| `autocomplete-valid` | 1.3.5 | ACT: 20 passed/inapplicable, 0 false positive(s); 10 of 10 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `avoid-inline-spacing` | 1.4.12 | ACT: 48 passed/inapplicable, 0 false positive(s); 14 of 14 failed detected | Violation; ACT checked, no real-site occurrence yet. Also a violation where axe passes: `line-height` below 1.5 set with `!important` in the `style` attribute, on text that wraps to two or more lines (ACT 78fd32); `inherit`, `unset` and `revert` are skipped, as axe does |
| `blink` | 2.2.2 | No ACT test cases | Review only: Current browsers do not make `<blink>` blink, so the element alone does not show a failure of 2.2.2. |
| `button-name` | 4.1.2 | ACT: 18 passed/inapplicable, 0 false positive(s); 6 of 7 failed detected | Violation; real sites: 1 of 1 correct |
| `bypass` | 2.4.1 | ACT: 42 passed/inapplicable, 0 false positive(s); 0 of 14 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `color-contrast-enhanced` | 1.4.6 (AAA) | ACT: 22 passed/inapplicable, 0 false positive(s); 8 of 13 failed detected, 1 more as review | Violation, only with `"aaa": true`. The same checks as `color-contrast`, at 7:1 (4.5:1 for large text); text on an image or gradient stays a review |
| `color-contrast` | 1.4.3 | ACT: 45 passed/inapplicable, 0 false positive(s); 8 of 24 failed detected, 7 more as review; real sites: 742 of 742 correct | Violation only when the element's screenshot shows axe's background (30% of pixels) and axe's text colour; otherwise review (axe read a dark background as light grey on angular.dev, and does not see CSS filters). Also review when the colour on screen at the check (colour, alpha and every opacity above it) is no longer the text colour axe measured: axe measured text that fades in half transparent (harvard.edu, aljazeera.net). Also review when the element's own text has no letter or digit: axe counts separators such as `|` between links as text (httpd.apache.org), and 1.4.3 exempts pure decoration. Text on an image or gradient that axe could not decide is a violation (W3C failure F83) only when, with the text made transparent, no pixel of two screenshots 0.5 s apart gives the needed contrast, with a 5% margin; anything that changes how the text is drawn (shadow, stroke, filter, blend, opacity), a layer over it, a video, a canvas, an unloaded image, one character or an icon font leaves it a review. Real sites: 18 of 18 correct on 6 sites, 2026-12-11 |
| `css-orientation-lock` | 1.3.4 | ACT: 9 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; ACT checked, no real-site occurrence yet. axe marks the rule experimental, so A11y Audit turns it on by name |
| `definition-list` | 1.3.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation; real sites: 4 of 4 correct |
| `dlitem` | 1.3.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `document-title` | 2.4.2 | ACT: 7 passed/inapplicable, 0 false positive(s); 6 of 6 failed detected | Violation; real sites: 1 of 1 correct |
| `duplicate-id-aria` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `form-field-multiple-labels` | 3.3.2 | No ACT test cases | Review only: Several labels for one field are not a failure of 3.3.2 by themselves; whether the announced label is right needs a person. |
| `frame-focusable-content` | 2.1.1 | ACT: 9 passed/inapplicable, 0 false positive(s); 1 of 1 failed detected | Violation; ACT checked, no real-site occurrence yet. Review while a modal dialog is open: a frame behind it is inert, and the page puts it back in the Tab order when the dialog closes (ACT akn7bn, inapplicable example 6) |
| `frame-title` | 4.1.2 | ACT: 7 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; real sites: 6 of 6 correct |
| `frame-title-unique` | 4.1.2 | ACT: 19 passed/inapplicable, 0 false positive(s); 0 of 4 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `html-has-lang` | 3.1.1 | ACT: 3 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; real sites: 5 of 5 correct |
| `html-lang-valid` | 3.1.1 | ACT: 3 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `html-xml-lang-mismatch` | 3.1.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `identical-links-same-purpose` | 2.4.9 (AAA) | ACT: 15 passed/inapplicable, 0 false positive(s); 0 of 6 failed detected, 6 as review | Review only, with `"aaa": true`: whether two links lead to the same purpose is a judgement |
| `image-alt` | 1.1.1 | ACT: 13 passed/inapplicable, 0 false positive(s); 4 of 5 failed detected | Violation; real sites: 52 of 52 correct |
| `input-button-name` | 4.1.2 | ACT: 12 passed/inapplicable, 0 false positive(s); 0 of 5 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `input-image-alt` | 1.1.1, 4.1.2 | ACT: 9 passed/inapplicable, 0 false positive(s); 3 of 3 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `label` | 4.1.2 | ACT: 13 passed/inapplicable, 0 false positive(s); 5 of 9 failed detected | Violation; real sites: 4 of 4 correct |
| `label-content-name-mismatch` | 2.5.3 | ACT: 20 passed/inapplicable, 0 false positive(s); 16 of 16 failed detected; real sites: 28 false positive(s) | Review only: Whether a badge, count or shortcut hint is part of the visible label is a judgement, and text split across elements is compared without the space between them. |
| `link-in-text-block` | 1.4.1 | No ACT test cases | Review only: A link may be told apart from text by cues other than color that the rule does not recognize. |
| `link-name` | 2.4.4, 4.1.2 | ACT: 17 passed/inapplicable, 0 false positive(s); 10 of 11 failed detected | Violation; real sites: 46 of 46 correct |
| `list` | 1.3.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation; real sites: 21 of 21 correct |
| `listitem` | 1.3.1 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation; real sites: 62 of 62 correct |
| `marquee` | 2.2.2 | No ACT test cases | Review only: 2.2.2 is met when the page offers a way to pause or stop the movement, which the rule cannot see. |
| `meta-refresh-no-exceptions` | 2.2.4, 3.2.5 (AAA) | ACT: 10 passed/inapplicable, 0 false positive(s); 2 of 3 failed detected | Violation, only with `"aaa": true`; checks markup only (a `<meta http-equiv="refresh">` with a delay) |
| `meta-refresh` | 2.2.1 | ACT: 21 passed/inapplicable, 0 false positive(s); 5 of 7 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `meta-viewport` | 1.4.4 | ACT: 9 passed/inapplicable, 0 false positive(s); 7 of 7 failed detected | Violation; real sites: 1 of 1 correct |
| `nested-interactive` | 4.1.2 | ACT: 7 passed/inapplicable, 0 false positive(s); 5 of 5 failed detected; real sites: 4 false positive(s) on `<summary>`, now review | Violation, except on `<summary>`: it has no ARIA role, so ACT 307n5z does not apply; those elements are review |
| `no-autoplay-audio` | 1.4.2 | ACT: 6 passed/inapplicable, 0 false positive(s); 0 of 2 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `object-alt` | 1.1.1 | ACT: 12 passed/inapplicable, 0 false positive(s); 6 of 6 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `p-as-heading` | 1.3.1 | No ACT test cases | Review only: Decides from styling that a paragraph looks like a heading; that is a judgement. |
| `role-img-alt` | 1.1.1 | ACT: 13 passed/inapplicable, 0 false positive(s); 1 of 5 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `scrollable-region-focusable` | 2.1.1, 2.1.3 | ACT: 13 passed/inapplicable, 0 false positive(s); 2 of 2 failed detected; real sites: 5 false positive(s) | Review only: Chrome (130+) and Firefox put a scroll container with no focusable content in the Tab order themselves, so the region is reachable there. |
| `select-name` | 4.1.2 | ACT: 13 passed/inapplicable, 0 false positive(s); 1 of 9 failed detected | Violation; real sites: 3 of 3 correct |
| `server-side-image-map` | 2.1.1 | No ACT test cases | Review only: 2.1.1 is met when the same links are available as text links elsewhere on the page, which the rule cannot see. |
| `summary-name` | 4.1.2 | No ACT test cases; the rule checks markup only (an element, attribute, name or id), with no judgement | Violation |
| `svg-img-alt` | 1.1.1 | ACT: 6 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; real sites: 2 of 2 correct |
| `table-fake-caption` | 1.3.1 | No ACT test cases | Review only: Decides from layout that a first row is meant as a caption; that is a judgement. |
| `target-size` | 2.5.8 | No ACT test cases | Review only: 2.5.8 has exceptions (an equivalent control elsewhere, essential size) that the rule cannot see. |
| `td-has-header` | 1.3.1 | No ACT test cases | Review only: Decides heuristically that a table holds data; a layout table has no headers by design. |
| `td-headers-attr` | 1.3.1 | ACT: 15 passed/inapplicable, 0 false positive(s); 4 of 4 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `th-has-data-cells` | 1.3.1 | ACT: 13 passed/inapplicable, 0 false positive(s); 0 of 3 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `valid-lang` | 3.1.2 | ACT: 10 passed/inapplicable, 0 false positive(s); 9 of 9 failed detected | Violation; ACT checked, no real-site occurrence yet |
| `video-caption` | 1.2.2 | ACT: 4 passed/inapplicable, 0 false positive(s); 0 of 2 failed detected | Violation; ACT checked, no real-site occurrence yet |

## Violations on passed ACT examples

`npm run test:act` fails on an own-check violation on a passed or inapplicable ACT example, unless
`scripts/act-baseline.json` lists it with its reason. Four entries are `keyboard-activation-enter`,
on examples of other ACT rules. They were checked by hand again on 2026-12-11, at 91ec1da:

| ACT rule | Example | What the page has | Why it is a real 2.1.1 failure |
|---|---|---|---|
| 5effbb (link name) | Passed Example 4 | `<span role="link" tabindex="0" onclick="…">` | The example passes on the link's name. Enter does nothing, because only `onclick` is set and a `span` gets no click from Enter |
| aizyf1 (link purpose) | Passed Example 3 | the same page as 5effbb Passed Example 4 | The same |
| b20e66 (identical link names) | Passed Example 8 | two `<span role="link" onclick="location=…">` | The example passes on the links' purpose. Neither link responds to Enter |
| fd3a94 (identical link names, same page) | Passed Example 7 | the same pattern | The same |

ACT rules test one requirement each. A page can pass one rule and fail another requirement.

## Real-site corpus

`npm run test:real` runs the audit with every check on 89 pages of 60 public sites: government
(gov.uk, usa.gov, irs.gov, weather.gov, cdc.gov, srbija.gov.rs, beograd.rs), encyclopedia, news
(BBC, RTS, CNN Lite), documentation, frameworks, open-source projects, universities, video (Vimeo,
TED), e-commerce, and old hand-written HTML (berkshirehathaway.com, Space Jam 1996, Hacker News,
craigslist). The second round of 30 pages was chosen to reach rules that had found nothing on the
first 37: old markup, tables, forms, carousels, embedded video and pages in Serbian Cyrillic. The
third round of 22 pages (2026-12-12) targets what the first two lacked: component libraries with
tooltips, accordions, carousels and menus (Bootstrap, MUI, Angular Material, the W3C APG examples,
Lightbox), right-to-left pages (Arabic and Hebrew Wikipedia, Al Jazeera), a forum, a magazine, a
news site and three more universities and institutions.

Each page was recorded once as a HAR file, like a visitor loading it; the audit replays only that
recording, so no form is ever sent to the real site and the result does not change when the site
does. Every violation was reviewed by hand against the replayed page: the DOM, Chrome's
accessibility tree, a screenshot, for contrast the colours measured on screen, and where the replay
could differ from the site (a missing background image, a page title set by a script), the live
page. The decision and reason for each are in `scripts/real-baseline.json`; the run fails on a
violation that is not reviewed as correct. `scripts/real-sample.ts` draws a random 10% of the
decisions (at least one per rule) with a screenshot of each element. A second person checked the
sample of each round (37 decisions, seed 20261129; 51 of the 404 new decisions, seed 20261130) and
confirmed every one.

Result (2026-12-05, after the fixes below): **737 violations, 737 correct, 0 false positives, 0
crashed audits.** Rerun on 2026-12-06 after #40 and #41 and the reload fix in `keyboard.ts` (release
gate for 0.9.0): the same 737 of 737, 0 false positives. The two added since 2026-11-30 are `focus-indicator-missing` on beograd.rs (Tab
stops 45 and 90), reviewed by hand. Rerun on 2026-12-09 for 0.10.0 (main `26e9416`): **736 violations, 736 correct, 0 false
positives.** Three reviewed violations did not appear in that run, each on content that changes between loads: an
ad iframe on rts.rs and on bbc.com/weather (`frame-title`), and a survey popup on nasa.gov (`focus-indicator-missing`).
Rerun on 2026-12-10 on branch `feat/open-states` (open-state scans, and the three fixes from the login
corpus): **677 violations, 677 correct, 0 false positives.** 55 `listitem` (python.org, RTS) and 4
`link-name` (RTS) became reviews: a `<li>` in a list whose role is changed is left out of Chrome's
accessibility tree, and Chrome gives those links a name axe does not compute. The open-state scan
added 42 on angular.dev's version menu, all of the same `<li>` kind, so they are reviews too.
Rerun on 2026-12-11 on branch `feat/promote-f73-f83`, where F73 and F83 became violations: **729 violations, 729
correct, 0 false positives.** The 52 new ones (34 `link-colour-only`, 18 `color-contrast` on images and
gradients) were each checked on a replay screenshot. One `list` on nasa.gov is new too: it is inside a
disclosure that the open-state scan reached in this run only, and the replay DOM shows an `<a>` as a
child of the `<ul>`. BBC's ad iframe (`frame-title`) did not load in this run.
Third round on 2026-12-12, branch `feat/targeted-corpus` (on the F73/F83 branch): 89 pages, **1100 violations,
1100 correct, 0 false positives.** The 22 new pages gave 377 violations. 373 were correct, each checked
against the replay DOM (colour, opacity, alt, name) and, where it could differ, a screenshot or the live
page. 4 were false positives, now fixed (see the table below): text on harvard.edu and aljazeera.net
that fades in, measured by axe half transparent. Two reviewed violations on nasa.gov did not appear in
this run (the survey popup and the disclosure menu), both on content that changes between loads; the
disclosure `list` came back in the final run. A second reviewer then rechecked the 52 F73/F83 decisions of
2026-12-11: 50 held, 2 were false positives, now fixed (see the table below): a python.org code slider that
moved between axe and the screenshot, and a srbija.gov.rs header photo missing in the replay.
Rerun on 2026-12-12 on branch `feat/act-consistency` (five rules changed for the W3C ACT corpus, and
`"aaa": true`): **1237 violations, 1237 correct, 0 false positives** for A/AA. The 139 new ones are
`focus-indicator-missing` on links where Chrome keeps an `outline-offset` under `outline: none`: the
focused and unfocused screenshots were compared one by one, and five of the sites were checked live
on the full screen. The first run of the change gave 24 more, on wordpress.org: false positives, now
fixed (see the table below). One `color-contrast` on srbija.gov.rs and one `aria-required-children` on
GitHub did not appear, on content that changes between loads. With AAA on, the run also gave **3672
`color-contrast-enhanced`** violations (1.4.6) on 46 sites, all correct: they were reviewed in 190 groups
of the same site and colour pair, each against a screenshot and the measured colours, and the doubtful
ones on the live page. They are not in the table, which counts A/AA.
Rerun on 2026-12-13 on branch `feat/final-scope` (shadow mode for seven more rules, which changes no
violation): **1228 violations, 1228 correct, 0 false positives** for A/AA, and 3668
`color-contrast-enhanced`, all correct. Three AAA ones are new, on links of the day on the Hebrew
Wikipedia main page (`#3366cc` on white, 5.36:1), and were reviewed by hand. Five `focus-indicator-missing`
on the srbija.gov.rs footer did not appear in the full run: the page took 48 s under the load of the
whole run. Run alone, it gave all of them again (57 of 57 correct). Two on nasa.gov (the survey popup and
the disclosure `list`) did not appear either, on content that changes between loads.

| Rule | Violations | Sites |
|---|---|---|
| `color-contrast` | 741 | Hacker News, Wikipedia, vuejs.org, beograd.rs, react.dev, python.org, srbija.gov.rs, w3schools, kernel.org, angular.dev, svelte.dev, RTS, Debian, weather.gov, Node.js, Lobsters, Lightbox, php.net, Bootstrap, Smashing Magazine, The Verge, MUI, Angular Material, Arabic Wikipedia |
| `aria-required-parent` | 120 | python.org, RTS |
| `image-alt` | 52 | weather.gov, Wikipedia, Hacker News, Hebrew and Arabic Wikipedia, Cambridge |
| `link-name` | 42 | srbija.gov.rs, Wikipedia, php.net, SQLite, beograd.rs, Hacker News, Hebrew and Arabic Wikipedia, The Verge |
| `link-colour-only` | 34 | Wikipedia, python.org, Node.js, arXiv, httpd.apache.org |
| `aria-hidden-focus` | 33 | RTS, Debian, Vimeo |
| `list` | 21 | python.org, react.dev, SQLite, Smashing Magazine, The Verge |
| `aria-required-children` | 11 | python.org, RTS, beograd.rs |
| `focus-indicator-missing` | 138 | beograd.rs, RTS, Lightbox, Debian, srbija.gov.rs, angular.dev, Harvard |
| `listitem` | 7 | RTS, irs.gov |
| `html-has-lang` | 5 | berkshirehathaway.com, craigslist, Space Jam, SQLite, weather.gov |
| `definition-list` | 4 | arXiv, berkshirehathaway.com, Wikipedia |
| `frame-title` | 4 | vuejs.org, beograd.rs, W3C APG |
| `label` | 4 | httpd.apache.org, Debian, Hacker News, RTS |
| `select-name` | 3 | craigslist, Debian, RTS |
| `svg-img-alt` | 2 | Hebrew Wikipedia |
| `aria-required-attr`, `aria-roles`, `aria-valid-attr`, `button-name`, `document-title`, `keyboard-activation-enter`, `meta-viewport` | 1 each | BBC, beograd.rs, Angular Material, w3.org, Vimeo, irs.gov, RTS |

Pages with no violation: gov.uk, usa.gov, europa.eu, Wikipedia main page, MDN, w3.org, BBC home,
wordpress.org, drupal.org, GitHub, nodejs.org, mozilla.org, firefox.com, apache.org, IKEA,
archive.org, cdc.gov, CNN Lite, MIT, OpenBSD, Stanford, TED, WHO, NASA, Al Jazeera, European Parliament,
Python docs, Project Gutenberg. Not recorded (the site
refused the recording or timed out): stackoverflow.com, npmjs.com, etsy.com, un.org, old.reddit.com,
lingscars.com, ox.ac.uk, ucl.ac.uk, gnu.org, visitnorway.com.

The first round reported 428 violations and the second 413 new ones. These false positives were
found and fixed; each fix has a test page that fails on the old code:

| Rule | Site | Cause | Fix |
|---|---|---|---|
| `menu-open-keyboard` | vuejs.org, IKEA | Enter opened a popup without a menu role; only menus were looked for | The key is judged by the same change the click is |
| `focus-indicator-missing` | react.dev | A search field's only focus sign is the caret, which screenshots hide | Never a violation on form fields |
| `keyboard-activation-enter` | IKEA | The comparison click landed on a product link inside the button | No comparison when the click would hit another control |
| `keyboard-activation-enter` | IKEA | Enter changed only the button's `aria-label` (Hide to Show price tags), which was not read | A changed `aria-label` counts as the control's effect |
| `tabs-arrow-keys` | IKEA | The tabs were past the focus walk's 100th stop, so counted as unreachable | Each tab's own tabIndex decides |
| `nested-interactive` | MDN | A link in `<summary>`; ACT rule 307n5z does not apply to it | Review on `<summary>` |
| `color-contrast` | angular.dev | axe read a near-black background as light grey | Violation only when the colours are seen on screen |
| `label-content-name-mismatch` | BBC, IKEA | Text split across elements compared without the space; badges and counts are a judgement | Review only (2.5.3 has no verified failure now) |
| `aria-allowed-attr`, `aria-prohibited-attr` | w3.org, GitHub | An ignored attribute on a link or a video player harms no user | Review only |
| `scrollable-region-focusable` | angular.dev, BBC | Chrome and Firefox put such scroll areas in the Tab order themselves | Review only |
| `color-contrast` | httpd.apache.org | axe counts `|` separators between links as text when there are two or more | Review when the element's own text has no letter or digit |
| `aria-required-parent`, `aria-required-children` | RTS | `<ul role="tablist"><li><a role="tab">`: Chrome leaves the `<li>` out of the accessibility tree, so the tabs are in the tablist | Review for that pattern; a list role with no required item at all (python.org) stays a violation |
| `interactive-not-focusable` | w3schools | An unfocusable search button whose search Enter in the field runs | Review only (2.1.1 is met when the function works another way) |
| `color-contrast`, `focus-indicator-missing` | Gitea (login corpus, 2026-12-09) | Filter dropdowns Fomantic UI disables with a class (`ui dropdown disabled`, greyed, still in the Tab order); axe knows only the `disabled` attribute and `aria-disabled` | Review when the element or a parent has class `disabled` or `aria-disabled="true"` (inactive control, 1.4.3 exception) |
| `label` (and every axe rule about a missing name) | Grafana (login corpus, 2026-12-09) | A radio button's `<label>` holds only an aria-hidden icon and has a `title`; Chrome names the radio "View by folders" from it, axe computes no name | Review when Chrome's accessibility tree gives the element a name |
| `aria-required-parent`, `listitem` | angular.dev (version menu, found by the open-state scan, 2026-12-09) | `<ul role="menu"><li><a role="menuitem">`: Chrome leaves the `<li>` out of the tree, so the menuitem is in the menu. The RTS fix did not apply because axe writes "parents role not present" when a role has several allowed parents | The fix reads both forms; a `listitem` whose `ul`/`ol` has another role is a review too |
| `color-contrast` | harvard.edu, aljazeera.net (targeted corpus, 2026-12-12) | Text that fades in on load or when scrolled to: axe measured it half transparent (opacity 0.01 to 0.68), the reader sees it opaque, at good contrast | Violation only when the colour on screen at the check (colour, alpha and every opacity above it) is still axe's text colour |
| `color-contrast` (F83, text on an image) | python.org, srbija.gov.rs (second review of the F83 promotion, 2026-12-12) | The code slider moved between axe and the screenshot, so another slide's text was measured; the header photo is random and was missing in the replay (the live site gives 20:1) | The element's text must still match axe's before and after the screenshot; a background picture that fails to load makes it a review |
| `focus-indicator-missing` | wordpress.org (hand review of the outline-offset change, 2026-12-12) | The plugin card's border turns blue with `:focus-within`, 20 px outside the area measured around the link; 24 links would have been violations | Review when a parent's outline, shadow, border or background changes on focus; `/focus-parent-within` test page |

Fixed in the corpus tooling: replayed responses lost their content encoding, unanswered requests
hung the page load, and a cross-origin redirect is listed by its final URL.

## Rules that are never a violation

All other checks (accessibility tree, widget ARIA checks, live regions, cognitive checks, page
patterns, cross-page consistency, reflow, screen-reader evidence) report only `review` or `info`.

Their titles state what was observed, not a guess; a test fails on words such as "may" or
"possibly" in a finding title. Review rules that decided on too little evidence were narrowed:

| Rule | Change |
|---|---|
| `interactive-not-focusable` | Always a review (was a violation for 2.1.1): the same function may work with the keyboard another way, as Enter in the search field does for the unfocusable search button on w3schools.com. |
| `clickable-not-keyboard` | Reported only when the element has click, mouse or pointer listeners; a pointer cursor alone no longer counts. |
| `tooltip-on-focus` | Waits up to 1 second for the tooltip before reporting that focus did not show it. |
| `focus-skipped` | Not reported for an unchecked native radio button whose group Tab reached. |
| `custom-date-picker` | States the fact (a grid with N day-number cells) instead of calling it a date picker. |

