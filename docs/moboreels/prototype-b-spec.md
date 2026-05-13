# Prototype B：内容站式短剧 PWA 规格

Prototype B 参考 MoboReels 的移动端信息架构模式，但保持原创视觉和内容。它用于和第一套 NightDrama 原型对比：A 偏 App 化沉浸短视频，B 偏搜索/题材/详情内播放的内容目录体验。

## 差异化定位

- 品牌：SceneFlow，原创占位数据。
- 体验关键词：搜索优先、题材标签云、详情即播放、长剧集分段选集、纵向推荐列表。
- 商业化：竞品 Web 未观察到，因此 B 原型只保留轻量锁集和通行证页，作为我们自己的产品假设。

## 信息架构

```mermaid
flowchart TD
  A["/variant-b Home"] --> B["Search-first panel"]
  A --> C["Genre Cloud"]
  A --> D["Featured Detail"]
  C --> E["/variant-b/browse"]
  B --> F["/variant-b/search"]
  D --> G["/variant-b/show/[id]"]
  F --> G
  E --> G
  G --> H["Inline Preview"]
  G --> I["Episode Range Tabs"]
  I --> J["/variant-b/watch/[id]"]
  J --> K["Unlock Drawer"]
  K --> L["/variant-b/pass"]
```

## 页面规格

### Home

- 首屏：紧凑品牌栏、搜索框、语言/地区 pill、主推剧情简介、Watch EP1 CTA。
- 中段：Genre cloud，直接暴露题材入口。
- 下段：You may like / New drops 纵向内容列表。
- 对比点：比第一版更少“海报货架”，更多文本和题材密度。

### Browse

- 首屏：All + 多个 genre chips，下面是纵向结果列表。
- 组件：Genre chip、Story row、micro synopsis、episode count。
- 对比点：适合用户已经知道想看“Revenge/Alpha/Fake marriage”等题材。

### Search

- 首屏：搜索框、Trending queries、推荐 mini-series。
- 状态：空搜索、输入过滤、无结果。
- 对比点：把搜索默认态做成内容页，而不是简单空白输入页。

### Show Detail

- 首屏：内嵌竖屏 preview card、标题、当前 EP、标签、长简介。
- Episodes：range tabs，例如 1-24、25-48、49-72；当前 range 下显示 EP 网格。
- 推荐：You may like、Must-watch 两组纵向列表。
- 对比点：详情与播放更接近，减少页面跳转。

### Watch

- 保留独立沉浸播放页，用于真正全屏观看。
- 播放页视觉比第一版更“内容站延展”：顶部显示返回详情，底部显示 EP range 与下一集。
- 锁集抽屉作为自有产品假设，未声称来自 MoboReels。

### Pass

- 轻量通行证页：每日试看、剧集通行证、金币包。
- 文案强调 mock 和透明价格，避免竞品式不透明扣费。

## MVP 清单

### P0

- `/variant-b` 首页、`/variant-b/browse`、`/variant-b/search`、`/variant-b/show/[id]`、`/variant-b/watch/[id]`、`/variant-b/pass`。
- 独立 mock 数据、独立组件、独立截图目录。
- 标签云、纵向推荐列表、详情内 preview、分段选集、锁集抽屉。

### P1

- 搜索历史、本地继续观看、range 内当前集高亮。
- 详情页预览播放状态、分享入口、更多推荐分页。

### P2

- 多语言入口、SEO 详情页模板、广告落地页参数识别。
- 真实视频播放器和服务端内容检索。
