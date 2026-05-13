# DramaWave Mobile Web / App Store Audit

Research date: 2026-05-13  
Viewport: iPhone 14 class, 390 x 844  
Primary observed domain: `https://mydramawave.com/`

## Mobile-Only Reference Decision

The site was captured with a mobile viewport and mobile Safari user agent. Screenshot width is 1170 physical pixels, which corresponds to a 390 CSS-pixel mobile viewport at DPR 3.

However, not every captured page should be treated as a mobile product reference:

- Valid mobile UX reference: `https://mydramawave.com/recharge-h5/`, because it is an H5 recharge flow with mobile-sized account, package, notice, and payment structure.
- Evidence only, not a design reference: `https://mydramawave.com/`, because the official homepage remains a sparse routing/legal page even on mobile.
- Evidence only, not a product UI reference: Google Play listing, app/legal pages, and `skyproduction.ai`, because they are store/legal/company surfaces rather than DramaWave's mobile web app experience.

Therefore, the reusable design patterns below should be read mainly from the Recharge H5. The official landing page is documented for context only and should not guide our PWA interface.

## Scope And Evidence

Captured evidence is stored in `docs/research/dramawave/`.

| Page / State | URL | Evidence | Access |
| --- | --- | --- | --- |
| Official landing | `https://mydramawave.com/` | `official-site.png`, `official-site.json` | Accessible |
| Recharge H5 | `https://mydramawave.com/recharge-h5/` | `recharge.png`, `recharge.json` | Accessible |
| Recharge interaction | Same route | `recharge-empty-confirm.png`, `recharge-test-uid-confirm.png`, `recharge-interaction.json` | Accessible |
| Terms | `https://mydramawave.com/rules/terms.html` | `terms-rules.png`, `terms-rules.json` | Accessible |
| Privacy | `https://mydramawave.com/rules/privacy.html` | `privacy-rules.png`, `privacy-rules.json` | Accessible |
| Google Play listing | `https://play.google.com/store/apps/details?gl=us&id=com.dramawave.app` | `google-play.png`, `google-play.json` | Accessible |
| App Store listing | `https://apps.apple.com/us/app/id6670430706` | `app-store-id-error.png`, `app-store-id.json` | Playwright returned `net::ERR_ABORTED` |
| Alternate site | `https://dramawave.tech/` | `tech-site-error.png`, `tech-site.json` | `ERR_CONNECTION_CLOSED` |

Important access notes:

- The official web surface is not a full short-drama PWA. It exposes a minimal landing page plus a recharge H5 page.
- No web manifest or install prompt was observed.
- No playable web catalogue, home feed, genre browse, search, episode detail, locked episode modal, login modal, or continue-watching page was observed on the official web domain.
- Google Play listing confirms an app-first product with ads and in-app purchases. App store screenshots/listing were not fully accessible through Playwright in this pass.
- The payment flow was not completed. Only UID entry and visible package selection were observed.

## Overall Product Pattern

DramaWave is primarily an app product with a separate web recharge surface. Its web strategy appears to support account monetization rather than content discovery.

Reusable abstraction for our product:

- Separate the watch experience from a lean, resilient wallet/recharge flow.
- Allow users to recharge by account UID if they are outside the app.
- Show payment safety warnings and official-channel reminders near purchase options.
- Keep legal/subscription terms discoverable from payment surfaces.

Do not copy:

- Brand name, app listing visuals, exact package styling, exact copy, proprietary assets, or app store screenshots.
- The minimal official homepage as-is; our PWA should still support content discovery and playback.

## Page Findings

### Official Landing

Observed structure:

- A very sparse official page.
- Main link: `RECHARGE`.
- Legal links: Terms of Use and Privacy Policy.
- Contact email: `dramawavesupport@mydramawave.com`.
- Link to a related company/site, `skyproduction.ai`.

Page goal:

- Act as a trust anchor and routing page to recharge/legal/support.

Information hierarchy:

1. Recharge entry.
2. Legal links.
3. Support contact.

Main CTA:

- `RECHARGE`.

Potential conversion point:

- Move users from support/official site to payment.

Reusable pattern:

- Context only: a public official payment entry can be simple and confidence-oriented.

Not recommended to copy:

- Do not use this page as a mobile UI reference. It is too thin for a PWA and does not help users discover, preview, or resume content.

### Recharge H5

Observed structure:

- Title: `Recharge Coins`.
- Account section: `Recharging Account`, `How to find UID?`, `Dramawave UID`, UID input, `Confirm`.
- Recharge option section.
- Payment provider label: `airwallex`.
- Visible packages:
  - 1000 coins + 1000 bonus, $9.99.
  - 2000 coins + 4000 bonus, $19.99.
  - 3000 coins + 6000 bonus, $29.99.
  - 6000 coins + 12000 bonus, $59.99.
- Promotional emphasis: large bonus percentages and bonus coin quantities.
- User notice warns against unofficial coin purchases, fake prize claims, offline transactions, sharing account info, bonus coin expiry, and third-party disputes.
- Legal links appear below the notice.

Page goal:

- Let users identify their app account by UID and buy coin packs through the official web channel.

Information hierarchy:

1. Recharge purpose.
2. Account UID confirmation.
3. Payment provider and package grid.
4. Risk/safety notice.
5. Terms and privacy.

Main CTA:

- Confirm UID.
- Select coin package.

Observed state changes:

- Empty confirm did not visibly change the page in captured text.
- Entering a test UID and confirming produced a visible `logout` state, suggesting the page accepted or stored the UID locally enough to treat it as an account session. This was not proof of a valid account.
- No checkout completion was performed.

Potential conversion points:

- Bonus-heavy package cards.
- Payment provider trust marker.
- Official-channel warning near packages.
- Terms/privacy links close to purchase.

Reusable pattern:

- A UID-based recharge flow is useful when users may pay on web but consume content in app/PWA.
- Safety warnings should be placed before the user leaves for payment.
- Bonus coins should clearly state expiry and unlock behavior.

Not recommended to copy:

- UID-only account confirmation can feel fragile. Our PWA should show a masked account name/avatar after UID lookup if possible.
- Do not make package cards actionable until account ownership/validity is clear.
- Avoid unclear exchange-rate labels; users need a clean relationship between price, coins, and bonus.

### Terms And Privacy

Observed terms concepts:

- Service includes app and related website surfaces.
- Limited free access is mentioned.
- Subscription, free trial, auto-renewal, recurring billing, cancellation, one-time purchase, pay-per-view, and ad-supported access are described.
- Login/register benefits are app-oriented; third-party login options are described in terms.
- Website and third-party payment methods are covered by refund/cancellation policy language.

Page goal:

- Provide legal coverage for app and web payment models.

Reusable pattern:

- If our PWA supports coins, subscriptions, ads, trials, or third-party payment, terms must describe each model plainly.
- Refund/cancellation policy should be linked directly from checkout and account settings.

Needs manual confirmation:

- Which monetization models are active in the current DramaWave app UI.
- Exact subscription plan screen.
- Whether web checkout supports subscriptions or only coins.

### Google Play Listing

Observed listing signals:

- App name: DramaWave - Dramas & Reels.
- Developer: SKYWORK AI PTE.LTD.
- Store listing indicates ads and in-app purchases.
- Public scale signals observed on the listing include high rating volume and very large install count.
- Description emphasizes vertical video, short drama/reels, offline viewing, screen comments, personalization, HD streaming, weekly updates, and multilingual subtitles.
- Listing also includes subscription language and data-safety sections.

Page goal:

- Native app acquisition.

Reusable pattern:

- App-store copy exposes important product promises that can inform PWA feature priority: vertical fullscreen, offline/download, comments, personalization, weekly updates, multilingual support.

Not recommended to copy:

- Do not treat store-listing claims as verified in-product UI. They are product claims, not directly observed flows.

## Commercialization Observations

Observed on web:

- Official web recharge entry.
- UID-based account binding.
- Airwallex payment provider label.
- Coin packs with large bonus incentives.
- Safety/fraud prevention notices.
- Terms/privacy reachable from the purchase context.

Observed from app listing / terms:

- Ads.
- In-app purchases.
- Subscriptions and trials.
- One-time content purchase/pay-per-view concepts.
- Ad-supported content concept.

Not observed:

- In-app locked episode modal.
- Web video playback.
- Web login/register.
- Web library or continue watching.
- Subscription checkout UI.
- Payment success state.
- PWA install prompt.

## User Flows

### Official Site To Recharge

```mermaid
flowchart TD
  A["Open official DramaWave site"] --> B["Sparse landing page"]
  B --> C["Tap RECHARGE"]
  C --> D["Recharge H5"]
  D --> E["Enter UID"]
  E --> F["Confirm account"]
  F --> G["Choose coin package"]
  G --> H["Airwallex checkout handoff"]
  H --> I["Payment success / coins credited, not observed"]
```

### Recharge Safety Flow

```mermaid
flowchart TD
  A["User considers coin package"] --> B["Reads official-channel warning"]
  B --> C["Checks UID/account"]
  C --> D["Reviews bonus and price"]
  D --> E["Accepts terms/privacy context"]
  E --> F["Proceed to provider checkout, not completed"]
```

### App-First Consumption Flow, Inferred From Web And Store Listing

```mermaid
flowchart TD
  A["Discover or consume dramas in app"] --> B["Hit premium need"]
  B --> C{"Payment path"}
  C --> D["In-app purchase/subscription"]
  C --> E["Official web recharge by UID"]
  E --> F["Coins credited to app account"]
  F --> G["Return to app to unlock/watch"]
```

### Our PWA Adaptation

```mermaid
flowchart TD
  A["Watch in PWA"] --> B["Episode locked"]
  B --> C["Login or verify account"]
  C --> D["Recharge wallet"]
  D --> E["Choose package"]
  E --> F["Provider checkout"]
  F --> G["Success state"]
  G --> H["Return to same locked episode"]
  H --> I["Unlock and continue watching"]
```

## Mobile Design Patterns We Can Reuse

- Dedicated mobile web recharge page with minimal distractions.
- UID/account confirmation before payment.
- Coin packages with clear base coins and bonus coins.
- Official-channel safety notice.
- Terms/privacy links directly inside payment context.
- Provider label for payment trust.
- Support email visible on official/payment surfaces.

## Design Patterns To Avoid Or Improve

- Avoid an official homepage that has no product discovery if our channel is PWA.
- Avoid making users trust a UID field without an account preview.
- Avoid hiding payment success/failure recovery states.
- Avoid presenting bonus coins without an obvious expiry and spending order.
- Avoid app-only consumption if the PWA promise is web playback.

## Implications For Our Original Short Drama PWA

P0:

- Account-bound wallet/recharge page.
- Locked episode modal with direct return to playback.
- Payment success, failure, cancellation, and pending states.
- Clear coin package cards: price, base coins, bonus coins, total value.
- Terms/privacy/refund links in checkout.

P1:

- UID or account lookup fallback for users coming from support/email/deep links.
- Fraud prevention notice around official payments.
- Payment provider trust indicator.
- Bonus coin expiry explanation.
- Recharge history.

P2:

- Subscription/free-trial model.
- Ad-supported unlock.
- Offline/download for PWA where platform support allows.
- Comment overlay or timed comments.
- Multilingual subtitle/language settings.
