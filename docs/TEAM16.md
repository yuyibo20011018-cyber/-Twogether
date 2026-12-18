# Beta 16 · 29 幢的智能空间

[打开手机](https://twogether-lion-play.quickactor2.chatgpt.site/?v=16#smart16) · [兼容渲染](https://twogether-lion-play.quickactor2.chatgpt.site/?v=16#soft-smart16)

点右上角「手机」，先选回家，再选观影。看电视、客厅灯和窗帘的变化。晚餐模式下可另点「和家人一起入席」，进入原有家庭晚餐。楼层页根据住宅平面、家人的活动位置和 Lion 坐标绘制，包含独立庭院。

![回家](views/home16.jpg)
![观影](views/movie16.jpg)

以上为游戏软件渲染帧，未叠加手机界面。高清 WebGL 与手机实机尚待验收。

## 可以试的事

* 在联动页设置「升至 28°C」时打开空调。相同条件和设备再次保存会覆盖旧设置。默认在姐姐回家时打开玄关灯。
* 在一楼空闲等待，姐姐在游戏时间 18:20 到家时，Lion 有机会跑去迎接。开帘且光照充足时他会去晒太阳，室温降到 20°C 或更低时会去猫窝。已有活动优先。
* 喂食器可放五份粮。缺粮时 Lion 会找家人，饮水正常。用手机补满即可。
* 本地管家支持「打开电视」「空调调到24度」「家里情况」「补粮」。使用固定中文指令解析，不调用云端模型。
* 温湿度、光照、AQI 和水电均为游戏估算。活跃运行 288 秒结算一日，保存七日历史。未接真实设备，模拟数据不用于真实计费。

## 维护

设备接口在 src/state/smart.js 的 game.smart16，读 metrics，写 apply、scene 和 event。save.js 保留 lionFamily8 原字段，新增 smart16。帧循环驱动 smart-life 和 smart-art，手机与楼层图在 ui/phone 和 ui/twin。npm test 覆盖旧系统和 tests/smart.mjs。乐园沿用主线版本。
