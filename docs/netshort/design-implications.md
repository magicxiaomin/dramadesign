# NetShort Design Implications For Our PWA

## Product Positioning

NetShort's mobile web is an acquisition-heavy short-drama surface. It is useful as a reference for discovery, SEO, localization, and app-install conversion. It is less useful as a direct model for a fully playable PWA because important engagement and monetization states were not visible on web.

For our product, the better adaptation is:

- Keep NetShort's discoverability structure.
- Make the PWA itself complete enough to watch, unlock, resume, and pay.
- Replace native-app download pressure with PWA install and account/value prompts.

## IA Recommendations

Recommended mobile IA:

- `Home`: hero pick, continue watching, trending, new releases, recommended.
- `Genres`: chips for plot archetypes, mood, setting, relationship dynamic, and update status.
- `Search`: query, recent searches, trending keywords, results, no-result recommendations.
- `Detail`: trailer/preview, title, tags, episode count, synopsis, episode selector, related dramas.
- `Watch`: vertical playback, gestures, episode controls, lock/pay/login states.
- `Library`: continue watching, favorites/following, history.
- `Wallet`: coin packs or subscription plan, clear benefits, purchase history.
- `Install`: PWA add-to-home guidance and offline/quick-launch benefits.

## Component Ideas

Reusable components inspired by observed patterns, with original UI treatment:

- Compact mobile header with search and language switcher.
- Hero drama module with one primary CTA.
- Poster rail/card grid.
- Genre chip strip.
- Crawlable category page with progressive loading.
- Detail metadata stack: title, episode count, release/update status, tags, synopsis.
- Recovery recommendation page.
- Install prompt module.
- Cookie/privacy banner.
- Legal/subscription terms entry.

## Prototype Implications

If we build a NetShort-inspired fourth prototype later, it should differ from the prior GoodShort/MoboReels variants by emphasizing:

- SEO/content-directory feel.
- Strong language selector.
- Detail page as a hybrid of preview video + synopsis + tags.
- Install/PWA prompt as a first-class conversion layer.
- Blog/editorial teaser area as a lower-priority growth module.

Visual direction should remain original:

- Do not copy NetShort's brand, poster art, title copy, app badges, exact colors, or CTA styling.
- Use generic generated/mock covers and neutral icons.
- Prefer our dark theme system and existing component architecture.

## Open Questions For Manual Follow-Up

- Does NetShort expose web login behind a hidden route or only in native app?
- What is the exact subscription/checkout UI?
- Are locked episodes available on web?
- Does search return rich results after a submitted query?
- Does the video page support episode selection in web, or only a preview?
- Are PWA capabilities intentionally absent, or just not exposed in captured pages?

