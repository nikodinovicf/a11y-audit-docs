# Troubleshooting

When a command fails, A11y Audit says what happened and offers the next step: **Try Again**, **Log In**, **Open Config** or **Troubleshooting**, which opens the matching section below. When some pages of an audit were not audited, the "audit done" message has a **Why?** button: it lists each of those pages with its cause and fix in the **A11y Audit** output channel. Hover a page marked with a warning in **A11y Results** to see the same.

To report a problem, run **A11y: Copy Diagnostics** and paste the text into an [issue](https://github.com/nikodinovicf/a11y-audit-docs/issues). It holds the extension, VS Code and OS versions and the last error, with addresses, host names and paths replaced by `<url>`, `<host>` and `<path>`. Read it before you paste it. Never paste client URLs, page content, screenshots or saved sessions.

## Contents

- [Google Chrome was not found](#chrome)
- [No folder is open](#no-folder)
- [This folder has no a11y.config.json](#no-config)
- [a11y.config.json has an error](#config)
- [A page opened the sign-in page instead (SSO)](#sso)
- [A page did not finish loading](#timeout)
- [A page never showed its readySelector](#selector)
- [A step failed](#step)
- [A page could not be reached](#network)
- [A page answered with an HTTP error](#http)
- [Discover Pages found only the start page](#discover)

<a id="chrome"></a>
## Google Chrome was not found

A11y Audit runs in your installed Google Chrome. It does not download a browser of its own.

1. Install Chrome from [google.com/chrome](https://www.google.com/chrome/), in its default location.
2. Run the command again.

Chromium, Edge and Chrome Beta or Canary are not used.

<a id="no-folder"></a>
## No folder is open

Results, reports and the checklist are saved in the open folder (`.a11y/` and `a11y-evaluation.json`). Open any folder with **File → Open Folder…**. An empty folder is fine. **A11y: Try the W3C Demo** asks for one itself.

<a id="no-config"></a>
## This folder has no a11y.config.json

**Run Audit** and **Login (SSO)** read the page list from `a11y.config.json` in the folder's root. To start one, run **A11y: Audit a URL** and choose **Save as a11y.config.json** when the audit finishes. **A11y: Discover Pages** then adds pages from the sitemap. See Configuration in the README.

<a id="config"></a>
## a11y.config.json has an error

The message names the field and the expected value, for example `"pages" is required and must be a non-empty array`. **Open Config** opens the file. VS Code also underlines wrong fields while you type, because the extension provides a schema for the file. Unknown fields are refused, so a misspelt option is never ignored silently.

<a id="sso"></a>
## A page opened the sign-in page instead (SSO)

The page redirected to an identity provider, so it was not audited. Either no session was saved for the app, or it expired.

1. Run **A11y: Login (SSO)**, log in in the Chrome window (MFA included), then click **Done** in VS Code.
2. Run the audit again.

If the session expires during a run, the pages already audited are saved. If the app's sign-in page is on a host A11y Audit does not know (a custom Okta domain, AD FS), add it to `idpHosts`. The [SSO setup guide](sso-setup.md) covers each provider.

<a id="timeout"></a>
## A page did not finish loading

Chrome waited for the page's load event and it did not come in time: 45 seconds without an `"audit"` block, or `audit.pageTimeoutMs` (60 seconds by default) with one.

- Open the page in Chrome. A page that never stops loading (a stuck script, a blocked request) times out here too.
- For a slow page, set `"pageTimeoutMs"` in `a11y.config.json`, for example `"pageTimeoutMs": 120000`. It works with or without an `"audit"` block; `audit.pageTimeoutMs` wins when both are set.
- Internal pages may need your VPN.

<a id="selector"></a>
## A page never showed its readySelector

The page's `readySelector` did not become visible within `audit.stepTimeoutMs` (10 seconds without an `"audit"` block). Check the selector in Chrome's DevTools (`document.querySelector(...)`) on the same page. If the content appears late, raise `"stepTimeoutMs"`.

<a id="step"></a>
## A step failed

A step of an interaction state (`states`) could not run: usually the selector matches nothing, or the element appears only after an earlier step or later than the step timeout. The message names the step number, the step and the cause.

- Check the selector on the page in Chrome, after running the earlier steps by hand.
- Add a `waitFor` step before it for content that appears late.
- Steps run only on the `baseUrl` origin. A step after a redirect to another site fails on purpose.

<a id="network"></a>
## A page could not be reached

Chrome could not load the address. The code in the message says why:

| Code | Meaning | What to do |
|---|---|---|
| `ERR_NAME_NOT_RESOLVED` | The host name was not found. | Check the address. Internal sites may need your VPN. |
| `ERR_CONNECTION_REFUSED` | Nothing answered at that address. | Check that the site is running and the port is right. |
| `ERR_CERT_…` | Chrome did not accept the certificate. | Open the page in Chrome to see why. A company proxy that inspects HTTPS can cause this. |
| `ERR_PROXY_…`, `ERR_TUNNEL_…` | The proxy failed. | Check the proxy settings Chrome uses. |

<a id="http"></a>
## A page answered with an HTTP error

A page that answers with HTTP 400 or higher is not audited, so error pages never end up in the results.

| Status | Usual cause | What to do |
|---|---|---|
| 401, 403 | The page needs a login, or the site blocks automated browsers. | Log in with **A11y: Login (SSO)**. If it still fails, audit a staging site or ask for your computer to be allowed. |
| 404 | The path is wrong. | Check `pages`. Paths without a leading `/` are relative to `baseUrl`. |
| 429 | Too many requests. | Wait a few minutes and audit fewer pages at once. |
| 5xx | Server error. | Check the site in Chrome, then try again. |

<a id="bot-check"></a>
## A page showed a bot check

Bot protection (Cloudflare, DataDome, PerimeterX/HUMAN, Imperva Incapsula, AWS WAF) showed its challenge page ("Just a moment…", "Verify you are human") instead of the site. A11y Audit recognises these vendors' challenge pages and marks the page **not audited**, so the challenge's markup is never reported as your site's problems.

- Ask the site's team to allow the audit: an IP allowlist for your computer, or a test environment without bot protection.
- Some checks trust a signed-in session: log in with **A11y: Login (SSO)** and run the audit again.

Other bot checks are not recognised. When the findings look unrelated to the page, open the page in Chrome; with an `"audit"` block, the report also shows a screenshot of each page as audited.

<a id="discover"></a>
## Discover Pages found only the start page

The message is "the crawl found no links to other pages on the start page". The crawl opens links only; it never clicks.

- Open **View → Output** and choose **A11y Audit**. Each page read has a line like `/: 14 links, landed on /#/dashboard`.
  - `0 links, landed on` the app's own sign-in page: the saved session is not valid. Run **A11y: Login (SSO)**, then Discover Pages again.
  - `went to another site`: the app sent the crawl to a sign-in host A11y Audit does not know. Add that host to `idpHosts`, log in, and run Discover Pages again.
- The app's menu opens only after a click, or its items are buttons without links: add the paths to `pages` in `a11y.config.json` by hand. Copy them from the address bar, for example `"/#/leave"`.
