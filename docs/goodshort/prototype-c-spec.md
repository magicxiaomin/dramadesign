# Variant C：GoodShort 启发原型规格

Variant C 使用 GoodShort 的可访问移动端模式做抽象：搜索入口、Discover/Following/Browse/Resources 导航、Top Up 促销条、Most Trending 长列表、分类目录、全集分页和内容资源页。所有视觉与内容均原创。

## 产品代号

ShortLane，原创短剧 PWA 原型。

## 差异化对比

- Prototype A：沉浸短视频 App，底部导航和横向货架。
- Prototype B：MoboReels 式搜索优先、题材云、详情内预览。
- Prototype C：GoodShort 式 SEO/目录体验，商业化条明显，Resources 和 Browse 更重要。

## 信息架构

```mermaid
flowchart TD
  A["/variant-c Discover"] --> B["Top up promo"]
  A --> C["Most Trending list"]
  A --> D["/variant-c/search"]
  A --> E["/variant-c/browse"]
  A --> F["/variant-c/resources"]
  A --> G["/variant-c/following"]
  C --> H["/variant-c/show/[id]"]
  E --> H
  H --> I["/variant-c/episodes/[id]"]
  I --> J["/variant-c/watch/[id]"]
  G --> K["Login sheet"]
  B --> L["/variant-c/top-up"]
```

## 页面规格

### Discover 首页

- 顶部搜索入口、主导航 Discover/Following/Browse/Resources、语言 pill。
- Top Up 促销条：强调 Web 充值价值，但价格和权益为原创。
- Most Trending：纵向剧集列表，每项包含标题、标签、简短 hook、热度。
- More 入口进入 Trending channel 或 Browse。

### Search

- 搜索框。
- Trending titles：热门剧名 chips。
- You may also like：推荐剧列表。
- Trending keywords：密集关键词。

### Browse

- App/PWA 打开条。
- 分类 tabs：Fantasy、Urban、Romance、Thriller、Superpower、Ancient、Suspense。
- 排序 tabs：Popular、Recommended、Updated。
- 分类说明、列表、Previous/Next、Related Tags、Hot Searches。

### Show Detail

- 面包屑、标题、分类、热度/收藏、简介、标签、总集数、语言、分享。
- CTA：Add to following、Watch episode、Episodes。
- 未登录点击 Add to following 触发登录弹窗。

### Episodes

- 展示 EP 1-24、Previous/Next。
- EP 1-4 免费，后续进入锁集或 App/PWA 引导。

### Watch

- 竖屏播放体验，锁集抽屉为自有产品假设。
- 保留 “Watch in app/PWA” 辅助入口，但不复制竞品文案。

### Top Up

- 展示“Web bonus”概念，mock coin packs。
- 明确标注生产需显示本地价格、税费、权益和退款/取消路径。

### Resources

- 文章列表，用于内容营销和 SEO。
- 每项包含日期、题材、标题、作者。

## MVP 清单

### P0

- `/variant-c`、`/variant-c/search`、`/variant-c/browse`、`/variant-c/resources`、`/variant-c/following`、`/variant-c/top-up`、`/variant-c/show/[id]`、`/variant-c/episodes/[id]`、`/variant-c/watch/[id]`。
- 独立 mock 数据、组件、样式命名空间。
- Top Up 条、Most Trending、分类排序、全集分页、登录弹窗、锁集抽屉。

### P1

- 搜索历史、分类/排序写入 URL、Following 本地状态。
- Resources 文章详情页。

### P2

- 真实充值、真实视频、App deep link、PWA 安装分流。
