# PWA 要求

## 必备能力

- Manifest：`public/manifest.webmanifest`，包含 `name`、`short_name`、`description`、`start_url`、`scope`、`display`、`orientation`、`background_color`、`theme_color`、icons。
- Service Worker：`public/sw.js`，缓存 App Shell、manifest、icon，并对同源 GET 请求做网络优先、缓存兜底。
- 注册逻辑：`components/pwa-register.tsx` 在客户端注册 service worker 并捕获安装事件。
- 移动首屏：`viewport-fit=cover`，支持安全区。
- 暗色主题：`color-scheme: dark`，theme color 与背景一致。

## 安装提示

- Chromium/Android：监听 `beforeinstallprompt`，展示自定义底部条。
- iOS Safari：生产环境需要手动安装指引，因为不会触发 `beforeinstallprompt`。
- 已安装、已关闭、播放中三种状态不得重复打扰。
- 建议触发时机：看完 2 集、收藏 1 部剧、第二次访问、充值成功后。

## 离线与弱网

- App Shell 可离线打开。
- Library 和最近播放记录应使用本地存储兜底。
- 视频真实接入后不建议默认缓存完整视频；只缓存元数据、封面和短期播放进度。
- 弱网状态显示重试，不把网络失败误判为锁集。

## 数据与隐私

- 游客状态允许本地 UID 或匿名 session，但登录前不得声称跨设备同步。
- 购买、订阅、交易记录需要服务端权威状态。
- 安装提示和登录提示的关闭状态可存在本地。
- 支付和订阅页必须展示条款、自动续费、取消路径、本地货币和税费。

## 验收清单

- Lighthouse PWA 基础项通过：manifest 可读、service worker 已注册、HTTPS 环境可安装。
- Android Chrome 可出现安装条。
- iOS Safari 可看到手动安装指引。
- 离线刷新首页不白屏。
- 播放页锁集、登录、充值流程在 standalone 模式下不丢失返回路径。
- 安全区内底部导航、安装条、锁集抽屉不遮挡。

## 与竞品观察的差异化要求

- 竞品本轮未观察到 Web manifest；我们的 PWA 必须提供完整 manifest。
- 竞品剧集页有 App 打开横幅；我们的安装提示应服务 PWA 安装，不导流到第三方 App。
- 竞品商业化页展示 VIP 与金币双轨；我们的原型可保留双轨，但价格、权益和文案必须原创。
