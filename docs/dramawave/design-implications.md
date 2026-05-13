# DramaWave Design Implications For Our PWA

## What DramaWave Adds To The Research Set

DramaWave contributes a different pattern from ReelShort, MoboReels, GoodShort, and NetShort. It does not expose a full mobile web watching experience, but it does expose a focused recharge H5. This makes it most useful as a payment and account-monetization reference.

Important scope correction:

- The research was captured using a 390 x 844 mobile viewport.
- Only the Recharge H5 should be treated as a mobile UX reference.
- The sparse official homepage, app store listing, legal pages, and company page are context/evidence only, not mobile app UI patterns to reuse.

## Recommended Adaptation

For our short-drama PWA, adapt the recharge mechanics while keeping the watch experience web-native:

- Locked episode leads to login/account confirmation.
- Account confirmation leads to wallet/recharge.
- Recharge success returns to the exact episode and unlock state.
- Payment UI includes clear official-channel safety language.
- Coin bonuses are transparent and auditable.

## Suggested Wallet UI Structure

- Header: balance, account identity, recharge history entry.
- Account section: signed-in profile; UID fallback only when needed.
- Package grid: price, base coins, bonus coins, total coins, best-value marker.
- Payment method row: provider, supported cards/wallets, security note.
- Notices: official channel, no offline transactions, bonus expiry.
- Legal: terms, privacy, refund policy.
- Result states: success, failed, cancelled, pending, duplicate payment check.

## Prototype Direction

If we build a DramaWave-inspired prototype variant, it should focus less on a new home feed and more on monetization UX:

- A darker, payment-first recharge screen.
- A lock modal that explains how many coins are needed.
- A wallet drawer reachable from player, detail, and profile.
- A post-payment route that returns the user to the player.
- Clear account validation before package selection.

This can become a monetization variant rather than a full visual redesign variant.

## Open Questions

- Does DramaWave's app show coin balance before checkout?
- Are subscriptions sold in the app, web, or both?
- Does the recharge H5 validate real UID ownership before payment?
- What are the exact payment success/failure screens?
- Are comments/offline/multilingual features active in the app UI or only store-listing claims?
