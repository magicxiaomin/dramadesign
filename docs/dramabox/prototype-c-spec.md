# Variant C：DramaBox 启发的第三套原型规格

Variant C 用于和前两套做设计对比：

- Prototype A：App 化沉浸播放、底部导航、横向剧集货架。
- Prototype B：MoboReels 式搜索优先、详情内播放、题材标签云。
- Prototype C：DramaBox 启发的“编辑轮播 + 大 catalog + App/PWA 导流”体验。

## 产品代号

BoxStage，原创短剧 PWA 原型。所有内容、视觉、标题、标签、价格均为 mock，不使用 DramaBox 素材。

## 信息架构

```mermaid
flowchart TD
  A["/variant-c For You"] --> B["Hero Carousel"]
  A --> C["Must-sees"]
  A --> D["Trending"]
  A --> E["Hidden Gems"]
  A --> F["/variant-c/browse"]
  A --> G["/variant-c/search"]
  A --> H["/variant-c/app"]
  F --> I["Category + Pagination"]
  C --> J["/variant-c/show/[id]"]
  D --> J
  E --> J
  J --> K["/variant-c/watch/[id]"]
  K --> L["Episode Drawer / Unlock"]
```

## 页面规格

### For You 首页

- 顶部：品牌、搜索、登录入口。
- 次级导航：For You / Browse / App。
- App/PWA 打开条：提示“保存到主屏幕继续观看”，CTA 指向 App 页。
- Hero 轮播：3 个原创故事，显示集数、短简介、标签、分页点、Previous/Next。
- 内容区：Must-sees、Trending、Hidden Gems，每区 4-6 个剧集卡。

### Browse

- 顶部保留次级导航和搜索。
- 密集分类 chips：All、Werewolves、Popular、Revenge、Secret Identity、CEO、Billionaire、Family、Time Travel 等。
- 列表：每项显示集数、标题、2-3 个标签、简短 hook。
- 分页：显示 `1 / N`，Prev/Next，模拟 catalog 翻页。

### Search

- 搜索框、推荐关键词、结果列表。
- 空状态展示“try title, actor, trope”。
- 保留回到 For You 的轻入口。

### Show Detail

- 详情页突出剧名、集数、标签、简介。
- 选集预览以 `EP 1-12` 网格展示，锁集显示金色角标。
- CTA：Start watching、Add to list。

### Watch

- 竖屏播放页保留沉浸体验。
- 顶部返回，底部显示当前剧名、集数、下一集提示。
- 锁集抽屉为自有产品假设，展示透明价格、登录/通行证入口。

### App/PWA

- 区分竞品 App 导流和我们自有 PWA 安装。
- 展示二维码占位、Install PWA、Continue in browser 三个路径。

## MVP 清单

### P0

- `/variant-c`、`/variant-c/browse`、`/variant-c/search`、`/variant-c/app`、`/variant-c/show/[id]`、`/variant-c/watch/[id]`。
- Hero 轮播、编辑栏目、Browse 分类分页、搜索、详情、播放、锁集抽屉。
- 独立 mock 数据、组件、验收截图目录。

### P1

- 轮播手势滑动、保存到列表、登录弹窗、最近观看。
- 分页和分类状态进入 URL。

### P2

- 真正的 PWA 安装引导、App deep link、服务端 catalog 搜索。
