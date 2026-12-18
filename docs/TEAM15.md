# Beta 15 李公堤的夏天

从「去哪里」打开「李公堤 · 夏日取景册」。六个落脚点保留当前季节和时段。以下试玩链接使用夏日白天预设，可在天气菜单恢复原季节和时间。按 R 重置镜头。

## 先逛一圈

[船点铺](https://twogether-lion-play.quickactor2.chatgpt.site/?v=15#summer15) · [写生](https://twogether-lion-play.quickactor2.chatgpt.site/?v=15#artist15) · [柳荫](https://twogether-lion-play.quickactor2.chatgpt.site/?v=15#banks15) · [小馆](https://twogether-lion-play.quickactor2.chatgpt.site/?v=15#supper15) · [金鸡湖](https://twogether-lion-play.quickactor2.chatgpt.site/?v=15#vista15)

![写生](views/art15.jpg)

在月门旁找红帽子的阿绫，帮她决定桥洞里画什么。下次见面，她会提起 Lion 的选择。西岸有垂钓的阿桥伯，南堤有带着麦芽散步的晴子。

![小馆](views/food15.jpg)

到枇杷小馆点店面，选一道家人喜欢的菜。每道菜有两种结局。中途离席能续上刚才的点单，吃过的故事可以翻餐笺重温。每天首次结算奖励 8 金币和该家人 2 点好感。

![柳荫](views/bank15.jpg)

![金鸡湖](views/sky15.jpg)

## 协作与验收

|负责|实现|验收重点|
|---|---|---|
|story|苏式街面、六家店铺、月门|从石拱桥走到茶楼，检查各店招牌、挑檐与门前通道|
|portraits|草坡、荷塘、垂柳和岸石|南堤、东岸植被不拦路|
|fishing|天光、云山、水色与飞燕|昼、暮、夜各有配色|
|inventory|三组居民和小狗|走近交谈，重访有回应|
|design|枇杷小馆与临水露台|从东街走到店门，点击用餐|
|park|四道菜、八则家庭故事和测试|留座恢复、换菜、奖励去重|
|主集成|取景册、石板、树影、镜头、地图、发布|运行 npm run release:prepare|

图为兼容模式渲染。高清版使用额外的天空和水面纹理及着色器，实际观感会随设备、天气和时段变化。此版不改风铃乐园，保留独立分支开发边界。
