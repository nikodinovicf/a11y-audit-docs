# Rules

<!-- Generated from src/core/rules.ts by `npm run docs:rules`. Do not edit by hand. -->

The checks A11y Audit runs beyond axe-core, one row per rule id. A rule reports a violation only
when "Can fail" says yes: those rules, and the evidence for each, are in [ACCURACY.md](ACCURACY.md).
Every other result is a review or a note: a person confirms it with the steps the finding gives.
The axe-core rules are listed at https://dequeuniversity.com/rules/axe/.

| Rule | Area | WCAG | Can fail | Reports |
|---|---|---|---|---|
| `decorative-exposed` | a11y-tree | 1.1.1 | no | Element marked as decorative is exposed to assistive technology |
| `image-hidden-decorative` | a11y-tree | 1.1.1 | no | Image hidden from assistive technology: check that it is purely decorative |
| `label-in-name` | a11y-tree | 2.5.3 | no | Visible label is not part of the accessible name |
| `tree-ambiguous-links` | a11y-tree | 2.4.4 | no | Links with the same text go to different places |
| `tree-control-no-name` | a11y-tree | 4.1.2 | no | Control has no accessible name |
| `tree-empty-heading` | a11y-tree | 1.3.1, 2.4.6 | no | Heading has no text |
| `tree-field-no-name` | a11y-tree | 1.3.1, 3.3.2, 4.1.2 | no | Form field has no accessible name |
| `tree-focusable-no-role` | a11y-tree | 4.1.2 | no | Focusable element has no role |
| `tree-heading-skip` | a11y-tree | 1.3.1 | no | Heading levels skip |
| `tree-image-generic-alt` | a11y-tree | 1.1.1 | no | Image text alternative is a file name or a generic word |
| `tree-missing-state` | a11y-tree | 4.1.2 | no | Widget does not expose its state |
| `tree-multiple-main` | a11y-tree | 1.3.1 | no | Page has more than one main landmark |
| `tree-nav-names` | a11y-tree | 1.3.1 | no | Navigation landmarks are not distinguished by name |
| `tree-no-h1` | a11y-tree | 1.3.1, 2.4.6 | no | Page has no level-1 heading |
| `tree-no-main` | a11y-tree | 1.3.1, 2.4.1 | no | Page has no main landmark |
| `error-prevention-check` | cognitive | 3.3.4 | no | Submit control is named like a final action (pay, order, sign, delete): check error prevention |
| `long-timer` | cognitive | 2.2.1 | no | Page sets a long timer |
| `meta-refresh-timer` | cognitive | 2.2.1 | no | Page refreshes or redirects itself on a timer |
| `session-expired-during-audit` | cognitive | 2.2.1 | no | Session ended during the audit |
| `timeout-warning-extendable` | cognitive | 2.2.1 | no | Text about a session timeout, with a button to continue |
| `timeout-warning-no-extend` | cognitive | 2.2.1 | no | Session timeout warning has no visible way to continue |
| `accordion-expanded-not-updated` | component | 4.1.2 | no | aria-expanded does not change when the panel opens or closes |
| `accordion-keyboard` | component | 2.1.1 | yes | Accordion header works with a click but not with Enter |
| `combobox-arrow-keys` | component | 2.1.1 | no | Arrow Down does not open or move through the combobox |
| `combobox-escape` | component | 2.1.1 | no | Escape does not close the combobox popup |
| `component-custom-date-picker` | component | 2.1.1, 4.1.2 | no | Grid of day numbers that looks like a custom date picker |
| `component-dialog-name` | component | 4.1.2 | no | Dialog has no accessible name |
| `component-disclosure-missing-expanded` | component | 4.1.2 | no | Button controls hidden content but has no aria-expanded state |
| `component-expanded-state-mismatch` | component | 4.1.2 | no | aria-expanded does not match whether the controlled panel is shown |
| `component-group-label` | component | 1.3.1, 3.3.2 | no | Related radio buttons or checkboxes have no group label |
| `component-menu-button-expanded` | component | 4.1.2 | no | Menu button does not expose aria-expanded |
| `component-slider-value-range` | component | 4.1.2 | no | aria-valuenow is outside aria-valuemin to aria-valuemax |
| `component-tab-panel-link` | component | 1.3.1 | no | Tab has no aria-controls pointing at an existing tabpanel |
| `component-tabs-selected-state` | component | 4.1.2 | no | Not exactly one tab has aria-selected="true" |
| `component-tooltip-not-associated` | component | 1.3.1 | no | role="tooltip" is not referenced by aria-describedby of its control |
| `component-treeitem-expanded` | component | 4.1.2 | no | Tree items with children have no aria-expanded state |
| `dialog-escape` | component | 2.1.1 | no | Escape does not close the dialog |
| `dialog-focus-escapes` | component | 2.4.3 | no | Focus leaves a modal dialog |
| `dialog-focus-not-moved` | component | 2.4.3 | no | Focus does not move into the dialog |
| `dialog-focus-return` | component | 2.4.3 | no | Focus does not return to the control that opened the dialog |
| `dialog-keyboard-trap` | component | 2.1.2 | no | No keyboard way out of the dialog was found |
| `dialog-open-keyboard` | component | 2.1.1 | yes | Dialog opens with a click but not with Enter |
| `disclosure-expanded-not-updated` | component | 4.1.2 | no | aria-expanded does not change when the panel opens or closes |
| `disclosure-keyboard` | component | 2.1.1 | yes | Disclosure button works with a click but not with Enter |
| `listbox-arrow-keys` | component | 2.1.1 | no | Arrow keys do not move between listbox items |
| `listbox-home-end` | component | 2.1.1 | no | Home / End do not jump to the first and last item |
| `menu-arrow-keys` | component | 2.1.1 | no | Arrow keys do not move through the menu |
| `menu-escape` | component | 2.1.1 | no | Escape does not close the menu |
| `menu-expanded-not-updated` | component | 4.1.2 | no | Menu button does not report the open menu |
| `menu-focus-return` | component | 2.4.3 | no | Focus does not return to the menu button |
| `menu-open-keyboard` | component | 2.1.1 | yes | Menu opens with a click but not with Enter or Arrow Down |
| `menubar-arrow-keys` | component | 2.1.1 | yes | Arrow keys do not move between menubar items |
| `menubar-home-end` | component | 2.1.1 | no | Home / End do not jump to the first and last item |
| `radio-group-arrow-keys` | component | 2.1.1 | yes | Arrow keys do not move between radio buttons |
| `radio-group-home-end` | component | 2.1.1 | no | Home / End do not jump to the first and last item |
| `slider-arrow-keys` | component | 2.1.1 | no | Arrow keys do not change the slider value |
| `tabs-arrow-keys` | component | 2.1.1 | yes | Arrow keys do not move between tabs |
| `tabs-home-end` | component | 2.1.1 | no | Home / End do not jump to the first and last item |
| `tooltip-escape` | component | 1.4.13 | no | Tooltip cannot be dismissed with Escape |
| `tooltip-not-hoverable` | component | 1.4.13 | no | Tooltip disappears when the pointer moves onto it |
| `tooltip-not-persistent` | component | 1.4.13 | no | Tooltip disappears on its own while the pointer is on it |
| `tooltip-on-focus` | component | 1.4.13, 2.1.1 | no | Tooltip did not appear on keyboard focus |
| `tree-arrow-keys` | component | 2.1.1 | no | Arrow keys do not move between tree items |
| `tree-home-end` | component | 2.1.1 | no | Home / End do not jump to the first and last item |
| `few-ways-to-find-pages` | consistency | 2.4.5 | no | Fewer than two ways to find pages were seen |
| `help-placement-differs` | consistency | 3.2.6 | no | Help link is in a different place than on other pages |
| `navigation-order-differs` | consistency | 3.2.3 | no | Navigation links are in a different order than on other pages |
| `same-link-different-name` | consistency | 3.2.4 | no | A link to the same place has a different name than on other pages |
| `title-not-unique` | consistency | 2.4.2 | no | Page has the same title as other audited pages |
| `context-change-on-focus` | focus | 3.2.1 | no | Moving focus changes the context |
| `focus-indicator-clipped` | focus | 2.4.7 | no | Focus indicator is cut off by a container |
| `focus-indicator-low-contrast` | focus | 1.4.11, 2.4.7 | no | Focus indicator contrast measured below 3:1 |
| `focus-indicator-missing` | focus | 2.4.7 | yes | Keyboard focus must be visible |
| `focus-indicator-small` | focus | 2.4.7 | no | Focus indicator changes fewer pixels than a 1 px outline |
| `focus-obscured` | focus | 2.4.11 | no | Focused element is covered by other content |
| `element-language-matches` | judgement | 3.1.2 | no | Check that each lang attribute matches the language of its text |
| `error-message-describes` | judgement | 3.3.1 | no | Check that error messages say what is wrong with a field |
| `heading-descriptive` | judgement | 2.4.6 | no | Check that each heading describes the content that follows it |
| `iframe-title-descriptive` | judgement | 4.1.2 | no | Check that each frame title describes the frame |
| `image-name-descriptive` | judgement | 1.1.1 | no | Check that each image text alternative describes the image |
| `image-of-text` | judgement | 1.4.5, 1.4.9 | no | Check that images do not contain text |
| `label-descriptive` | judgement | 2.4.6 | no | Check that each form field label describes the field |
| `link-identical-names` | judgement | 2.4.4, 2.4.9 | no | Check that links with the same name go to the same or an equivalent page |
| `link-purpose` | judgement | 2.4.4, 2.4.9 | no | Check that each link name, alone and in its context, describes where the link goes |
| `page-language-matches` | judgement | 3.1.1 | no | Check that the page language attribute matches the language of the page |
| `page-title-descriptive` | judgement | 2.4.2 | no | Check that the page title describes the page |
| `visual-reference` | judgement | 1.3.3 | no | Check that instructions do not rely only on position, shape, size or colour |
| `clickable-not-keyboard` | keyboard | 2.1.1, 4.1.2 | no | Element looks clickable but is not a control |
| `context-change-on-input` | keyboard | 3.2.2 | no | Changing a form control changes the context |
| `dialog-close-not-focusable` | keyboard | 2.1.1 | no | The close control of the opened layer cannot get focus |
| `focus-lost-route-change` | keyboard | 2.4.3 | no | Focus is lost after a client-side route change |
| `focus-order-reverse` | keyboard | 2.4.3 | no | Shift+Tab does not retrace the Tab order |
| `focus-removed` | keyboard | 2.4.7 | yes | A script removes keyboard focus as soon as the element receives it |
| `focus-skipped` | keyboard | 2.1.1, 2.4.3 | no | Tab skipped a visible control |
| `hover-only-content` | keyboard | 2.1.1 | no | Content shown on hover is not shown on keyboard focus |
| `interactive-not-focusable` | keyboard | 2.1.1 | no | Element with an interactive role cannot receive keyboard focus |
| `keyboard-activation-enter` | keyboard | 2.1.1 | yes | Enter does not activate a custom control, but a click does |
| `keyboard-activation-space` | keyboard | 2.1.1 | yes | Space does not toggle a custom control, but a click does |
| `keyboard-toggle-state` | keyboard | 2.1.1, 4.1.2 | no | Custom checkbox, switch or radio did not change state with Space or click |
| `keyboard-trap` | keyboard | 2.1.2 | no | Tab does not move focus on through the page |
| `link-button-space` | keyboard | 2.1.1, 4.1.2 | no | Link with role="button" does not respond to Space |
| `single-key-shortcut` | keyboard | 2.1.4 | no | A single character key does something with focus on the page |
| `skip-link-broken` | keyboard | 2.4.1 | no | Skip link does not move focus to its target |
| `error-not-associated` | live-region | 1.3.1, 3.3.1 | no | Error message is not associated with its field |
| `error-not-suggestive` | live-region | 3.3.3 | no | Error message does not say how to fix the problem |
| `focus-after-error` | live-region | 2.4.3, 3.3.1 | no | Focus is lost after an error appears |
| `invalid-field-no-message` | live-region | 3.3.1 | no | Invalid field has no error message |
| `live-region-added-with-content` | live-region | 4.1.3 | no | Live region was added together with its message |
| `message-short-lived` | live-region | 2.2.1, 4.1.3 | no | Message disappears quickly |
| `status-not-announced` | live-region | 3.3.1, 4.1.3 | no | Message appeared outside any live region |
| `animated-image-long` | pattern | 2.2.2 | no | Animated GIF runs longer than 5 seconds |
| `audio-no-transcript` | pattern | 1.2.1 | no | Audio has no transcript link next to it |
| `auto-updating-content` | pattern | 2.2.2 | no | Text changes by itself: check it can be paused, stopped or hidden |
| `autoplay-audio` | pattern | 1.4.2 | no | Video or audio plays automatically |
| `captcha-present` | pattern | 3.3.8 | no | CAPTCHA on the page: check that sign-in has no cognitive function test |
| `css-generated-text` | pattern | 1.3.1 | no | Text is added by CSS |
| `document-key-listener` | pattern | 2.1.4 | no | Page listens to key presses on the whole document |
| `drag-needs-single-pointer-alternative` | pattern | 2.5.7 | no | Draggable element: check for a single-pointer alternative |
| `fast-repeating-animation` | pattern | 2.3.1 | no | Animation repeats faster than three times a second |
| `fieldset-legend` | pattern | 1.3.1 | no | Fieldset has no legend, or an empty one |
| `forced-colors-icon-only` | pattern | 1.1.1, 1.4.11 | no | Control shows only a CSS icon in forced colors |
| `heading-not-marked` | pattern | 1.3.1 | no | Text styled as a heading is not marked up as a heading |
| `hint-not-associated` | pattern | 1.3.1, 3.3.2 | no | Hint text next to a field is not associated with it |
| `image-button-alt-generic` | pattern | 1.1.1 | no | Image button alt text does not say what the button does |
| `input-purpose-missing` | pattern | 1.3.5 | no | Field for personal data has no autocomplete token |
| `label-not-unique` | pattern | 2.4.6, 3.3.2 | no | Two fields in one form have the same label |
| `link-adjacent-same` | pattern | 2.4.4 | no | Two links next to each other go to the same address |
| `link-colour-only` | pattern | 1.4.1 | yes | Link in text is shown by colour alone |
| `link-file-format` | pattern | 2.4.4 | no | Link to a document does not give its format |
| `link-goes-nowhere` | pattern | 2.1.1, 4.1.2 | no | Link goes nowhere (href="#" or javascript:) |
| `link-image-alternative` | pattern | 1.1.1 | no | Link opens an image file on its own: check for a text alternative |
| `link-media-alternative` | pattern | 1.2.1 | no | Link to an audio or video file: check for a transcript or captions |
| `link-new-window` | pattern | 3.2.5 | no | Link opens a new window without saying so |
| `link-text-generic` | pattern | 2.4.4 | no | Link text is a generic phrase |
| `link-text-no-word` | pattern | 2.4.4 | no | Link name has no word in it |
| `list-not-marked` | pattern | 1.3.1 | no | Lines that start with the same bullet are not a list |
| `live-media` | pattern | 1.2.4 | no | Live video: check real-time captions |
| `media-alternative-check` | pattern | 1.2.1, 1.2.2, 1.2.3, 1.2.5 | no | Video or audio has alternatives: check they match the media |
| `motion-actuation` | pattern | 2.5.4 | no | Page listens to device motion or orientation |
| `motion-ignores-reduce` | pattern | 2.2.2 | no | Animation keeps running when reduced motion is requested |
| `password-autocomplete-off` | pattern | 1.3.5, 3.3.8 | no | Password field turns autocomplete off |
| `password-paste-blocked` | pattern | 3.3.8 | no | Password field cancels paste |
| `placeholder-only-name` | pattern | 1.3.1, 3.3.2 | no | Field is named only by its placeholder |
| `required-colour-only` | pattern | 1.4.1 | no | Required fields are marked by colour alone |
| `streaming-media` | pattern | 1.2.4 | no | Video is played from an HLS stream |
| `table-header-scope` | pattern | 1.3.1 | no | Table has row and column headers without scope |
| `table-irregular` | pattern | 1.3.1 | no | Table rows do not line up in columns |
| `table-nested` | pattern | 1.3.1 | no | Data table inside a cell of another data table |
| `table-no-headers` | pattern | 1.3.1 | no | Table of short values has no header cells |
| `table-not-marked` | pattern | 1.3.1 | no | Content laid out as a table is not marked up as a table |
| `text-direction` | pattern | 1.3.2 | no | Text direction does not match its language |
| `video-no-audio-description` | pattern | 1.2.1, 1.2.3, 1.2.5 | no | Video has no audio description track or transcript link |
| `visual-order-differs` | pattern | 1.3.2, 2.4.3 | no | Visual order differs from source order |
| `reflow-exempt-content` | reflow | 1.4.10 | no | Content should reflow without horizontal scrolling at 320 CSS px |
| `reflow-horizontal-scroll` | reflow | 1.4.10 | no | Content should reflow without horizontal scrolling at 320 CSS px |
| `reflow-text-clipped` | text-resize | 1.4.10 | no | Text should not be cut off at 320 CSS px wide |
| `resize-text-clipped` | text-resize | 1.4.4 | no | Text should not be cut off when zoomed to 200% |
| `text-spacing-clipped` | text-resize | 1.4.12 | no | Text should not be cut off when text spacing is increased |
