SaleEarn workspace, guide and chat update

DEPLOYMENT
Back up your current site and database. Extract this ZIP and upload the CONTENTS of the site folder to your existing website root. Keep the existing CNAME, service worker, assets and other files together. This package has not been deployed. Close old tabs/PWA and reload after deployment so updated files and service worker are picked up.

CHANGES
- Admin sidebar search above Workspace searches visible navigation plus currently loaded users, products, orders and sellers. It does not search the entire database or fetch additional records.
- Seller search has one unified field, preserving the Search pages placeholder and the current seller-only search logic.
- Last feature-guide and workspace-update slides have a working Close button. Guide visual styling and compact chat layouts were refreshed.
- Chat opens with suggestions and guides available, then collapses them after sending a message. The Questions & guides control can reopen them. New chat opens them again.
- Listing draft templates and a few common troubleshooting answers are improved. This remains an in-browser rules/template assistant, not a connected general-purpose AI; verify drafts, facts and account-specific information.

TESTING
Local Chromium tests covered the public chat and guide at 1440px and 390px, sending a message, listing drafts and closing a guide. Admin navigation search was checked using a simulated sidebar and loaded-data interface. Live authenticated admin/seller accounts, actual data, server permissions, checkout and mobile devices still require staging verification before production deployment. No live account was accessed and no changes were deployed.
