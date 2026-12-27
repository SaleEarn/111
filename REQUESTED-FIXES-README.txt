SaleEarn website update — 17 December 2026

Changes
- Replaced the seller welcome tour product artwork with code-built, illustrative UI.
- Improved scrolling and layout in the chatbot, including the updates list and suggested questions; kept the message composer visible and scrolled new replies into view.
- Updated the feature-guide preview and Previous control for the dark theme.
- Styled More... / Less for the active theme, showing the control when the supported text is actually clipped.
- Removed the 'Invite customers to Sale Earn...' referral banner.
- Partner Earnings no longer waits for the unrelated manager-context refresh before requesting its report. Secure requests display a retryable timeout instead of loading forever.

Checks
- Tested locally at desktop and mobile viewport sizes, including chatbot interaction, scrolling, feature-guide navigation and More/Less.
- Tested the partner request sequence with a mock delayed manager context.
- A live signed-in seller account and the production Supabase backend were not available for an end-to-end test. Verify actual Partner Earnings speed, balances, referral data, chatbot behavior and both themes in staging after deployment. Backend/network latency may still affect speed.

Deployment
- Deploy the contents of this site folder to the existing site root, preserving folders and file names. This is the complete updated snapshot, not only the changed files.
- Back up the current deployment first. This archive has not been deployed to saleearn.com.
