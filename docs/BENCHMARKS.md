# Benchmarks

How A11y Audit is measured, on which pages, with which commands, and the latest results. Two
questions are measured separately:

- **Precision:** is every reported violation real? The target is 100 %: no false positive
  ([ACCURACY.md](ACCURACY.md) is the contract).
- **Recall:** of the known barriers on a page, how many does the audit point a person to? No
  automated tool finds most of them; the rest is the manual checklist's job.

A violation and a review count differently: a violation is a verified failure, a review is an exact
observation a person must judge. Recall is given both ways.

## Summary

| Benchmark | Measures | Pages | Command | Latest result | Measured on |
|---|---|---|---|---|---|
| W3C ACT Rules test cases | precision | 1211 test cases | `npm run test:act` (CI) | 0 axe false positives, 0 own-check violations outside `scripts/act-baseline.json`, 0 crashed audits | 2026-12-06, tag `v0.9.0` (release run) |
| W3C BAD, "after" pages | precision | 4 | `npm run test:bad` | 0 verified failures | 2026-12-06, release gate for 0.9.0 (PR #44) |
| Real-site corpus | precision | 67 pages, 44 sites | `npm run test:real` | 736 violations, 736 correct, 0 false positives | 2026-12-09, release gate for 0.10.0 (main `26e9416`) |
| W3C BAD, "before" pages | recall | 4 pages, 30 A/AA barriers | `npm run test:bad` + matching by hand | 6 violations + 3 reviews of 30; 6 + 10 with `judgementPrompts` | 2026-12-05, `main` at `d656bba` |
| GOV.UK (GDS) tool audit | recall, against 13 other tools | 142 pages, one barrier each | `npm run test:gds` + matching by hand | 27 violations + 69 reviews = 96 of 142 (68 %), 0 wrong violations; 107 (75 %) with `judgementPrompts`. WCAG 2.2 A/AA barriers only: 80 of 96 (83 %) | 2026-12-09, branch `feat/gds-phase4` at `0503f5c` |

## Precision

### W3C ACT Rules test cases

The W3C ACT Rules Community Group publishes test pages for each rule, marked passed, failed or
inapplicable. `scripts/act-corpus.ts` audits every page and fails on any axe violation on a passed
or inapplicable page, and on any own-check violation not listed (with its reason) in
`scripts/act-baseline.json`. Runs in CI on every pull request.

`npm run act:earl` turns the last run into `.act-corpus/earl.json`: the W3C ACT implementation report
(EARL, JSON-LD) for our own rules, one assertion per test case. A violation is `failed`, a review
`cantTell`, nothing reported `passed`. Rules from axe-core are left out: they are axe's, and axe is
already listed by W3C. The script exits 1 if an own rule reports a violation on a passed or
inapplicable example.

Measured 2026-12-09 (ACT corpus 4ce3d61, branch `feat/act-earl`): 511 test cases, 27 own rules,
613 assertions: 3 `failed`, 319 `cantTell`, 291 `passed`. No own rule reports a violation on a
passed or inapplicable example. 53 failed examples are missed, 38 of them by
`media-alternative-check`; W3C counts a rule with missed failed examples as partially consistent.

### W3C BAD "after" pages

The accessible version of W3C's Before and After Demonstration. A verified failure there is a false
positive. The pages are pinned by SHA-256 in `scripts/bad-manifest.json`. Fetches from www.w3.org,
so it runs before each release, not in CI.

### Real-site corpus

67 recorded pages of public sites, replayed from HAR files. Every violation is reviewed by hand and
its decision kept in `scripts/real-baseline.json`; a second person checked a random sample of each
round. Method, sites and per-rule counts: [ACCURACY.md, Real-site corpus](ACCURACY.md#real-site-corpus).

The 2026-12-05 run found one new violation that was wrong: `keyboard-activation-enter` on IKEA's
image buttons. Enter worked; it changed only the button's `aria-label` ("Hide price tags" to "Show
price tags"), which the keyboard test did not read. A changed `aria-label` now counts as the
control's effect (PR #40), and a live re-audit of the page reports nothing. The release gate for 0.9.0 on 2026-12-06 found all
737 recorded violations again, each correct, and no new one (PR #44).

## Recall

### W3C BAD "before" pages

The inaccessible version of the BAD demo, with W3C's own annotations: 35 notes, 30 of them A or AA.
Every note was matched by hand to the element in the audit result. Table per note:
[benchmarks/bad-before.md](benchmarks/bad-before.md).

| | Default | `judgementPrompts` on |
|---|---|---|
| Violation | 6 (20 %) | 6 (20 %) |
| Review | 3 (10 %) | 10 (33 %) |
| Missed | 21 (70 %) | 14 (47 %) |
| False positives | 0 | 0 |

What the table led to (PR #40): focus removed by a script (W3C failure F55) is now a violation
(`focus-removed`, reported on all four pages), and structure shown only by presentation gets three
review rules (`heading-not-marked`, `table-no-headers`, `list-not-marked`). On the PR #40 code they
report on the BAD pages: headings on home, news, tickets and survey, the 9 by 5 table on tickets,
and the bullet-image list on home. The note-by-note table above is from `main` before PR #40 and
has not been redone yet.

### GOV.UK (GDS) accessibility tool audit

In 2017 the UK Government Digital Service built 142 test pages, each with one barrier, ran 13
automated tools on them and published what each found
([alphagov/accessibility-tool-audit](https://github.com/alphagov/accessibility-tool-audit)).
`npm run test:gds` audits the same pages (and the 7 example pages some tests link to) at a pinned
commit and lists A11y Audit's findings next to the published results. Each finding is then matched
by hand: it counts only if it is on the barrier's element and about the barrier. Table per page:
[benchmarks/gds-2017.md](benchmarks/gds-2017.md).

Scoring as GDS did: "found" is an error or warning; the second column adds "manual" (the tool says
a person should check). For A11y Audit, a violation is an error and a review a warning.

| Tool | Found | Found or flagged for manual check |
|---|---|---|
| **A11y Audit** (2026-12-09) | **68 %** (19 % as violations) | **68 %**; **75 %** with `judgementPrompts` |
| SortSite | 40 % | 40 % |
| Tenon | 34 % | 34 % |
| AChecker | 31 % | 35 % |
| WAVE | 30 % | 39 % |
| axe (2017) | 29 % | 30 % |
| Siteimprove | 29 % | 36 % |
| FAE | 28 % | 50 % |
| ASLint | 28 % | 35 % |
| Asqatasun | 25 % | 47 % |
| HTML_CodeSniffer | 20 % | 34 % |
| Google Accessibility Developer Tools | 17 % | 17 % |
| EIII | 17 % | 17 % |
| Nu HTML Checker | 13 % | 16 % |

Limits of this comparison:

- The other tools' results are from 2017 and were scored by GDS; A11y Audit's are scored by us.
- Earlier runs: 49 (35 %) on 2026-12-05 before the link, structure and keyboard-trap review rules;
  63 (44 %) later that day; 76 (54 %) with `judgementPrompts` on 2026-12-07. GOV.UK Phase 0
  added 11 on 2026-12-08, all as reviews; Phases 1 to 3
  took it to 91 (64 %), Phase 4 to 96 (68 %) on 2026-12-09.
- Some GDS barriers are not WCAG failures (`<font>`, `<center>`, italics, all caps). A11y Audit
  does not report them and they count as missed. Of the 96 barriers that fail a WCAG 2.2 A or AA
  criterion, A11y Audit finds 80 (83 %), 90 (94 %) with `judgementPrompts`; the WCAG column of
  [benchmarks/gds-2017.md](benchmarks/gds-2017.md) shows the criterion per barrier.
- Violations alone are lower than axe's 2017 score on purpose: axe best-practice rules,
  duplicate `id` (4.1.1, obsolete in WCAG 2.2) and anything not verified are reviews or not reported.

## When to run what

| When | Run |
|---|---|
| Every pull request | `npm test`, `npm run test:act` (CI) |
| A rule changes or a new rule may report a violation | `npm run test:real`, then review every new violation in `scripts/real-baseline.json` |
| Before a release | `npm run test:bad`, `npm run test:real` (release plan, Phase E) |
| After a recall change | `npm run test:gds` and the BAD matching, then update this file |
