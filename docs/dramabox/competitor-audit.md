# DramaBox 移动端竞品审计

审计日期：2026-05-13  
目标地址：https://www.dramabox.com/  
视口：iPhone 14 近似尺寸，390x844  
截图目录：`docs/research/dramabox/`

## 访问结论

本地移动端访问 `dramabox.com`、`dramaboxapp.com`、`dramaboxdb.com`、`dramaboxen.com`、`dramaboxtv.com` 均返回 CloudFront 403：`The request could not be satisfied`。因此本轮无法直接观察真实移动端页面截图、播放页、登录页、锁集或充值流程。

补充证据来自搜索索引中可见的 DramaBox 页面文本，主要包括：

- `dramabox.com/`：首页包含 `Log in`、首页轮播、`Must-sees`、`Trending`、`Hidden Gems`、`More`。
- `dramabox.com/search`：包含 `Open the DramaBox App for more wonderful short dramas`、`Open`、`Search`、`Home Browse App`、`Log in`。
- `dramabox.com/browse`：包含 `For You Browse Resources`、`Home Browse App`、搜索框、`Log in`、大量题材标签、剧集列表、分页 `1/220`。
- `dramabox.com/download`：下载页包含 `DramaBox - movies and drama`、`DramaBox App`、QR 下载和 App 打开说明。

## 证据索引

| 状态 | 截图/DOM |
| --- | --- |
| 403 首页 | `docs/research/dramabox/dramabox-home.png` / `.json` |
| 403 搜索页 | `docs/research/dramabox/dramabox-search.png` / `.json` |
| 403 Browse | `docs/research/dramabox/dramabox-browse.png` / `.json` |
| 403 App 相关域名 | `docs/research/dramabox/dramaboxapp-home.png`、`dramaboxapp-browse.png` |

## 索引观察矩阵

| 页面/状态 | 可见结构 | 可借鉴模式 | 未观察到/需人工确认 |
| --- | --- | --- | --- |
| 首页 | 顶部登录；Hero 轮播，含剧名、集数、简介、标签、Previous/Next、分页点；下面 Must-sees、Trending、Hidden Gems | 编辑策展首页 + 横向/纵向剧集区块 + 轮播首屏 | 真实视觉、交互动画、是否自动播放 |
| Search | App 打开横幅；搜索框；Home/Browse/App 导航；Login；Footer | App 导流条 + 搜索入口常驻 | 搜索结果状态、热门词、空状态 |
| Browse | For You/Browse/Resources；Home/Browse/App；搜索框；登录；密集题材标签；剧集列表；分页 `1/220` | 超大题材库 + 分页 catalog，适合内容量巨大平台 | 分类选择后的真实 URL/排序/加载 |
| Download/App | App 下载文案、QR 码、手机浏览器打开说明 | Web 作为 App 下载和内容索引入口 | PWA 安装提示、deep link 行为 |
| 登录/充值/锁集 | 未观察到 | 不能作为竞品事实引用 | 需要真实账号和可访问地区复核 |

## 对第三原型的启发

- 首页做“轮播 Hero + 三个编辑栏目”：Must-sees、Trending、Hidden Gems。
- 顶部提供 `For You / Browse / App` 的轻量导航，而不是第一版的强 App 底部导航或第二版的标签云首页。
- Browse 页面做大规模标签条 + 分页式目录，突出“内容库很大”。
- App 页做下载/安装/打开 App/PWA 的说明面板，区别于前两版。
- 搜索入口全局可见，但 Search 页保持轻量。

## 不建议照搬

- 不复制 DramaBox 品牌、剧名、海报、真实文案、分类顺序、价格或专有视觉。
- 不把搜索索引中出现的内容当成当前真实 UI 的完整事实。
- 不在没有观察到的情况下声称其 Web 端有钱包、充值、锁集弹窗或 PWA manifest。
