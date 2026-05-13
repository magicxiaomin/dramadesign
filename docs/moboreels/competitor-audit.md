# MoboReels 移动端竞品审计

审计日期：2026-05-13  
视口：iPhone 14 近似尺寸，390x844  
目标地址：https://www.moboreels.com/  
截图目录：`docs/research/moboreels/`

## 访问结论

MoboReels 品牌 Web 端可访问。移动端整体更像轻量内容站：顶部为 Home、Genre、语言切换和搜索入口；首页主推一部剧，下面是 You Might Like 与 New Releases；详情页直接内嵌播放器、剧情简介、题材标签和 EP 网格。未观察到 Web 端登录、钱包、充值、订阅、锁集弹窗或 PWA 安装提示。未发现 manifest。

与 ReelShort 相比，MoboReels 的 Web 体验更偏 SEO/内容目录和免费播放/导流，不像完整钱包型 PWA。因此第二个原型只抽象其信息架构和浏览模式，不复制其品牌、剧名、图片、视频、文案或视觉资产。

## 证据索引

| 状态 | 截图 | DOM 摘要 |
| --- | --- | --- |
| 首页 | `docs/research/moboreels/moboreels-home.png` | `docs/research/moboreels/moboreels-home.json` |
| Genre 分类 | `docs/research/moboreels/moboreels-genre.png` | `docs/research/moboreels/moboreels-genre.json` |
| 搜索默认态 | `docs/research/moboreels/moboreels-search-empty.png` | `docs/research/moboreels/moboreels-search-empty.json` |
| 搜索 query 态 | `docs/research/moboreels/moboreels-search-love.png` | `docs/research/moboreels/moboreels-search-love.json` |
| 剧集详情/播放 | `docs/research/moboreels/moboreels-drama-detail.png` | `docs/research/moboreels/moboreels-drama-detail.json` |
| 多段选集详情 | `docs/research/moboreels/moboreels-drama-alt.png` | `docs/research/moboreels/moboreels-drama-alt.json` |

## 页面观察矩阵

| 页面/状态 | 页面目标 | 首屏结构 | 主要 CTA/动作 | 可借鉴模式 | 未观察到/需要确认 |
| --- | --- | --- | --- | --- | --- |
| 首页 | 推一部主剧并引导继续浏览 | 顶部搜索、Home/Genre、语言；主推剧标题与长简介；You Might Like；New Releases；footer | 搜索、Genre、点击剧集 | 首页更像编辑推荐 + 内容目录，信息密度高 | 个性化推荐、继续观看、钱包入口 |
| Genre | 用大量题材标签承接长尾流量 | 顶部导航；All 与密集 genre chips/list；题材覆盖 Time Travel、Revenge、Hidden Identity、Romance、Alpha 等 | 点击题材进入对应内容 | 标签云式 Browse，适合题材驱动的短剧 | 排序、筛选组合、结果页锁态 |
| 搜索 | 以热门剧名和推荐列表兜底 | 搜索框；Clear；Trending Series；其他推荐 mini-series；底部 App 引导 | 输入标题、点趋势词、点推荐剧 | 搜索默认态很强，适合“看过广告来找剧”的用户 | 搜索结果是否实时变化，本轮 query 参数未改变列表 |
| 剧集详情/播放 | 在详情页内直接播放和选集 | 顶部导航；播放器；剧名 + 01；语言；标签；长简介；Episodes `(1/60)`；EP 1-4 | 播放、选 EP、分享、推荐剧 | 详情页即播放页，减少跳转；EP 网格贴近简介 | 锁集、登录、付费、广告解锁 |
| 多段选集 | 管理长剧集 | 剧名；播放器；简介；Episodes `(1/95)`；范围 `1-40`、`41-80`、`81-95`；EP 1-40 | 切换范围、点 EP | 长剧集用 range tabs 降低网格长度 | range 切换后的锁态/加载 |
| PWA/安装 | 未观察到 | 未发现 manifest；未出现 install UI | 无 | 我们可保留 PWA 能力作为差异化 | 是否有 App 下载深链需人工确认 |
| 商业化 | 未观察到 Web 充值 | 本轮没有登录/钱包/订阅页 | 无 | 第二原型可做轻量“解锁通行证”但不要声称来自 MoboReels | 真实价格和付费流需人工确认 |

## DOM 文案证据摘录

- 首页结构：`Home`、`Genre`、`English`、主推剧标题、`You Might Like`、`New Releases`。
- Genre：`All`、`Time Travel & Rebirth`、`Revenge`、`Substitute`、`Hidden Identity`、`Romance`、`Alpha`、`Fake Marriage`、`CEO`、`Mafia` 等大量标签。
- 搜索：`Enter the title of the mini-series`、`Clear`、`Trending Series`、`Here are some other mini-series you might enjoy.`。
- 详情：`Episodes`、`(1/60)`、`EP 1`、`EP 2`、`Share:`、`You Might Like`、`Must-watch List`、`New Releases`。
- 多段选集：`1-40`、`41-80`、`81-95`。

## 对第二原型的启发

- 把搜索框提前到首页首屏，适合从广告或社媒片段来的用户“按剧名找剧”。
- Browse 采用密集题材标签云，而不是第一版的少量分类 chips。
- 详情页合并播放预览和选集，减少“详情 -> 播放页”的跳转成本。
- 长剧集用 range tabs 分段，避免一次性展示 60-100 个集数。
- 推荐区使用纵向信息列表，强调剧情简介与题材，而不是第一版的横向海报货架。

## 不建议照搬

- 不复制 MoboReels 品牌、剧名、剧情、封面、视频、语言列表顺序、footer 或社交链接。
- 不照搬极长标签列表。我们的原型保留“标签云”机制，但减少到可维护的核心题材。
- 不把商业化功能凭空写成竞品已观察结果。本轮未观察到登录、充值和锁集。

## 2026-05-13 深挖补充观察

本轮补抓文件统一命名为 `docs/research/moboreels/deep-*.png/json`。

### 新增可确认模式

1. 首页不是固定单一结构，会随时间更换主推剧。重新访问时首屏包含 `Home / Genre / Download / English`，主推剧为一部完整剧情简介，并出现 `Play` CTA。首页继续保留 `You Might Like` 与 `New Releases`。
2. 顶部导航在部分页面出现 `Download`，说明 Web 端承担 App 下载/导流任务。底部也出现 `Download this series to unlock more free episodes! / Get` 类提示。
3. Search 结果页不仅是列表：`/search/alpha-wants-the-ugly-me` 中观察到内嵌 DPlayer 视频预览，DOM 里有 `<video>`、poster、播放/音量/弹幕/全屏等 DPlayer 控件。
4. 详情页也可能内嵌播放器。`/drama/alpha-wants-the-ugly-me-46217322` 观察到视频资源、poster、DPlayer 控件，以及 `Episodes (1/60) EP 1 EP 2 EP 3 EP 4`。
5. 长剧详情采用分段选集。`/drama/the-prince-is-a-girl-the-beast-kings-captive-mate-46506322` 显示 `Episodes (1/95)`、`1-40`、`41-80`、`81-95`，并在当前分段显示 `EP 1` 到 `EP 40`。
6. 多语言是核心信息架构的一部分。英语首页可切到 Español、Português、日本語、Русский、Bahasa Indonesia、Deutsch、Français、Filipino、Tiếng Việt、Italiano、ไทย、한국어、العربية、Türkçe、Bahasa Melayu、繁體、简体、हिन्दी。西语首页使用本地化导航和搜索 placeholder。
7. 未观察到 manifest、Web 钱包、充值页、登录弹窗或锁集价格。商业化更像“下载 App 解锁更多免费集”的导流，而非完整 Web 钱包。

### 对设计的新增启发

- 如果要做 MoboReels 风格对比版，应强化“搜索结果即预览”模式：用户搜索到剧后，结果卡顶部可以直接出现可播放预览，而不是只能进详情。
- 详情页可以合并预览播放器、长简介、标签、选集和推荐列表，减少页面层级。
- 对 80+ 集的长剧，选集必须有 range tabs，避免网格过长。
- 多语言入口不只是设置项，可以作为顶栏显性控件，支持本地化 SEO 和地区内容运营。
- App/PWA 导流可以在剧集详情尾部或播放器下方出现，不一定放在全站固定底栏。

### 仍需人工确认

- 真实 App 下载按钮跳转目标、安装深链、地区差异。
- 是否存在账号登录、收藏同步、付费锁集或广告解锁。
- 搜索结果页 DPlayer 是否可完整播放，还是短预览。
- 详情页部分剧有播放器、部分无播放器的规则。
