# Twogether 1.2.0 beta 1

本分支以 f72dc19 为基线，迁入 Claude 在 cfb4365 的场景改动。保留 597608e 的性能调度和地图分区。运行 `npm test` 后使用 dist/index.html。仓库根目录 index.html 属于旧版本，不是本次构建。

## 主要模块

| 范围 | 维护入口 |
| --- | --- |
| 二三楼、楼梯、外墙 | world/kitchen、bedrooms、detail-tools、garden，actors/family、placement 和 ui/hud 维护作息与坐标 |
| 六间店与交易 | world/storefront、activities/travel、tasks/planner、state/marketplace 和 ui/marketplace |
| 道路、车辆、行人 | world/district、vehicles、traffic、shared-assets 和 actors/residents |
| 服饰、商品预览与地图 | actors/outfits、ui/shop-cards、minimap |
| 地图分区、灯光和行走 | world/regions、weather、rooms，core/camera、quality、frame、navigation、bounds 和 pathfinding |
| 乘坐、拍照与钓鱼 | activities/wheel、outings、fishing 及 world/shops |
| 局域网实验 | lan.mjs、actors/peer 和 tests/lan.mjs |

## 测试门槛

每次调整模型后运行 npm test。检查六家店铺的街道入口、店内柜台与后墙，换装及缩略图尺寸恢复，二三楼出发的跑腿任务，摩天轮最高点和中断复位，钓鱼提竿和鱼篓结算，存档回滚及房间交换。自动化测试使用模拟 DOM、实际游戏模型和软件渲染器，路线测试快进部分跳过绘制。此前 HANDOFF.md 提到的四家店入口偏差已经修复。

真机待验收包括手机横竖屏、WebGL 阴影、显存与持续帧率、照片下载、所有动作与服装组合、小波书桌坐姿、两台设备同时游玩。新模型请同时提供碰撞体、交互落点、动作结束及取消后的清理逻辑。集成分支通过试玩后再决定是否发布。

## 邀请与联机

单机 HTML 可以直接传给朋友，文件内嵌全部模型。单机不会发送位置。局域网小试用 Node.js 22 或更新版运行 node lan.mjs，双方用同一可信网络打开终端列出的同一个地址。进入房间会交换临时会话编号、游戏场景、坐标、朝向及打招呼状态。仅两席，超时后释放。双方靠近时可看到带青色标记的同伴。观察其他楼层会显示好友在别处。未实现共用存档、共同任务、多人碰撞、联网经济或跨网邀请。

服务仅供可信局域网测试。使用明文 HTTP，关闭终端即可停止，不做端口转发。未来公网首测优先对比国内朋友实际可达的托管地域，静态下载与房间服务分开验收。上线前增加 HTTPS、短期房间凭证、限频、断线重连和服务端校验。用北京、华南的移动网络与宽带分别验首屏、下载失败率和延迟。未购买或开通任何公网服务。
