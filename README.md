# Twogether · Lion 的小家

**1.2.0 Beta 23 江湖钓行**　[进入游戏](https://twogether-lion-play.quickactor2.chatgpt.site/) · [本版更新](docs/BETA23.md) · [开发指南](docs/DEVELOPMENT.md) · [文档目录](docs/README.md)

[水域图](https://twogether-lion-play.quickactor2.chatgpt.site/#waters23) · [近海礁群](https://twogether-lion-play.quickactor2.chatgpt.site/#sea23) · [洄水湾](https://twogether-lion-play.quickactor2.chatgpt.site/#bay23) · [黑坑称重](https://twogether-lion-play.quickactor2.chatgpt.site/#pit23) · [小王渔具](https://twogether-lion-play.quickactor2.chatgpt.site/#shop23)

[近看荷花](https://twogether-lion-play.quickactor2.chatgpt.site/#lotus22) · [走上石拱桥](https://twogether-lion-play.quickactor2.chatgpt.site/#walk22) · [第一人称抛竿](https://twogether-lion-play.quickactor2.chatgpt.site/#bridge22) · [直接钓第一竿](https://twogether-lion-play.quickactor2.chatgpt.site/#fish) · [选钓位](https://twogether-lion-play.quickactor2.chatgpt.site/#spots21) · [庭院鱼塘](https://twogether-lion-play.quickactor2.chatgpt.site/#pond21) · [好友比鱼](https://twogether-lion-play.quickactor2.chatgpt.site/#compare20)

从白猫首页创建自己的房间，走进 3D 小家、去金鸡湖收集贝壳、邀请朋友异步串门，或在 29 幢照顾 Lion，沿湖走到北岸，或跟家人开车去西郊风铃乐园。在线版沿用原站访问权限。离线试玩可下载根目录的 [index.html](index.html)，用浏览器打开。存档保存在当前浏览器，不同站点之间独立。

## 正在交接

|负责人|工作范围|状态|
|---|---|---|
|Claude|[风铃乐园总体重建](CLAUDE.md)，入口街、中央钟塔、环路、湖湾及园内导览|独立分支，待后续优化|
|Codex|金鸡湖、六间小店、剧情、存档和发布|负责集成|

从最新 main 开始新任务。dev 和旧 Beta 分支仅供回查。提交功能时提 PR 到 main，保留根目录成品给集成时统一更新。

## 本地开发

使用 Node.js 22 或更高版本，无需安装依赖。在仓库根目录运行 `npm test`，然后打开 `dist/index.html`。只构建可运行 `npm run build`。

|想做什么|从这里开始|
|---|---|
|改角色、场景、玩法|[src](src) 和 [模块清单](src/modules.json)|
|查素材及三维引擎|[assets](assets) 和 [vendor](vendor)|
|验证行为|[tests](tests)|
|核对发布成品|运行 `npm run release:check`，详见[交付与发布](docs/DEVELOPMENT.md#交付与发布)|

开发时编辑 src，构建器会生成单文件。请勿直接在两个 HTML 成品中开发。
