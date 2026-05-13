# 组件清单

本清单服务于设计师拆分组件和前端建立可复用模块。当前原型使用 Next.js App Router、React、lucide-react、CSS 变量和 mock 数据。

## 导航与框架

| 组件 | 用途 | 关键属性/状态 | 当前文件 |
| --- | --- | --- | --- |
| App Shell | 移动端页面容器，控制宽度、安全区和底部导航间距 | `max-width: 480px`、`safe-area-inset-bottom` | `app/globals.css` |
| TopBar | 页面标题、余额入口、搜索入口 | `eyebrow`、`title`、余额 CTA | `components/topbar.tsx` |
| BottomNav | Home/Browse/Search/Library 四个主入口 | `active` 高亮 | `components/bottom-nav.tsx` |
| Player Shell | 播放页全屏容器 | 无底部导航、100dvh | `app/watch/[id]/page.tsx` |

## 内容发现

| 组件 | 用途 | 关键属性/状态 | 当前文件 |
| --- | --- | --- | --- |
| CoverArt | 原创占位封面，不使用竞品素材 | `show.palette`、`show.genre` | `components/show-card.tsx` |
| ShowCard | 双列/横滑剧集卡 | 标题、集数、免费集数 | `components/show-card.tsx` |
| HeroShowCard | 首页主推剧集 | tags、synopsis、Start watching、Details | `components/show-card.tsx` |
| ShowRail | 横向剧集货架 | `title`、`shows` | `components/show-card.tsx` |
| ResultCard | 搜索和继续观看列表项 | 封面、标题、元信息、CTA | `app/search/page.tsx`、`app/library/page.tsx` |
| Chip / SegButton | 分类和排序控件 | active、横向滚动 | CSS class |

## 剧集与播放

| 组件 | 用途 | 关键属性/状态 | 当前文件 |
| --- | --- | --- | --- |
| DetailHero | 详情页首屏 | 标签、标题、简介、播放/追剧 CTA | `app/show/[id]/page.tsx` |
| EpisodeGrid | 选集网格 | 当前、免费、锁定、已解锁 | `app/show/[id]/page.tsx`、`components/sheets.tsx` |
| PlayerStage | 竖屏播放区域 | playing、paused、locked | `app/watch/[id]/page.tsx` |
| PlayerTop | 返回、剧名、集数价格 | episode、price | `app/watch/[id]/page.tsx` |
| ActionRail | 右侧收藏/选集/充值/分享 | icon buttons | `app/watch/[id]/page.tsx` |
| PlayerBottom | 剧集标题、标签、进度 | progress、locked | `app/watch/[id]/page.tsx` |

## 弹层与商业化

| 组件 | 用途 | 关键属性/状态 | 当前文件 |
| --- | --- | --- | --- |
| Sheet | 通用底部抽屉 | `title`、close、dialog semantics | `components/sheets.tsx` |
| EpisodeSheet | 播放页选集 | current、locked callback | `components/sheets.tsx` |
| LockSheet | 锁集与付费提示 | loggedIn、episode、price、balance | `components/sheets.tsx` |
| LoginSheet | 登录提示 | success、guest close | `components/sheets.tsx` |
| PlanCard | 充值/订阅卡 | featured、price、benefits | `app/recharge/page.tsx` |
| InstallPrompt | PWA 安装条 | prompt available、dismissed | `components/pwa-register.tsx` |

## 数据模型

| 模型 | 字段 | 说明 |
| --- | --- | --- |
| Show | `id`、`title`、`genre`、`tags`、`episodes`、`freeEpisodes`、`synopsis`、`palette`、`progressEpisode`、`progressPercent`、`completed`、`trending` | 剧集核心展示数据 |
| Episode | `number`、`title`、`duration` | 单集基础数据 |
| RechargePlan | `id`、`label`、`coins`、`bonus`、`price`、`featured` | 金币包 |
| PassPlan | `label`、`price`、`benefits` | 订阅/通行证 |

## 设计 Token

| Token | 用途 |
| --- | --- |
| `--bg` | 页面背景 |
| `--panel` / `--panel-2` | 面板和抽屉背景 |
| `--text` / `--muted` | 主文本与辅助文本 |
| `--line` | 边框和分割线 |
| `--cyan` | 主 CTA |
| `--rose` | 强提醒/付费辅助 |
| `--gold` | 金币与锁态 |

## 待生产化组件

- Toast：解锁成功、支付失败、收藏成功。
- Skeleton：首屏和列表加载态。
- Real Video Player：真实视频、清晰度、字幕、错误恢复。
- Wallet Ledger：交易、已解锁集数、退款状态。
- iOS Install Guide：Safari 分享菜单指引。
