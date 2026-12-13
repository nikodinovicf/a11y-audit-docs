# A11y Audit plugin for Claude Code

WCAG 2.2 A/AA audits in Claude Code. The audit runs in Google Chrome on your computer; results
stay in your project's `.a11y/` folder.

```sh
claude plugin marketplace add nikodinovicf/a11y-audit-docs
claude plugin install a11y-audit@a11y-audit
```

Then ask "audit https://example.com/", or use `/a11y-audit:a11y-audit`, `/a11y-audit:a11y-fix`,
`/a11y-audit:a11y-report` and `/a11y-audit:a11y-review`. Guide: [docs/claude-code.md](https://github.com/nikodinovicf/a11y-audit-docs/blob/main/docs/claude-code.md).

Never allow the tools that write `a11y-evaluation.json` (`record_finding_decision`,
`set_criterion`, `add_evidence`, `sign_off`, `export_vpat`) without asking: Claude Code's question
before each call is where you confirm your decision.

License: [Business Source License 1.1](https://github.com/nikodinovicf/a11y-audit-docs/blob/main/LICENSE).
