# Twogether 1.2.0 Beta 11

[本轮开发看板](docs/TEAM11.md) · [上轮分工](docs/TEAM10.md) · [来信剧本](docs/STORY9.md) · [玩法调研与后续提案](docs/DESIGN9.md)

修改 src 下的模块后执行 npm test，发布前将 dist/index.html 同步至根目录 index.html。运行不依赖 CDN。不同网址的浏览器存档彼此独立。

## 运行和验证

安装 Node.js 22 或更新版本，在项目根目录运行以下命令。无需安装依赖。

~~~sh
npm test
~~~

这会先构建 dist/index.html，再做模拟场景测试与模块测试。只想打包时运行 npm run build。打开 dist/index.html 即可运行。默认优先 WebGL 2，手动兼容入口在地址后加 #soft。

开发构建不发布游戏。以后如要发布，静态资源目录仅指向 dist，避免将开发目录、测试文件、用户数据一起上传。不要把浏览器存档、私人照片或服务密钥写入仓库。

## 修改指南

| 需求 | 主要文件 |
| --- | --- |
| 初始加载、模型解压 | src/startup.js 和 src/core/boot.js |
| WebGL 初始化、软件渲染 | src/core/renderer.js 和 src/core/software.js |
| 画质切换、帧率、阴影更新 | src/core/quality.js 和 src/core/performance.js |
| 镜头和帧循环 | src/core/camera.js 和 src/core/frame.js |
| Lion 的动作、日常照料 | src/actors/lion.js 和 src/actors/pet-care.js |
| 家庭成员、邻居、结伴 | src/actors/family.js、town.js、companions.js |
| 客厅、庭院、餐厨、卧室 | src/world 下的 living.js、garden.js、kitchen.js、bedrooms.js |
| 小区、交通与寻路 | src/world/community.js、traffic.js 和 src/core/pathfinding.js |
| 钓鱼、网球、篮球场 | src/activities 下的 fishing.js、tennis.js、basketball.js |
| 任务队列和动作切换 | src/tasks/planner.js 和 actions.js |
| 户型编辑 | src/builder/housing.js |
| 存档与日记 | src/state/save.js 和 journal.js |
| 界面与地图 | src/shell.html、src/ui/style.css 和 minimap.js |

## 模块约定

每个模块只有一个导出函数 registerX(game)。注册阶段仅把本模块的方法加入当前游戏实例，需要操作场景或界面时返回初始化函数。构建器依照 src/modules.json 的顺序先注册所有模块，再按顺序执行初始化，最后调用 boot11。所有跨模块操作通过 game 访问，模块内的私有函数和暂存变量留在函数作用域中。新文件须在清单登记，不能依赖运行时 import 或网络请求。

共享实体仍由主循环调度。新增模块时先在 tests/modules.mjs 检查独立行为，跨场景操作加入 tests/smoke.cjs。替换模型时同时更新解码器的字节数和测试用的 SHA256。vendor 中的三维引擎沿用旧版，勿直接编辑。

## 验收范围

测试使用模拟 DOM 和画布，场景和角色读取实际模型。它不代替真机 WebGL、触控、发热和持续帧率测试。真机测试请在相同设备、画质、方向下分别停留在客厅、庭院和小区，依次测试静止、转动镜头、步行、任务切换。记录启动时间、分辨率、FPS 和运行十分钟后的表现。

## 1.1.1

每秒统计帧率与第 95 百分位帧间隔。连续两秒低于 54 FPS 或帧间隔 P95 超过 26 毫秒时降低一级阴影刷新频率，连续四秒达到 58 FPS 且 P95 不超过 20 毫秒时恢复一级。仅调整 WebGL 阴影刷新间隔，保留画质档位和分辨率。切换场景或隐藏页面后重新采样。

## 1.1.2

src/world/regions.js 管理小区根节点中按 21 单位网格分组的重复静态物件。进场时仍创建原始场景、碰撞与交互数据，保留压缩到浮点数组的变换和颜色。渲染前根据相机视口挂载实例批次，进入和退出分别留 9 和 15 单位的余量。离开时释放实例缓冲，保留共享模型。全景显示全部分区，球体和圆柱使用低面数网格。普通近景保留原模型，拉远后按 36 和 28 单位距离切换远景与近景。分区变化会使阴影缓存失效。

这一步优化场景中的渲染对象数量，不涉及下载分包。单文件仍包含全部资源。人物、车辆、子场景和独立建筑维持原有逻辑。runtime.regionStats 在测试中只统计参与分区的实例。

本次软件渲染对照使用 1280 × 720 原画质，五个位置分别重新进场时与 1.1.1 逐像素一致。连续跳转相同位置时第五处右下区域出现少量差异，仍需在真机核对动态阴影和视口边缘。实际帧率以设备测试为准。

