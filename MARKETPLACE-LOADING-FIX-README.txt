Sale Earn — public product loading fix

Changes
- Start the public catalog request alongside session restoration.
- Show products as soon as the catalog response arrives; do not wait for sales counts, seller profiles, or authorized file hydration.
- Keep marketplace search/filter input intact as products arrive.
- While the request is pending, do not incorrectly claim there are 0 products or that no products exist. If the request fails, show an inline retry control; retry automatically when connectivity returns.
- Clear authenticated catalog data and reload the public catalog on sign-out. Bumped the service-worker shell version.
- No new page or interstitial was added. Existing public visibility and moderation filters remain in place.

Checks
- Ran JavaScript syntax checks on all 108 executable inline scripts.
- Tested mobile guest homepage and marketplace using a mocked Supabase backend, including slow auxiliary requests, empty catalog, search, pending state, request failure and retry. No browser script errors observed in these tests.
- The live backend and a signed-in production account were not tested. Actual first-load speed depends on the visitor's connection and Supabase response time; a network request cannot be guaranteed instantaneous. Verify logged-out and signed-in behavior against staging/production after deployment.

Deployment
- Back up the existing deployment, then deploy the complete contents of this site folder to the existing site root, preserving all paths. This archive was not deployed to saleearn.com.
