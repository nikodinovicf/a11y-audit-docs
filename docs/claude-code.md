# A11y Audit in Claude Code

The npm package `@nikodinovicf/a11y-audit` includes the `a11y-audit` command. `a11y-audit mcp`
is an MCP server: Claude Code (or another MCP client) can run audits, read the findings and their
evidence, recheck a finding after a fix, and export reports. It is the same audit engine as the
VS Code extension, with the same results, and it writes to the same `.a11y/` folder.

Everything runs on your computer: Chrome on your computer opens the pages, and results stay in
the project folder. What Claude sees of a page (findings, HTML, evidence) goes to Claude like
any other file Claude Code reads.

## Requirements

- Node.js 20 or later and Google Chrome.
- Claude Code.

## Install the plugin

The plugin adds the server, plus skills that tell Claude how to audit, fix and report:

```sh
claude plugin marketplace add nikodinovicf/a11y-audit-docs
claude plugin install a11y-audit@a11y-audit
```

Then ask "audit https://example.com/", or use the skills:

- `/a11y-audit:a11y-audit [url]`: audits, then explains the violations and what to check.
- `/a11y-audit:a11y-fix [rule, page or key]`: finds each failing element in your code, proposes
  the smallest fix, and rechecks it. Claude Code asks you before every edit; the skill never
  turns that question off.
- `/a11y-audit:a11y-report [report | remediation | diff]`: writes the report to `.a11y/reports`.
- `/a11y-audit:a11y-review [criterion or rule]`: goes through the open decisions with you and
  records each one you make, then exports the VPAT. See "Deciding findings" below.

The skills let Claude read findings without asking each time. Audits, rechecks, reports and edits
still ask.

## The Command Palette as slash commands

Every command of the VS Code Command Palette has a slash command with the same name. Type
`/a11y-audit:` to see the list. Only you start these commands; Claude does not run them on its
own.

| VS Code | Claude Code |
|---|---|
| Login (SSO) | `/a11y-audit:login` |
| Run Audit | `/a11y-audit:run-audit` |
| Check Config | `/a11y-audit:check-config` |
| Audit a URL | `/a11y-audit:audit-url <url>` |
| Try the W3C Demo | `/a11y-audit:try-demo` |
| Discover Pages | `/a11y-audit:discover-pages [start url]` |
| Discover States | `/a11y-audit:discover-states [page]` |
| Clear Session | `/a11y-audit:clear-session` |
| Export Report | `/a11y-audit:export-report` |
| Export Shareable Report | `/a11y-audit:export-shareable-report` |
| Open Checklist | `/a11y-audit:open-checklist` |
| Export VPAT | `/a11y-audit:export-vpat` |
| Export Remediation Plan | `/a11y-audit:export-remediation-plan` |
| Import E2E Results | `/a11y-audit:import-e2e` |
| Compare Runs | `/a11y-audit:compare-runs` |
| Export Remediation Tracker | `/a11y-audit:export-remediation-tracker` |
| Open Focus Review | `/a11y-audit:open-focus-review` |
| Generate AI Insights (advisory) | `/a11y-audit:generate-ai-insights` |
| Set AI API Key | `/a11y-audit:set-ai-api-key` |
| Clear AI API Keys | `/a11y-audit:clear-ai-api-key` |
| Copy Diagnostics | `/a11y-audit:copy-diagnostics` |

What is different from VS Code:

- **Discover Pages** reads the sitemap first. When no sitemap lists pages, Claude asks you before
  it crawls, as VS Code does. The pages and states you pick are added by `update_config`, which
  adds only what discovery found and checks the file as Run Audit does.
- **AI Insights** are written by Claude in the conversation, so no API key is needed and nothing
  goes to another AI provider. Claude answers the same requests a paid provider gets, and each
  answer is checked by the same schema and policy as in VS Code. The insights are saved to
  `.a11y/ai`, appear in the report and feed the remediation tracker. They stay advice: they never
  change a finding. Set and Clear AI API Key only explain that no key is needed.
- **Open Checklist** writes a read-only HTML copy. Ratings, evidence, sign-offs and decisions
  change only through `/a11y-audit:a11y-review` (see below).
- **Copy Diagnostics** shows the text; you copy it.
- **There is no results tree.** Claude lists the findings (`get_findings`) and shows selectors as
  text.
- **The login session** lasts only while the server runs (see "Logging in").
- **Settings** such as `a11y.discover.maxPages` and `a11y.ai.*` are arguments of the tools, with
  the same defaults.

## Or add only the server

In the project folder (the one with `a11y.config.json`, or any folder for a quick audit):

```sh
claude mcp add a11y-audit -- npx -y @nikodinovicf/a11y-audit mcp
```

The server works in the project folder of the Claude Code session (`CLAUDE_PROJECT_DIR`), or
the folder it starts in. To use another folder, set `A11Y_ROOT`: `claude mcp add a11y-audit -e A11Y_ROOT=/path/to/project -- npx -y @nikodinovicf/a11y-audit mcp`.

A full audit of many pages takes minutes. The server reports its progress, page by page. If
Claude Code still stops waiting for the tool, set a longer tool timeout in milliseconds, for
example `MCP_TOOL_TIMEOUT=1800000 claude` (30 minutes).

## What Claude can do

| Tool | What it does | Changes |
|---|---|---|
| `audit` | Audits the pages of `a11y.config.json`, or one URL | Saves a run in `.a11y/results` |
| `check_config` | Opens the site: loads every page and runs its state steps once, and says which fail | Nothing |
| `discover_states` | Opens the site: on one page, clicks the controls that may open a dialog, menu or listbox, with data-changing requests blocked and `noActivate` and risky controls never clicked; returns ready `states` entries | Nothing; Claude adds the ones you pick to `a11y.config.json` |
| `list_runs` | The saved runs, newest first, with their counts | Nothing |
| `get_findings` | The findings of a run, one per element, with a key for each | Nothing |
| `get_evidence` | One finding: HTML, measured facts, how to check it, the fix, the screenshot | Nothing |
| `review_queue` | What a person still has to decide for the conformance report | Nothing |
| `coverage` | Which WCAG criteria had an automated check, and which need a person | Nothing |
| `recheck` | Audits again only the pages of the given findings: gone, present or unknown | Saves to `.a11y/rechecks` |
| `export_report` | The HTML report, the shareable report (screenshots inside, only after you agree), the remediation plan, the remediation tracker, or a comparison of two runs | Writes to `.a11y/reports` |
| `login_start`, `login_finish` | Opens Chrome so you can log in, then keeps the session in memory | Memory only |
| `clear_session` | Forgets the login sessions | Memory only |
| `record_finding_decision` | Your decision on findings: a failure, or not a failure with your reason | Writes `a11y-evaluation.json` |
| `set_criterion`, `add_evidence`, `sign_off` | Your rating of a checklist row, your manual test evidence, your sign-off | Writes `a11y-evaluation.json` |
| `export_vpat` | The VPAT as HTML and JSON, as a new report version (a draft only when you say so) | Writes `.a11y/reports` and `a11y-evaluation.json` |
| `discover_pages` | Opens the site: the pages its sitemap lists, or, only after you agree, the pages a crawl of its links finds | Nothing |
| `update_config` | Adds the pages or states you picked from the last discovery | Writes `a11y.config.json` |
| `import_e2e` | Joins the results of Playwright tests with `checkA11y` into audit runs | Writes `.a11y/results` |
| `open_focus_review` | The focus review the last audit wrote (one screenshot per Tab stop) | Nothing |
| `open_checklist` | The checklist as a read-only HTML page, with its progress | Writes `.a11y/reports` |
| `ai_insights_start`, `ai_insights_answer` | AI Insights written by Claude, checked like a provider's answers | Writes `.a11y/ai` at the end |
| `diagnostics` | Versions and the last error, with addresses and paths removed | Nothing |

Ask in plain words, for example: "Audit https://example.com/ and explain the violations", or
"Recheck the missing alt text on /checkout".

## What a finding means

The rules are the same as in the extension:

- A **violation** is a verified failure: certain from the evidence.
- A **review** is not a failure. It needs a person's decision. Claude can explain it and suggest
  what to check, but its opinion never turns a review into a failure.
- An **info** finding is a note.

`recheck` says "gone" when the check no longer reports the finding. For a review, that is not
proof of a fix. `recheck` audits the URL: a code change must be served first, for example by
your local dev server, or the page still shows the old code.

## Deciding findings and the VPAT

The conformance report needs a person's decisions: is each automated failure real, is each
review a failure, how does each criterion rate after manual testing, and who signs it off. In
Claude Code, `/a11y-audit:a11y-review` walks you through them:

1. It lists what is open (`review_queue`).
2. For each finding it shows the evidence and a suggestion. The `a11y-assessor` agent can prepare
   the suggestion; it can only read, never record.
3. You decide. Only then Claude records your decision, in your name, in `a11y-evaluation.json`:
   the same file, with the same rules, as the checklist in VS Code. A rejected finding needs your
   reason. A sign-off needs a rating first, and a new rating removes the old sign-off.
4. At the end it exports the VPAT. While something is missing, it lists what, and writes a draft
   only when you say so.

**Keep Claude's own file tools out of `.a11y/`.** The saved results there hold the page text
without the untrusted-content marks and without secret masking. The skills tell Claude to use the
A11y Audit tools instead; to enforce it, add `"deny": ["Read(./.a11y/**)"]` under `permissions` in
the project's `.claude/settings.json`.

**Never allow the writing tools without asking.** Claude Code asks you before each call to
`record_finding_decision`, `set_criterion`, `add_evidence`, `sign_off` and `export_vpat`. That
question is where you confirm a decision. Do not add these tools to `permissions.allow` or answer
"don't ask again" for them: Claude could then record a decision you did not make. The same holds
for `update_config`: its question is where you confirm the pages and states added to your config.

The audit results never change: a decision is stored next to them, and the report and the VPAT
combine the two.

## Logging in

1. Ask Claude to log in. It calls `login_start`, and a Chrome window opens at your app.
2. Log in there (SSO, MFA, whatever the app needs), and tell Claude when the app has loaded.
3. Claude calls `login_finish`. The session is kept in the server's memory for audits of that
   site. It is never written to a file and never shown to Claude.

The session is gone when Claude Code or the server stops; log in again then. Ask Claude to call
`clear_session` when you are done.

## Passwords and tokens in `a11y.config.json`

A state's steps can type `${A11Y_*}` environment values (see the README). The server types them
only into a site you named yourself, in the `A11Y_SECRET_ORIGINS` environment variable:

```sh
claude mcp add a11y-audit -e A11Y_SECRET_ORIGINS=https://staging.example.com -e A11Y_PASSWORD=... -- npx -y @nikodinovicf/a11y-audit mcp
```

Several origins are separated by commas. A request from Claude cannot add one: a page could ask
Claude to. Without the variable, an audit with such a config is refused.

## What the server protects

- Text from the audited page reaches Claude marked as page content, inside
  `<untrusted_page_content>` tags, with the instruction to treat it as data. A page that writes
  "ignore your instructions" is reported, not obeyed.
- Secrets are removed from everything the server returns: `A11Y_*` values, tokens, cookies,
  passwords in URLs. Reports never hold an `A11Y_*` value, even one the page printed itself.
- Tool arguments never name a file: a run is a result file name, checked against `.a11y/results`.
- The audit never submits forms or changes data on the site, as in the extension
  ([Trust and security](https://nikodinovicf.github.io/a11y-audit-docs/trust.html)).

## Without Claude

`a11y-audit audit https://example.com/` audits one page and prints the counts. Without a URL it
audits the pages of `a11y.config.json`. The result is saved in `.a11y/results`, and the VS Code
extension can show it.
