# 开发指南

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

## 交付与发布

功能分支只提交源码和对应测试。用 npm test 生成并检查 dist/index.html，在浏览器中测试这个文件。根目录 index.html 是上次发布的成品，开发分支上可能落后于源码。

版本负责人合并功能后在干净工作区运行 npm run release:prepare。它会先运行测试，通过后用本次构建覆盖根目录 index.html。运行 npm run release:check 可重新打包并逐字节比对，发现差异时只报错。检查 git diff 后再提交。两条命令都不会向网站上传文件。

## 容易改错的位置

* 北岸游览在 src/world/causeway.js，水上操控在 src/world/marina.js，摩天轮在 src/activities/wheel.js。地图点击还要检查 src/ui/minimap.js 和 src/core/portals.js。
* 出游车辆在 src/world/west.js，乐园建模和园内导览在 src/world/park.js，新馆小游戏在 src/activities/fair.js。
* 钓鱼在 src/activities/fishing.js，图鉴在 src/ui/atlas.js，物种绘图在 src/ui/specimens.js。修改前检查旧记录读取。
* 对照 tests/north.cjs 验证北岸寻路，tests/routes.cjs 验证任务跨场景，tests/portals.cjs 验证进出门，tests/supper.cjs 验证晚餐与收藏。
