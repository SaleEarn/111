SaleEarn compact UI update

Changed files:
- index.html: loads the compact UI stylesheet; versions the changed scripts.
- assets/js/saleearn-compact-ui.css: compact search, seller header, dashboard, admin, marketplace spacing and chat calculator rules, with responsive overrides.
- assets/js/saleearn-enhancements.js: places the existing seller notification bell in the action group rather than the title.
- assets/js/seller-dashboard-polish.js: removes the visible keyboard shortcut from the illustrative search preview. Existing keyboard shortcut functionality remains available.

The UI was compacted using component spacing rather than browser zoom; form text and touch targets are kept readable. The existing site-domain restriction is unchanged. To deploy, replace the corresponding files in your site's deployed root and publish using your normal process. This package has not been deployed.

Local checks: Chromium at 1366x768, 820x1000 and 390x844; seller search results, admin search results (desktop/mobile), seller bell placement, and calculator numeric inputs and commission tested using isolated sample account data. External services were blocked in these checks. Test production sign-in, real records, notification delivery, payments and all other workflows on staging before deploying. Test with real user accounts and your normal release process; no claim is made that every existing feature was tested.
