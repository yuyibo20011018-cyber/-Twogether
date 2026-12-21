# Beta 22.1 李公堤赏荷与桥上垂钓

[近看荷花](https://twogether-lion-play.quickactor2.chatgpt.site/#lotus22) · [从桥中央出发](https://twogether-lion-play.quickactor2.chatgpt.site/#walk22) · [桥边抛竿](https://twogether-lion-play.quickactor2.chatgpt.site/#bridge22) · [李公堤](https://twogether-lion-play.quickactor2.chatgpt.site/#causeway22) · [柳堤](https://twogether-lion-play.quickactor2.chatgpt.site/#willow22) · [湖心亭](https://twogether-lion-play.quickactor2.chatgpt.site/#pavilion22)

## 怎么玩

李公堤南岸可近看荷花。第一人称行走时滚动鼠标滚轮或双指缩放，拖动环顾。点「跟随视角」或按 C 恢复原视野。

走上石拱桥时自动切换到第一人称。拖动画面环顾，用方向键或 WASD 移动，也可以点脚下的路。点「走到桥边钓鱼」沿桥走到栏杆边。在已经可以抛竿的地方，选择「在这里钓」。日常自由行走可点视角按钮或按 C 切换跟随与第一人称。R 回到跟随镜头。俯瞰地图、剧情和专门的小游戏沿用各自镜头。

抛竿前可以拖动上方天空或按住鼠标右键环顾，松开回到鱼漂。按住水面或空格蓄力，左右滑动或按 A 和 D 调落点，白针进入绿色区间后松开。鱼漂下沉时提竿，收线留意张力，鱼冲刺时反向压竿。拉近看漂会缩小视野角度。鱼获上岸后，水平和竖直拖动都能查看细节。

上面的湖畔直达链接以模拟晴朗夏日开场，不覆盖存档中的天气。普通入口和 [常规垂钓](https://twogether-lion-play.quickactor2.chatgpt.site/#fish) 保留游戏时间和天气。可以从 [兼容模式](https://twogether-lion-play.quickactor2.chatgpt.site/#soft-bridge22) 使用软件渲染，或把离线版文件名后的片段设为同样的值。不同浏览器和不同网站的本地存档各自独立。

## 维护说明

* src/world/lotus22.js 在湖岸按距离切换三档网格，近处可见卷边、分支叶脉、叶上水珠、多层花瓣与花蕊。庭院鱼塘复用中档模型。src/world/reed22.js 生成芦苇丛。
* src/core/lens22.js 为当前场景提供透视镜头。世界拾取、门标、场景分块和手动行走方向使用当前镜头。绘制结束恢复原相机，保留地图和专用机位。桥面点选按弧形高度求交，导览牌移到侧栏。双桥听水的交互目标保留在桥中央。
* src/world/fishing-bank21.js 使用原有地形和碰撞计算朝向、桥高、可抛距离。保留八个推荐点以及沿岸自由选点。桥上的鱼线和鱼钩按同一个坐标系旋转。src/world/shore21.js 仅处理环顾手势，已移除旧的绘制背景。只有鱼获检查使用独立展示场景。
* src/world/water22.js 按视角计算云、波纹和倒影。WebGL 使用低分辨率反射相机，负载高时降低分辨率和反射刷新频率。软件路径用可见物体的深度重投影，画外倒影会消失，远处细波可能有像素感。湖岸、桥、楼群、帆船和植被使用立体几何。道路、石材及木质表面使用本地生成的材质细节。
* src/activities/rod22.js 维护猫爪、卷线器、分段竿、导环、鱼线和浮漂。鱼获复用改进后的 18 种模型。原有鱼塘、比鱼、拆家、住宅和城市场景保留。无新增在线服务或存档迁移。

## 验证与边界

运行 npm run release:prepare 和 npm run release:check。tests/bank21.cjs 覆盖上桥、到栏杆、收竿、八个钓位、两种画幅、两档焦距和落点投影。tests/fishing21.cjs 覆盖环顾与抛竿互斥、提竿、压竿、鱼获和存档。浏览器预览验收包括桥上行走、走到桥边、李公堤、变焦与实际抛竿，另以 390 × 844 和 812 × 375 的视口查看软件模式。

这是实时三维场景。旧建筑、人物和植被仍有风格化造型。云端浏览器运行 WebGL 时桥面曾低于 1 FPS。通过功能验证不代表通过性能验收，实际手机和普通笔记本还需测帧率与触控。移动端优先测试横屏，关注大幅转向时的倒影延迟和细线可读性。
