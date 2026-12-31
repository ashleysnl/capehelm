# Mac refresh and first public iPhone release

This branch stages the website changes for Mac 1.1.1 and the first public iPhone companion release (1.1.0). The site remains on its existing Mac public release until the release branch is merged into `main`.

## Activation checklist

1. Confirm the new Mac version is publicly available from the existing production listing. Flip `releaseConfig.macRefreshAvailable` in `config/site.ts` only after confirming this.
2. Independently confirm the first iPhone public release is available and record its real Apple App Store product URL. When both conditions are true set `releaseConfig.iPhoneAppStoreUrl` and `releaseConfig.iPhoneAvailable`. The public iPhone link is fail-closed when the flag or valid Apple URL is missing.
3. Keep existing App Store terms, pricing and eligibility; one Capehelm subscription covers Mac and iPhone. Do not imply iPad availability or parity with Mac-only workflows.
4. Run `npm test` and `npm run lint`; inspect homepage, `/updates`, `/download` and `/faq` in desktop and mobile layouts.
5. Rebase/merge the staged changes onto the latest `main` without discarding unrelated website work. The existing GitHub Pages workflow runs on `main`; monitor it and its live SEO checks. Verify the actual deployed commit and canonical routes on https://capehelm.com.
6. Request indexing of the new https://capehelm.com/updates page after it is public. The build automatically discovers this static route for sitemap generation; do not edit the sitemap manually.

If either platform is delayed, its release flag remains false and the site shows upcoming wording for that platform, even while the other is available. No release date, performance percentage, or platform feature-parity claim is published without evidence.
