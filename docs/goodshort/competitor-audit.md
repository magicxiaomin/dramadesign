# GoodShort 移动端竞品审计

审计日期：2026-05-13  
目标地址：https://www.goodshort.com/  
视口：iPhone 14 近似尺寸，390x844  
截图目录：`docs/research/goodshort/`

## 访问结论

GoodShort Web 端可在移动视口访问。已观察到首页、搜索页、Browse/分类页、频道页、剧集详情页、全集页、登录页、Resources 内容页。未观察到 PWA manifest；多处页面有 App 打开横幅和“Open”CTA。未观察到 Web 端充值页或锁集弹窗，但首页有 `Score 10% extra value vs the app / Top Up Now` 促销条，说明 Web Top Up 是重要商业化入口。

## 证据索引

| 状态 | 截图 | DOM 摘要 |
| --- | --- | --- |
| 首页 Discover | `docs/research/goodshort/goodshort-home.png` | `docs/research/goodshort/goodshort-home.json` |
| 搜索页 | `docs/research/goodshort/goodshort-search.png` | `docs/research/goodshort/goodshort-search.json` |
| Browse 入口 | `docs/research/goodshort/goodshort-browse.png` | `docs/research/goodshort/goodshort-browse.json` |
| All Playlets | `docs/research/goodshort/goodshort-playlets.png` | `docs/research/goodshort/goodshort-playlets.json` |
| Fantasy 分类 | `docs/research/goodshort/goodshort-fantasy.png` | `docs/research/goodshort/goodshort-fantasy.json` |
| Most Trending 频道 | `docs/research/goodshort/goodshort-channel-trending.png` | `docs/research/goodshort/goodshort-channel-trending.json` |
| 剧集详情 | `docs/research/goodshort/goodshort-detail.png` | `docs/research/goodshort/goodshort-detail.json` |
| 全集页 | `docs/research/goodshort/goodshort-episodes.png` | `docs/research/goodshort/goodshort-episodes.json` |
| Following 登录 | `docs/research/goodshort/goodshort-library.png` | `docs/research/goodshort/goodshort-library.json` |
| Resources | `docs/research/goodshort/goodshort-resources.png` | `docs/research/goodshort/goodshort-resources.json` |

## 页面观察矩阵

| 页面/状态 | 页面目标 | 可见结构 | 转化点 | 可借鉴模式 | 不建议照搬 |
| --- | --- | --- | --- | --- | --- |
| 首页 Discover | 推荐热门剧和引导充值 | 搜索入口、Discover/Following/Browse/Resources、语言、Top Up 促销、Most Trending、More、纵向剧集卡 | Top Up Now、剧集点击、Following 登录 | 首页直接露出商业化条 + 长剧集列表 | 剧名、剧情、标签、促销文案 |
| Search | 承接剧名/关键词需求 | 搜索框、Trending 剧名、You may also like、Trending keyword、See more | 推荐剧点击、标签点击 | 搜索页本身是内容页，而不是空白输入页 | 真实热门词 |
| Browse | 分类入口和 App 导流 | App 横幅、搜索、Home/Browse、分类导航 Fantasy/Urban/Romance/Thriller 等、Hot Browse | Open App、分类切换 | Web 作为分类目录 + App 导流 | 不复制分类顺序和 App 横幅视觉 |
| Playlets 分类 | SEO 分类目录 | All/分类 tabs、Popular/Recommendation/Updated、分类介绍、列表、Previous/Next、Related Tags、Hot Searches | 分页、分类切换、剧集点击 | 分类页兼具内容解释和列表 | 长 SEO 文案 |
| 剧集详情 | 建立观看动机 | App 横幅、导航、面包屑、标题、分类、播放量、收藏量、简介、标签、59 Episodes、Language、Share、推荐 | Add to following、Watch/全集入口、App 打开 | 详情页信息完整，标签多 | 真实故事内容和计数 |
| 全集页 | 展示剧集目录 | 标题、总集数、EP 1-24 列表、Previous/Next、App 免费观看引导 | EP 点击、Watch App | 分页式 episode list | App 专有文案 |
| Following | 登录触发 | `/library` 跳转 `/login`，显示 Facebook/Google/Apple、Sign in with email | 登录 | 高意图跟随列表触发登录 | 登录渠道和品牌样式 |
| Resources | SEO/内容营销 | 文章列表、日期、作者、题材、多语言、NEW | 内容导流剧集 | 内容营销作为获客面 | 文章标题和内容 |

## DOM 文案证据摘录

- 首页：`Search what you want`、`Discover`、`Following`、`Browse`、`Resources`、`Score 10% extra value vs the app`、`Top Up Now`、`Most Trending`。
- Browse：`Enjoy more great original short dramas in GoodShort App`、`Open`、`Fantasy`、`Urban`、`Romance`、`Thriller`、`Superpower`、`Ancient`、`LGBTQIA+`、`Suspense`。
- 分类页：`Popular`、`Recommendation`、`Updated`、`Previous Page`、`Next Page`、`Related Tags of Dramas`、`Hot Searches`。
- 详情：`2.4M`、`428.6K`、`59 Episodes`、`Language English`、`Share:`、`You Might Like`、`Add to following`。
- 全集：`Full Episodes & Movie`、`EP 1` 到 `EP 24`、`Watch the full episodes on GoodShort app for free`。

## 对新原型的启发

- 做一版“商业化条 + SEO 目录 + App/PWA 导流”风格，区别于 A 的沉浸 App 和 B 的详情内播放。
- 首页以 Most Trending 长列表为主，而不是大海报 Hero。
- 搜索页展示 Trending keyword 和推荐剧，适合自然搜索/广告归因流量。
- Browse 分类页保留排序 tabs 和分页。
- Following/Library 在未登录时触发登录。

## 未观察到/需要确认

- Web 端真实 Top Up 页面、支付页、锁集弹窗未观察到。
- PWA manifest 未观察到。
- 视频播放页和真实 EP 播放状态未完整观察到，全集页只有 EP 链接列表。
