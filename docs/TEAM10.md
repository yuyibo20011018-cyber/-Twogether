# Lion 的一天 · Beta 10 开发看板

2026 年 12 月 18 日 · 本次交付快照 · 六个模块已合入，整包测试通过

| Agent | 开发 | 验收记录 | 试玩 |
| --- | --- | --- | --- |
| Inventory | ✅ [活动面板](../src/tasks/planner.js) | 10 个地点分组，单次启动与多项安排分开，实测保留原有清单 | [活动卡](https://twogether-lion-play.quickactor2.chatgpt.site/?plan=10#plan) |
| Fishing | ✅ [搏鱼与环境](../src/activities/fishing.js) | 三个钓点，18 个模型，手动上岸、提早、断线、松线通过 | [钓鱼](https://twogether-lion-play.quickactor2.chatgpt.site/?fish=10#fish) |
| Park | ✅ [插画](../src/ui/specimens.js) | 18 幅 SVG，鱼、虾、蟹和鳗鲡，检查缩略图及大图 | [插画卡](https://twogether-lion-play.quickactor2.chatgpt.site/?art=10#atlas) |
| Design | ✅ [渔获图鉴](../src/ui/atlas.js) | 按水域和体型筛选，试过从深潭卡片发起旅程 | [图鉴](https://twogether-lion-play.quickactor2.chatgpt.site/?atlas=10#atlas) |
| Story | ✅ [小区巧遇](../src/world/encounters.js) | 10 件巧遇，20 条路线做过独立模拟，浏览器跑通花坛救援认人分支 | [巧遇](https://twogether-lion-play.quickactor2.chatgpt.site/?chance=10#chance) |
| Portraits | ✅ [团圆晚餐](../src/world/dinner.js) | 家庭对话两条主线，浏览器试过全家福分支、切换景别与离席 | [晚餐](https://twogether-lion-play.quickactor2.chatgpt.site/?dinner=10#dinner) |
| 主程 | ✅ [晚间邀请](../src/world/evening.js)、[图鉴成就](../src/state/journal.js)、[组合测试](../tests/supper.cjs) | 修复单次活动混入已保存清单、鱼影显示延迟和晚餐模块在测试环境的加载问题 | [回家](https://twogether-lion-play.quickactor2.chatgpt.site/?v=10) |

## 如何试玩

选“湖畔栈道”，打开渔获图鉴，挑一种喜欢的水产，按推荐地点去钓。等到浮漂进入绿色区域提竿，鱼冲刺时适当松线，等力道缓下来再收。每处收集六种可得一枚成就，集齐十八种可得“小小博物家”。卖鱼不清除已发现的图鉴。

开启故事后，在小区自由走动约 24 秒会收到第一次邀请，点开后选带路或找线索。可在巧遇中关闭随机提示。场景含失窃挎包、调解抢球、纸箱奶猫、火情疏散、滚落的番茄、信件、排练、风筝、雨鞋和麻雀。

游戏时间 18:00 至 21:30 之间，回家空闲片刻会收到晚餐邀请。也可随时从 29 幢的卡片进入晚餐，和家人约钓或玩全家福剧情。全家福属于剧情选项，不导出照片。

## 验证范围

执行 npm test 重建 dist 并验证。浏览器使用软件渲染，未覆盖所有手机、GPU 和每种天气下的 20 条实景路线。看板是版本记录，游戏地址沿用原站点访问权限。
