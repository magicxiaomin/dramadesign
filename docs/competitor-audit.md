# ReelShort 移动端竞品审计

审计日期：2026-05-13  
视口：iPhone 14 近似尺寸，390x844  
目标地址：https://www.reelshort.com/  
截图目录：`docs/research/`

## 访问结论

ReelShort Web 端可在移动视口访问。首页、分类/标签页、搜索页、剧集播放页、全集列表、游客个人中心、钱包、观看历史、登录页、充值/订阅页均可观察到。未观察到浏览器 PWA 安装提示，也未在首页 DOM 中发现 `manifest`；剧集页底部观察到“Get ReelShort to watch it for free / Open”类 App 引导横幅。

未观察到明确的 Web 端锁集弹窗。可观察到 Web 端剧集播放器、全集入口、充值和订阅商业化页；锁集、广告解锁、自动解锁等机制需要在真实账号、目标地区和 App/PWA 内继续确认。

## 证据索引

| 状态 | 截图 | DOM 摘要 |
| --- | --- | --- |
| 首页 / 推荐 | `docs/research/reelshort-home.png` | `docs/research/reelshort-home.json` |
| 分类 / Tags | `docs/research/reelshort-categories.png` | `docs/research/reelshort-categories.json` |
| Shelf 列表 | `docs/research/reelshort-shelf-new-release.png` | `docs/research/reelshort-shelf-new-release.json` |
| 搜索默认态 | `docs/research/reelshort-search.png` | `docs/research/reelshort-search.json` |
| 搜索结果态 | `docs/research/reelshort-search-keyword.png` | `docs/research/reelshort-search-keyword.json` |
| 剧集播放页 | `docs/research/reelshort-episode.png` | `docs/research/reelshort-episode.json` |
| 播放中状态 | `docs/research/reelshort-player-after-play.png` | `docs/research/reelshort-player-after-play.json` |
| 全集列表 | `docs/research/reelshort-full-episodes.png` | `docs/research/reelshort-full-episodes.json` |
| 游客个人中心 | `docs/research/reelshort-dashboard.png` | `docs/research/reelshort-dashboard.json` |
| 登录页 | `docs/research/reelshort-login-modal.png` | `docs/research/reelshort-login-modal.json` |
| 钱包页 | `docs/research/reelshort-wallet-click.png` | `docs/research/reelshort-wallet-click.json` |
| 继续观看/收藏入口 | `docs/research/reelshort-list-history-click.png` | `docs/research/reelshort-list-history-click.json` |
| 充值/订阅页 | `docs/research/reelshort-top-up-click.png` | `docs/research/reelshort-top-up-click.json` |

## 页面观察矩阵

| 页面/状态 | 页面目标 | 首屏结构与信息层级 | 主要 CTA 与动作 | 状态变化/转化点 | 可借鉴模式 | 不建议照搬 |
| --- | --- | --- | --- | --- | --- | --- |
| 首页 / 推荐 | 快速推荐可播放内容 | 顶部 Logo、Home/Categories/Fandom、搜索、头像；大横幅 Hero；多个横向内容货架，如 New Release、Hidden Identity、Love at First Sight | Play、View all、剧集卡点击 | 从首页直接进入 Episode 1；用观看量强化热度 | 内容货架 + 低摩擦播放入口 | 品牌、真实剧名、海报、红黑视觉资产 |
| 分类 / Browse | 按演员、题材、故事维度发现内容 | 顶部搜索；二级分类 Actors/Actresses/Identities/Story Beats；列表卡含封面、播放量、收藏量、简介 | 分类切换、Play、剧集卡 | 分类页兼顾 SEO 与 App 内浏览 | 分类 Tabs + 图文列表 | 具体分类命名和卡片视觉 |
| 搜索页 | 通过关键词找剧 | 搜索框；默认 Hot Movie；Movies/Categories/Topics 三个结果域；底部站点信息 | 输入搜索、点热门剧、切换结果域 | 搜索词进入 URL query；无登录门槛 | 热门词兜底 + 分域结果 | 热门词、真实剧名 |
| 剧集播放页 | Web 端播放单集并导流 App | 面包屑；竖向视频画面；播放按钮；标题；分集段 0-49/50-68；All Episodes；点赞/收藏/分享；剧情简介；标签；底部 App 横幅 | 播放/暂停、选集、All Episodes、分享、Open App | 点击播放后显示 `00:02 / 02:25` 与清晰度 `720P`；底部 App 横幅持续存在 | 竖屏视频优先、分集导航贴近播放器 | 真实视频/剧情/图标/导流文案 |
| 全集列表 | 展示完整剧集结构与 SEO 摘要 | 面包屑；标题；总集数；Trailer + Episode 列表；每集摘要 | 点击任一 Episode | 分页只加载部分集数，后续需翻页 | 全集页提升搜索可见性 | 长摘要文案和内容结构不要逐字照搬 |
| 游客个人中心 | 聚合账号、余额、钱包、历史 | Guest 头像与 UID；余额 Coins/Bonus；Top Up；Wallet；My List & History；Feedback；Log in | Top Up、Wallet、My List & History、Log in | 游客也有 UID 和余额入口；登录作为次级 CTA | 延迟登录 + 钱包可见 | 用户标识、图标、布局比例 |
| 登录页 | 账号绑定 | ReelShort 标识；欢迎语；Google/Facebook/Apple/Tiktok 登录；协议说明 | 第三方登录 | 从 `/login` 全页进入，非本次观察中的弹窗 | 高意图节点再登录 | 具体登录渠道排序和品牌样式 |
| 充值/订阅 | 付费转化 | Account Balance；VIP 周/年订阅；金币包；Quick Pay；订阅说明 | 购买 VIP、购买金币包 | 显示 $19.99 周 VIP、$199.99 年 VIP、多档金币包和 bonus | 订阅 + 金币双轨、清楚列权益 | 价格、折扣、续费条款不能直接复制 |
| 钱包 | 交易与解锁记录 | Wallet；Transaction History；Episodes Unlocked；空状态 | 切换记录域 | 游客态为空 | 交易透明化 | 页面空状态视觉 |
| My List & History | 继续观看/收藏 | My list；Play history；空状态 | 切换列表 | 游客态为空 | 把收藏和播放历史合并到 Library | 命名和空状态文案 |
| PWA 安装提示 | 未观察到 | 未发现 manifest；未出现 beforeinstallprompt UI | 未观察到 | 只观察到 App 打开横幅 | 我们应做原生 PWA 安装链路 | 不把 App 导流横幅当 PWA 安装 |

## 关键 DOM 文案摘录

- 首页货架：`New Release`、`Hidden Identity`、`Love at First Sight`、`Second Chance`、`Pregnancy & Babies`、`More Recommended`。
- 搜索默认态：`Hot Movie`、`Movies`、`Categories`、`Topics`。
- 播放态：`00:02 / 02:25`、`720P`、`All Episodes`、`Plot of Episode 1`、`Get ReelShort to watch it for free`。
- 个人中心：`Guest`、`Account Balance`、`Coins`、`Bonus`、`Top Up`、`Wallet`、`My List & History`、`Feedback`、`Log in`。
- 充值页：`VIP Unlock all series for free`、`Weekly VIP $19.99`、`Yearly VIP $199.99`、`Top up coins`、`Quick Pay`。

## 研究限制

- 本轮未登录真实账号，无法确认登录后继续观看、已解锁剧集同步、真实支付完成页。
- 未观察到锁集弹窗、广告解锁、自动解锁开关；仅能从充值页和钱包页推断其商业化闭环存在。
- Web 端 `/movie/...` 在移动视口测试中回到首页；本轮把可访问的 Episode 页和 Full Episodes 页作为“详情/播放/选集”证据。
- 竞品截图仅作内部研究，不进入自有产品视觉资产。
