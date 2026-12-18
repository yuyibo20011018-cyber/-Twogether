# Beta 17 · 门口的两声铃

[翻手账](https://twogether-lion-play.quickactor2.chatgpt.site/?v=17#book17) · [西岸遇见阿桥伯](https://twogether-lion-play.quickactor2.chatgpt.site/?v=17#bonds17) · [17 幢](https://twogether-lion-play.quickactor2.chatgpt.site/?v=17#visit17) · [钓鱼](https://twogether-lion-play.quickactor2.chatgpt.site/?v=17#fish) · [爸爸的车库](https://twogether-lion-play.quickactor2.chatgpt.site/?v=17#race17)

## 先听一听

进 17 幢，点小禾，选「听听豆包的日常」。下一次登门，她才会告诉你牛乳为什么总停在毯子边。发现双声铃后，从藏品页可直接登门。第二段起再和小禾聊起豆包，可以拿出铃铛。每户每次进门只推进一页。25 户共 75 段，原有对话和近景互动保留。

在西岸找阿桥伯，在月门找阿绫，在南堤找晴子与麦芽。每条故事都要离开对话框，去实地找一件东西。下次重逢时，对方会记得 Lion 做过的选择。

写作参考了 [每日用推车带老狗出门的报道](https://news.tvbs.com.tw/world/963536) 和 [同伴用铃声为视障犬引路的报道](https://news.orvis.com/dogs/bella-and-joy)。游戏人物、对白与事件均为虚构。

## 再去逛逛

底栏点手账，竖屏上方选人，下方查看材料和数量。缺材料可沿西岸寻物，备齐后再点送给家人。手账保留了原空间任务和背包入口。智能手机也可从「更多」打开。

* 小区和湖边步行、钓上鱼、串门、推进湖畔故事均可拾物。每户每天首次拜访可得一件。第一次稀有发现为双声铃，未集齐时最多十二次有效抽取可得一件新稀有藏品。
* 四位家人各有一件委托。初次交付会消耗材料并送一件改装配件。靠近家人安静停留，有机会触发亲密动作和一句私房话。
* 鱼线随受力弯曲。抛投、鱼口、挣扎和起鱼时观察水花。设备提供振动能力时可切换震感，其他设备保留画面和音效。

![鱼线与水花](views/fish17.jpg)

## 爸爸开车，Lion 坐副驾

在独立的 840 米湖畔封闭赛道上和两名车手比赛。原车可以直接试跑，齿轮提高极速，赛车胎改善转弯，弹簧减少压路肩时的减速。自动加速，左右转向，上键冲刺，下键刹车，手机使用屏幕按键。首次完赛另送一件配件。

![金鸡湖计时赛](views/race17.jpg)

## 验证与维护

通过 npm run release:prepare 和 npm run release:check。tests/verify17.cjs 验证旧档、材料、三次登门、双声铃奖励、湖边路线、手账和改装。来喜会走回起点，tests/life.cjs 改为在相同 14 帧窗口记录最大位移，阈值保留 0.25。钓鱼图取自软件渲染器，赛车图来自比赛 Canvas 绘制函数，均非手机实拍。手机触感、布局及高清 WebGL 仍需真机验收。乐园保持原主线。
