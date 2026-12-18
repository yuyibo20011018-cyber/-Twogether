# Beta 13 · 金鸡湖与六间小店

[读故事](https://twogether-lion-play.quickactor2.chatgpt.site/?album=13#album) · [逛六间小店](https://twogether-lion-play.quickactor2.chatgpt.site/?quay=13#quay) · [看湖](https://twogether-lion-play.quickactor2.chatgpt.site/?north=13#north)

![黄昏，北岸软件渲染](views/shore13.jpg)

## 本轮分工与结果

|小组|交付|代码|
|---|---|---|
|临街建筑|六栋门面、窗内陈列、牌匾，调整绣坊入口|[廊桥与街巷](../src/world/causeway.js)|
|湖景|东方之门轮廓、帆船、色带模拟倒影和日落|[金鸡湖](../src/world/jinji.js)|
|室内与人物|六家店的内景、店员和柜台|[室内](../src/world/quay-rooms.js)|
|手作玩法|三杯注水、穿针、按样制作船点|[手作](../src/activities/quay-games.js)|
|文化玩法|补诗、弹奏、取景留影|[文化体验](../src/activities/quay-culture.js)|
|编剧|五幕故事，两条分支和两个结局|[剧本和后续提案](LAKE13.md) · [故事逻辑](../src/world/lake-story.js)|
|整合|进出门、手作册、每日结算和家庭晚餐|[小店](../src/world/quay.js) · [晚餐](../src/world/dinner.js)|

![店铺建模测试，依次为茶楼、绣坊、船点铺、书屋、评弹馆、照相馆](views/shops13.jpg)

## 如何玩

在「去哪里」选「相册里少了谁」，到花窗书屋点柜台，拼好诗后收下诗笺，再翻开故事。玩家也可自由逛店，先完成的项目会留下记录。手作册在背包的纪念分类里。每店每日首次完成奖励 6 金币，每个结局首次入册奖励 12 金币。

## 验证说明

npm run release:prepare 通过。北岸 14 个节点间的 182 条有向路线及六间室内的进出路径已测试。商铺集成测试用回调模拟小游戏成功，另有两条故事线的跨日恢复和结算测试。浏览器实玩覆盖书屋补诗、奖励和选线索。截图为软件渲染，实际时段和天气影响画面。未在实体手机上验证。西郊乐园仍由独立分支负责。
