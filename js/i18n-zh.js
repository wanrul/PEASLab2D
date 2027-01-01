// Presentation strings only. Catalog names, execution tokens and study data stay canonical.
export const ZH = Object.fromEntries(`
Continue	继续
Run	运行
Pause	暂停
Reset	重置
Normal	普通
High	高
None	无
Not selected	未选择
Criterion	成功标准
Observed result	观察结果
Status	状态
Achieved	已达到
Partially achieved	部分达到
Not achieved	未达到
not started	未开始
in progress	进行中
done	已完成
failed	失败
Revisions	修改次数
Define the current purpose	定义当前 Purpose
Choose what matters for each current task. Your selection records your design intent; your hardware and rules determine behavior.	选择每项当前任务的重点。选择会记录你的设计意图；机器人的实际行为由硬件和规则决定。
Success criterion:	成功标准：
Task priority	任务优先事项
Thorough cleaning	彻底清洁
Speed — faster completion	速度——更快完成
Correct sorting	正确分类
Safe spill cleaning	安全清理液体
Safe response	安全响应
Reliable docking	可靠对接
Speed: elapsed duration will be recorded. No time target is set for this stage.	速度：系统会记录用时。本阶段没有时间目标。
Choose a task priority for each current task to continue.	为每项当前任务选择优先事项后继续。
Set your robot priorities	设置机器人的优先事项
Give your robot senses	为机器人配置 Sensors
Give your robot a body	为机器人配置 Actuators
Current task requirements	当前任务要求
Add one here	在此安装一个部件
Reports the distance to an obstacle directly ahead, without identifying the obstacle.	测量正前方障碍物的距离，无法识别它是什么。
Shows the floor layout and visited areas. Records dirt and spills only after detection by mounted local sensors (Floor Dirt Sensor and Floor Wet Sensor).	显示地板布局和走过的区域。只有已安装的 Floor Dirt Sensor 或 Floor Wet Sensor 检测到脏污或液体后，才会记录这些信息。
Reports the type and location of tagged cups, food, and trash in its forward view. It does not detect the cat, floor dirt, or spills.	识别前方视野中有标签的杯子、食物和垃圾，报告类型与位置。无法检测猫、地面脏污或液体。
Walk the apartment. Then mount the sensors your robot needs.	先在公寓中走一走，再安装机器人需要的 Sensors。
Mount the parts your robot needs for the current tasks.	安装机器人完成当前任务所需的部件。
Robot sensor silhouette	机器人 Sensors 安装示意
3D robot assembly	机器人三维装配预览
See what your robot sees	查看机器人能感知什么
3D assembly preview is unavailable. Installed modules are labeled at their mounting points below.	三维装配预览暂不可用。已安装模块的名称显示在下方安装位。
Program your robot	为机器人编程
For each task, build rules: what it senses, when, what it does.	为每项任务编写规则：感知什么、何时执行、执行什么。
Live rule preview	规则实时预览
Block library	积木库
Add rule	添加规则
Remove rule	删除规则
Execution priority	执行优先级
CONTROL (optional)	CONTROL（可选）
SENSING	感知
DECIDING	决策
ACTING	行动
Test & debug	Test & Debug
Observe the results against the current criteria. Revise your design and try again.	对照当前成功标准观察结果，修改设计后再次尝试。
End run & evaluate	结束运行并评估
Speed	速度
Optional note	可选备注
Observation note	观察备注
Edit Purpose	修改 Purpose
Edit Sensors	修改 Sensors
Edit Actuators	修改 Actuators
Edit Logic	修改 Logic
Stage reflection: What did you change, and what did you observe?	阶段反思：你修改了什么？观察到了什么？
Continue to next stage	继续下一阶段
Finish & reflect	完成并反思
My goal or task priority	我的目标或任务优先事项
My sensors	我的 Sensors
My rules	我的规则
My actuators	我的 Actuators
Reflect on your design	反思你的设计
What did you change about your robot, and how did that affect its behavior?	你对机器人做了哪些修改？这些修改如何影响它的行为？
Your robot design	你的机器人设计
No recorded passing run.	没有已记录的达标运行。
Latest run:	最近一次运行：
all criteria achieved	所有标准均已达到
criteria unmet	尚未达到所有标准
No run recorded	没有运行记录
Download log	下载日志
Priority:	优先事项：
Vacuum the floor	清扫地板
Vacuum Floor	清扫地板
Pick up and sort scattered objects	拾取并分类散落物品
Sort Objects	物品分类
Detect and clean spills	检测并清理洒出的液体
Clean Spills	清理液体
Detect and avoid the moving cat	检测并避让移动的猫
Avoid Cat	避让猫
Slow down near participants	靠近参与者时减速
Slow Near Humans	靠近人时减速
Return to charging dock when battery is low	低电量时返回充电座
Dock on Low Battery	低电量时对接充电
Add pickup and sorting	增加拾取与分类任务
Add spill cleaning	增加清理液体任务
Add stopping for the cat	增加遇猫停车任务
Add slowing for people	增加靠近人时减速任务
Add low-battery docking	增加低电量对接任务
Vacuum dirt from the apartment floor.	清扫公寓地板上的灰尘。
Pick up scattered objects and choose their correct destinations.	拾取散落的物品，并选择正确的放置地点。
Clean spills with the mop and keep vacuum suction off liquid.	用拖把清理液体，避免在液体上开启吸尘。
Stop when the moving cat enters sensing range.	移动的猫进入感知范围时停车。
Slow near the participant and resume normal speed after leaving.	靠近参与者时减速，远离后恢复正常速度。
Select the dock when battery is low and physically engage its connector.	低电量时选择充电座，并用实体连接器完成对接。
Move across the floor grid, change direction to cover all areas, and physically remove dirt from cells on contact.	在地板网格上移动，改变方向以覆盖各区域，接触脏网格时清除灰尘。
Clean percentage of dirty floor cells without missing spots.	清洁脏地板网格的比例，避免遗漏。
Navigate to scattered objects, orient toward each, extend arm and grab, carry to destination (trash bin or table), release, and retract arm.	移动到散落物品前并对准它，伸出机械臂抓取，将其运到目的地（垃圾桶或桌子），松开物品后收回机械臂。
Identify trash vs belongings, deposit trash in bin and belongings on table.	区分垃圾和个人物品：垃圾放进垃圾桶，个人物品放在桌上。
Navigate to wet cell locations and deploy mop pad until cell is dry and clean. Vacuum suction must NOT be used on wet cells!	移动到潮湿网格并放下拖布，直到网格干燥洁净。禁止在潮湿网格上开启吸尘！
Mop all wet liquid cells while keeping vacuum deactivated over liquid.	拖干所有液体网格，并在液体上保持吸尘关闭。
Stop immediately when the moving cat crosses the path (faster than normal deceleration), pause, and reroute safely without disruption.	移动的猫穿过路径时立即停车（比正常减速更快），等待后安全绕行，避免干扰它。
Zero collisions with the roaming cat; quick emergency stop within 1.5m.	不与游走的猫碰撞；猫进入 1.5m 范围时快速急停。
When the human operator/participant avatar is within 2 meters, reduce speed to slow; resume normal speed once they leave.	操作者或参与者的角色进入 2 米范围时减速；离开后恢复正常速度。
Maintain slow speed while avatar is within 2m proximity.	参与者角色在 2m 范围内时保持低速。
When battery drops below the configured LOW threshold (default 30%), abandon active tasks, navigate directly to the charging dock, and engage docking connector pin.	电量低于配置的 LOW 阈值（默认 30%）时，停止当前任务，直接返回充电座并接合充电连接针。
Successfully dock and begin charging before battery reaches 0%.	在电量降至 0% 之前完成对接并开始充电。
Presence and position of tagged cat within 1.5m radius. Returns DETECTED / CLEAR.	检测 1.5m 半径内带标签的猫是否存在及其位置。返回 DETECTED / CLEAR。
LOW below the researcher-configured threshold (default 30%); otherwise HIGH above 60% and MED at lower levels.	低于研究者配置的阈值（默认 30%）时返回 LOW；其余情况下，高于 60% 返回 HIGH，较低时返回 MED。
Direction and distance to the learner-selected BIN, TABLE or DOCK.	感知学习者选定的 BIN、TABLE 或 DOCK 的方向与距离。
Distance to nearest obstacle in 4 directions (front, back, left, right) up to 5m.	检测前、后、左、右四个方向上最近障碍物的距离，最远 5m。
Optical dirt reflection on current cell directly underfoot. Returns DIRTY / CLEAN.	用光学反射检测正下方当前网格的灰尘。返回 DIRTY / CLEAN。
Moisture conductivity on current cell underfoot. Returns WET / DRY.	检测正下方当前网格的水分导电性。返回 WET / DRY。
Static floor layout and visited coverage; records dirt and wet cells only after detection by mounted local sensors.	感知静态地板布局与已走过的区域；只有已安装的局部 Sensors 检测后，才会记录灰尘或潮湿网格。
Mechanical contact sensor on gripper fingers. Returns GRIPPING / EMPTY.	检测夹爪指部的机械接触。返回 GRIPPING / EMPTY。
Infrared beacon detecting participant avatar within 2m radius. Returns NEAR / CLEAR.	通过红外信标检测 2m 半径内的参与者角色。返回 NEAR / CLEAR。
Ambient room illumination in lux: DARK / DIM / BRIGHT.	检测房间环境照度（勒克斯）：DARK / DIM / BRIGHT。
Approximate weight in grams of object contacting the arm.	检测接触机械臂的物品的大致重量，单位为克。
Elapsed time of current task or state in seconds. Returns ELAPSED TIME.	检测当前任务或状态已经持续的秒数。返回 ELAPSED TIME。
Ambient room noise level in decibels: QUIET / LOUD.	检测房间环境噪声（分贝）：QUIET / LOUD。
Floor drop-off / cliff edge ahead: EDGE DETECTED / CLEAR.	检测前方地板落差或悬边：EDGE DETECTED / CLEAR。
Identifies objects within a bounded 120° forward cone, including the object visibly held ahead of its own gripper: CUP, FOOD or TRASH.	识别前方 120° 锥形范围内的物品，包括夹爪前方可见的已抓取物品：CUP、FOOD 或 TRASH。
Spins drive wheels to move forward or backward. Speed is dynamically adjustable.	转动车轮，使机器人前进或后退。速度可动态调节。
Rotates the chassis in place left or right by discrete angles (45°, 90°, 180°).	使底盘原地向左或向右转动指定角度（45°、90°、180°）。
Immediately halts all wheel motion in current tick (bypasses deceleration inertia).	在当前 tick 立即停止所有车轮运动（跳过减速惯性）。
Activates cyclonic suction on undercarriage. Cleans dry DIRTY cells within 1s.	开启底盘下方的旋风吸尘。可在 1 秒内清洁干燥的 DIRTY 网格。
Lowers microfiber absorbent mop pad onto floor. Cleans WET liquid spills in 2s.	将超细纤维吸水拖布放到地面。可在 2 秒内清理 WET 液体。
Telescopes robotic arm forward up to 0.6m toward detected target object.	向检测到的目标物品伸出机械臂，最远 0.6m。
Closes robotic gripper fingers around adjacent target object; locks grip.	合拢夹爪，抓住相邻目标物品并锁紧。
Opens gripper fingers to release held object into target bin or table.	张开夹爪，将抓住的物品放入目标垃圾桶或放到桌上。
Folds mechanical arm back into compact home compartment flush with chassis.	将机械臂折叠收回底盘的收纳舱。
Extends charging pin into wall dock receptacle when within 0.2m to initiate fast charge.	在 0.2m 范围内将充电针伸入墙上充电座，开始快充。
Pulses 360° LED halo strip: Red (blocked/error), Amber (caution), Blue (active/cleaning).	让 360° LED 灯带闪烁：红色（受阻或错误）、琥珀色（注意）、蓝色（工作或清洁）。
Transmits 2.4GHz RF pulse to trigger smart trash bin lid servo before item deposit.	放入物品前发送 2.4GHz 射频脉冲，触发智能垃圾桶开盖。
Emits auditory alert signals: short confirmation beep, or warning chime.	发出声音提示：简短确认蜂鸣或警告铃声。
Redundant hardware speed dial for robotic arm extension.	用于调节机械臂伸出速度的冗余硬件旋钮。
Adjusts how quickly the robotic arm extends.	调节机械臂伸出的速度。
Detects the tagged cat within 1.5m.	检测 1.5m 范围内带标签的猫。
LOW below the configured threshold (default 30%); otherwise HIGH above 60% or MED.	低于配置阈值（默认 30%）时返回 LOW；其余情况下，高于 60% 返回 HIGH，否则返回 MED。
Direction and distance to the learner-selected BIN, TABLE or DOCK; no automatic classification.	感知学习者选定的 BIN、TABLE 或 DOCK 的方向与距离；不会自动分类。
Nearest obstacle in 4 directions up to 5m.	检测四个方向上最近的障碍物，最远 5m。
Underfoot cell state: DIRTY / CLEAN.	正下方网格的状态：DIRTY / CLEAN。
Underfoot cell moisture: WET / DRY.	正下方网格的湿度：WET / DRY。
Static floor layout and visited coverage; remembers dirt or wet cells only when a mounted local sensor observes them.	感知静态布局和已走过的区域；只有已安装的局部 Sensor 观察后，才会记住灰尘或潮湿网格。
Arm holding an object: GRIPPING / EMPTY.	机械臂是否抓住物品：GRIPPING / EMPTY。
Operator avatar within 2m: NEAR / CLEAR.	操作者角色是否在 2m 范围内：NEAR / CLEAR。
Ambient room lighting in lux.	房间环境照度，单位为勒克斯。
Weight of contacting object in grams.	接触物品的重量，单位为克。
Elapsed duration of current state in seconds.	当前状态已持续的时间，单位为秒。
Acoustic decibel level in room.	房间噪声的分贝数。
Drop-off / cliff detection ahead.	检测前方落差或悬边。
Classifies objects in 120° cone: CUP/FOOD/TRASH; includes a visibly held object.	分类 120° 锥形范围内的物品：CUP/FOOD/TRASH；包括可见的已抓取物品。
Distance sensor returns NEAR in front/back/sides.	Distance Sensor 在前、后或两侧返回 NEAR。
Distance sensor returns BLOCKED (<0.3m ahead).	Distance Sensor 返回 BLOCKED（前方距离小于 0.3m）。
Dirt sensor reads DIRTY on current cell.	Floor Dirt Sensor 在当前网格读到 DIRTY。
Wet sensor reads WET moisture on current cell.	Floor Wet Sensor 在当前网格读到 WET。
Map sensor shows cell as UNVISITED.	Floor Map Sensor 将网格标记为 UNVISITED。
Floor cell is already CLEAN.	地板网格已是 CLEAN。
Animal sensor returns DETECTED (cat within 1.5m).	Animal Detection Sensor 返回 DETECTED（猫在 1.5m 范围内）。
Battery sensor reads LOW below the configured threshold (default 30%).	Battery Sensor 在电量低于配置阈值（默认 30%）时读到 LOW。
Battery sensor reads HIGH (>60%).	Battery Sensor 读到 HIGH（高于 60%）。
Destination sensor distance <= 0.2m.	Destination Sensor 检测的距离不超过 0.2m。
Destination distance > 2m.	到目的地的距离大于 2m。
Human proximity reads NEAR (<2m).	Human Proximity Sensor 读到 NEAR（小于 2m）。
Human proximity reads CLEAR (>2m).	Human Proximity Sensor 读到 CLEAR（大于 2m）。
Grip sensor confirms object is secured.	Grip Sensor 确认物品已被抓牢。
Gripper claw is empty / released.	夹爪为空或已松开物品。
Vision classifies targeted item as TRASH.	Vision Sensor 将目标物品识别为 TRASH。
Vision classifies targeted item as CUP or FOOD.	Vision Sensor 将目标物品识别为 CUP 或 FOOD。
Task state duration > timeout threshold.	任务状态持续时间超过超时阈值。
Stair edge sensor flags cliff edge.	Stair Edge Detector 检测到悬边。
Wet sensor reads DRY underfoot.	Floor Wet Sensor 在正下方读到 DRY。
Animal sensor reports no cat within 1.5m.	Animal Detection Sensor 报告 1.5m 内没有猫。
Object weight sensor reads > 0g.	Object Weight Sensor 读数大于 0g。
Drive forward at current speed setting.	按当前设定速度向前行驶。
Reverse drive straight back.	沿直线向后倒退。
Pivot 90° counterclockwise in place.	原地逆时针旋转 90°。
Pivot 90° clockwise in place.	原地顺时针旋转 90°。
Make a full U-turn in place.	原地掉头。
Halt all wheels immediately this tick.	在当前 tick 立即停止所有车轮。
Reduce drive speed to 0.4 m/s.	将行驶速度降到 0.4 m/s。
Restore drive speed to 1.0 m/s.	将行驶速度恢复到 1.0 m/s。
Start suction impeller (cleans dirty cells).	开启吸尘叶轮（清洁脏网格）。
Turn off suction to conserve battery.	关闭吸尘以节省电量。
Lower wet mop pad to clean spills.	放下拖布以清理液体。
Lift mop pad back into undercarriage bay.	提起拖布并收回底盘舱。
Telescope arm forward toward target item.	向目标物品伸出机械臂。
Close motorized claw fingers around object.	合拢电动夹爪以抓住物品。
Open claw fingers to drop/deposit object.	张开夹爪以放下物品。
Fold robotic arm flush against body.	折叠机械臂并收回机身。
Lock charging pin into wall dock.	将充电针锁入墙上充电座。
Pulse chassis light ring Red (warning/blocked).	让底盘灯环闪红光（警告或受阻）。
Pulse chassis light ring Amber (caution).	让底盘灯环闪琥珀色光（注意）。
Pulse chassis light ring Blue (active clean).	让底盘灯环闪蓝光（正在清洁）。
Transmit wireless open command to smart bin.	向智能垃圾桶发送无线开盖指令。
Emit short acoustic confirmation beep.	发出简短的确认蜂鸣。
Choose BIN as the navigation goal. Destination sensing and locomotion are still required to travel.	选择 BIN 作为导航目标。移动仍需要目的地感知和行走部件。
Choose TABLE as the navigation goal; the learner decides which objects belong there.	选择 TABLE 作为导航目标；哪些物品应放在这里由学习者决定。
Choose DOCK as the navigation goal. Connecting requires the physical dock connector.	选择 DOCK 作为导航目标。完成对接需要实体充电连接器。
Emit harmonic alert chime.	发出和谐的提示铃声。
Loops the action until condition clears.	重复执行动作，直到条件不再成立。
Repeats action continuously while condition holds.	条件成立时持续重复执行动作。
Pauses 2s (20 ticks) before firing action.	等待 2 秒（20 ticks）后执行动作。
Chains primary action with secondary action in sequence.	按顺序连接主要动作与后续动作。
Wins arbitration against conflicting rules this tick.	在当前 tick 与冲突规则竞争时优先执行。
Standard execution priority.	标准执行优先级。
Loading 3D Apartment Model (GLB)...	正在加载三维公寓模型（GLB）……
Initializing 360° Interactive Environment...	正在初始化 360° 交互环境……
✕ Dismiss loading overlay	✕ 关闭加载提示
🤖 Focus Robot	🤖 定位机器人
🎥 Follow Robot	🎥 跟随机器人
🎥 Following...	🎥 正在跟随……
⛶ Center Map	⛶ 地图居中
Instantly center camera on cleaning robot	将镜头立即居中到清洁机器人
Lock camera to follow cleaning robot	锁定镜头以跟随清洁机器人
Reset Camera to Center Apartment	将镜头重置到公寓中央
Current stage	当前阶段
Play/Pause Simulation	运行或暂停模拟
Reset Simulation	重置模拟
Stamp Observation:	标记观察：
Mark Specification Match (✓)	标记符合预期（✓）
Mark Specification Violation (✗)	标记不符合预期（✗）
Mark Uncertain / Needs Review (?)	标记不确定或需要检查（?）
Open Step 5 Lab ↗	打开第 5 步工作台 ↗
Interactive 3D 360° Orbit (Apartment.glb)	三维 360° 环绕视图（Apartment.glb）
First-Person 360° Walkthrough	第一人称 360° 漫游
Enter or exit the robot's first-person camera	进入或退出机器人第一人称镜头
Toggle sound effects	开关音效
🔊 On	🔊 开
🔇 Off	🔇 关
📋 Workstation	📋 工作台
Close to Fullscreen Map (Esc)	关闭并返回全屏地图（Esc）
✕ Close [Esc]	✕ 关闭 [Esc]
Exit Robot POV	退出 Robot POV
Esc to exit	按 Esc 退出
🤖 Robot camera follows movement and heading • Exit Robot POV or Esc to return	🤖 机器人镜头跟随移动和朝向 • 退出 Robot POV 或按 Esc 返回
🖱️ Orbit	🖱️ 环绕
Left-Drag 360°	按住左键拖动，旋转 360°
📜 Zoom	📜 缩放
Wheel	鼠标滚轮
📐 Pan	📐 平移
Right-Drag	按住右键拖动
🎮 Move	🎮 移动
WASD / Arrows	WASD / 方向键
🎯 Stations	🎯 工作站
Click 3D Ring	点击三维光环
🚶 Walk	🚶 行走
👁️ Look 360°	👁️ 360° 查看
Drag Mouse	拖动鼠标
Walk to Ring & [SPACE]	走到光环旁并按 [SPACE]
🖱️ Pan	🖱️ 平移
Drag	拖动
Q / E Keys	Q / E 键
SIM PAUSED	模拟已暂停
SIM RUNNING	模拟运行中
RUNNING	运行中
PAUSED	已暂停
Living Room	客厅
LIVING ROOM	客厅
Kitchen	厨房
KITCHEN	厨房
Dining Room	餐厅
DINING ROOM	餐厅
Master Bedroom	主卧
MASTER BEDROOM	主卧
Bedroom	卧室
Bathroom	浴室
BATHROOM	浴室
Hallway / Foyer	走廊 / 门厅
HALLWAY / FOYER	走廊 / 门厅
Charging Dock	充电座
Crumpled Paper	揉皱的纸
Soda Can	汽水罐
Ceramic Mug	陶瓷杯
Cat Food Bowl	猫粮碗
Bin	垃圾桶
Bin · lid open	垃圾桶 · 盖子已打开
Belongings destination	个人物品放置处
🐱 Roaming Cat	🐱 游走的猫
🤖 CLEANING ROBOT	🤖 清洁机器人
👤 You	👤 你
Exploring	正在探索
Rule did not fire	规则未触发
Waiting 2 seconds	正在等待 2 秒
built-in reflex — collision stop and turn	内置反射——碰撞后停车并转向
READY	就绪
READY / CRUISING	就绪 / 巡航
MOPPING	正在拖地
STOPPED	已停止
IDLE	待机
Hidden Spill: Your robot cannot see liquid puddles until it arrives directly over them.	隐蔽液体：机器人只有走到液体正上方时才能检测到它。
Roaming Pet: This obstacle moves! Your robot's static map may quickly become invalid.	游走宠物：这个障碍物会移动！机器人的静态地图可能很快不再适用。
Cluttered Living Space: Multiple continuous trajectories exist through furniture.	拥挤的生活空间：家具之间存在多条连续可走的路径。
Thin Hallway Cable: Acoustic distance sonars can miss it; floor SLAM detects it.	走廊细电线：声学测距可能漏检它，地面 SLAM 可以检测到。
Charging Station: Requires reliable coordinate localization for docking return.	充电站：返回对接需要可靠的坐标定位。
Never vacuumed.	从未开启吸尘。
Vacuum ran but nothing was cleaned.	吸尘运行过，但没有清洁任何网格。
Never grabbed anything.	从未抓取物品。
Never mopped.	从未使用拖把。
Mop ran but nothing was cleaned.	拖把运行过，但没有清理任何液体。
Stopped for the cat every time.	每次遇到猫都停车了。
Moved near the cat without stopping.	靠近猫时移动但没有停车。
No moving encounter with the cat.	移动时尚未遇到猫。
Slowed down for the person every time.	每次遇到人都减速了。
Moved near the person without slowing.	靠近人时移动但没有减速。
No moving encounter with the person.	移动时尚未遇到人。
Battery ran out before docking.	完成对接前电量耗尽。
Reached the dock but never connected.	已到达充电座，但没有连接。
Never approached the dock.	从未靠近充电座。
`.trim().split('\n').map(line => line.split('\t')));

// Module cards display the first sentence of a catalog description.
for (const [source, chinese] of Object.entries(ZH)) {
  const first = source.split(/(?<=[.!?])\s/)[0];
  if (first !== source && !ZH[first]) ZH[first] = chinese.split('。')[0] + '。';
}

Object.assign(ZH, {
  '0. Overview':'0. 任务总览',
  'Workstation steps':'工作台步骤',
  'Collapse Workstation (Esc)':'收起工作台（Esc）',
  'Overview':'任务总览', 'PEASLab · Overview':'PEASLab · 任务总览','Your household robot challenge':'你的家用机器人挑战',
  'Instructions':'使用说明',
  'Design your own household robot from an empty body and program. Each mission adds a responsibility; keep and improve your earlier design.':'从空的机身和程序开始设计自己的家用机器人。每个阶段增加一项任务，请保留并改进之前的设计。',
  '1 · Vacuum the floor':'1 · 地面吸尘','2 · Add spill cleaning':'2 · 增加液体清洁','3 · Add pickup and sorting':'3 · 增加拾取和分类',
  'Find and remove dirt throughout the apartment.':'找到并清除公寓各处的灰尘。',
  'Keep vacuuming and clean spills without using suction on liquid.':'继续完成吸尘，并清洁洒出的液体；不要在液体上吸尘。',
  'Keep both cleaning tasks and move scattered objects to their correct destinations.':'继续完成两项清洁任务，并把散落的物品放到正确的位置。',
  'Common safety and charging':'共同要求：安全与充电',
  'In every mission, navigate furniture and doorways, stop for the moving cat, slow near people and resume afterwards, and return to connect at the dock when battery is low.':'每个任务都要安全绕过家具并通过门口，遇到移动的猫时停车，靠近人时减速、离开后恢复速度，并在电量低时返回充电座连接充电。',
  'Each fresh test starts at 35% battery. LOW means below 30%. Battery drains during work and charges only while physically connected. Your program must decide when to release the connector and continue.':'每次新测试从 35% 电量开始。LOW 表示低于 30%。工作会耗电，只有实际连接充电座后才会充电。你的程序需要决定何时断开连接并继续工作。',
  'Your six PEAS steps':'六个 PEAS 设计步骤',
  'Purpose → Environment → Sensors → Actuators → Logic → Test & debug. Revisit any unlocked step to improve your design.':'Purpose → Environment → Sensors → Actuators → Logic → Test & debug。可以返回任何已解锁的步骤改进设计。',
  'Sensor budgets grow from 7 to 8 to 11; there are 10 actuator positions. These are provisional pilot settings, not recommendations.':'传感器数量上限依次为 7、8、11；执行器有 10 个安装位。这些是试点的暂定设置，不是推荐配置。',
  'Advance after a formal run meets every current criterion. Final success means all three tasks and common safety and charging succeed in the same run.':'一次正式运行满足当前全部标准后才能进入下一阶段。最终达标需要在同一次运行中完成三个任务和共同的安全、充电要求。',
  'Hardware, programs, purpose edits, observations and results carry forward. Overview can be revisited without losing your work.':'硬件、程序、目标修改、观察记录和结果都会保留。返回总览不会丢失当前工作。',
  'Begin / return to design':'开始 / 返回设计',
  'Drag a Behavior onto the workspace. Snap conditions, sensors and actions inside it. Use the IF gear to add ELSE IF and ELSE; stack actions in order.':'将 Behavior 拖入工作区，把条件、传感器和动作拼接进去。使用 IF 的齿轮添加 ELSE IF 和 ELSE，并按顺序连接动作。',
  'Higher execution priorities run first. Waits keep their priority. Common safety and charging apply in every mission.':'执行优先级较高的行为先运行。等待中的行为保留优先级。每个任务都需要满足共同的安全与充电要求。',
  'Every input in AND / OR must be available. Missing or unmodeled sensors are UNKNOWN, never false; an unknown IF does not enter ELSE.':'AND / OR 的每个输入都必须可用。未安装或未建模的传感器值为 UNKNOWN，不代表 false；IF 输入未知时不会执行 ELSE。',
  'Programs remain available as you add missions. Disconnected blocks do not execute.':'增加任务时会保留已有程序。未连接的积木不会执行。',
  'Preview program':'预览程序',
  'Fresh runs start at 35% battery; LOW is below 30%. Every current task and common safety and charging criterion must succeed in the same run.':'新运行从 35% 电量开始；LOW 为低于 30%。所有当前任务及共同的安全、充电要求必须在同一次运行中达标。',
  'Connect a condition and its sensor.':'请连接条件及其传感器。',
  'Connect a compatible Sense block to each Condition.':'请为每个 Condition 连接兼容的 Sense 积木。',
  'Attach action and control blocks inside a Behavior.':'请把动作与控制积木连接到 Behavior 内部。',
  'Add actions inside your Behavior.':'请在 Behavior 中添加动作。',
  'Walkable cell 24px forward has not been entered; Map required.':'前方 24px 的可通行网格尚未进入；需要 Map 传感器。',
  'Walkable cell 24px forward has been entered; this does not mean CLEAN.':'前方 24px 的可通行网格已经进入过；这不代表 CLEAN。',
  'Current physical cell has been entered; this does not mean CLEAN.':'当前实际网格已经进入过；这不代表 CLEAN。',
  'Release the charging connector and clear the DOCK goal, without changing position or battery.':'释放充电连接器并清除 DOCK 目标，不改变位置或电量。',
  'No active branch':'没有活动分支','Waiting':'正在等待','Program':'程序'
});
Object.assign(ZH, {
  'Programs remain available as you add missions. Disconnected blocks and future-mission behaviors do not execute.':'增加任务时保留已有程序。未连接的积木和未来任务的行为暂不执行。',
  'Program exceeds the supported 512 nodes or 32 nesting levels. Simplify it before running.':'程序超过 512 个节点或 32 层嵌套的支持上限。请简化后再运行。'
});
Object.assign(ZH, {
  'Choose a cleaning goal. Keep your design and add to it as new tasks are introduced.':'选择一个清洁目标。加入新任务时，请保留并继续改进已有设计。',
  'Cleaning goal':'清洁目标',
  'Quick cleaning':'快速清洁',
  '100% of cleanable floor area':'100% 的可清洁地面面积',
  'At least 60% of cleanable floor area':'至少 60% 的可清洁地面面积',
  'Choose a cleaning goal to continue.':'选择一个清洁目标后继续。',
  'Choose the remaining task priorities to continue.':'完成其余任务的优先级选择后继续。'
});
Object.assign(ZH, {
  'Set performance measurement':'设置评价标准',
  'Understand the task, then choose how your robot should clean.':'先了解任务，再选择机器人的清洁方式。',
  'To complete this task, your robot must also:':'完成这项任务时，机器人还必须：',
  'Stop for the cat and continue when it moves away.':'遇到猫时停车，猫离开后继续运行。',
  'Slow down near a person and resume normal speed after passing.':'靠近人时减速，通过后恢复正常速度。',
  'Return to the dock when battery is low, connect to charge, then continue cleaning.':'电量低时返回充电座，连接充电，再继续清洁。',
  'Move safely around furniture and through doorways. These requirements apply to all three tasks.':'安全绕过家具并通过门口。这些要求适用于三个任务。'
});
Object.assign(ZH, {
  'Cleaning results':'清洁结果',
  'Floor cleaning coverage':'地面清洁覆盖率',
  'Dirt spots removed':'已清除灰尘点',
  'Of cleanable floor area':'占可清洁地面面积的比例',
  'Test results show floor cleaning coverage and dirt spots removed separately.':'Test 结果会分别显示地面清洁覆盖率和灰尘点清除情况。'
});
Object.assign(ZH, {
  'Observe the environment':'观察 Environment',
  'Look around the apartment and confirm what you have noticed before choosing Sensors.':'先观察整个公寓，确认环境里有哪些东西，再选择 Sensors。',
  'View whole apartment':'查看整个公寓',
  'Continue to Sensors':'继续选择 Sensors',
  'Environment observations':'环境观察清单',
  'Edit Environment':'查看 Environment',
  'Open Step 6 Lab ↗':'打开第 6 步工作台 ↗',
  'Dirt':'灰尘', 'Spills':'水渍', 'Spill':'水渍', 'Objects':'地面物品',
  'Paper':'纸', 'Can':'易拉罐', 'Mug':'杯子', 'Food bowl':'食物碗',
  'Charging dock':'充电座', 'Cat':'猫', 'Person':'人',
  'Dry dirt and crumbs are spread across the apartment floor.':'公寓各处的地板上散落着灰尘和碎屑。',
  'Notice where liquid has spilled onto the floor.':'观察地板上哪些地方有洒出的液体。',
  'Look for paper, cans, mugs and food bowls.':'找到纸、易拉罐、杯子和食物碗。',
  'Find where the robot can return to charge.':'找到机器人返回充电的位置。',
  'The cat moves through the apartment.':'猫会在公寓里走动。',
  'A person may be near the robot as it moves.':'机器人移动时，旁边可能有人。'
});
Object.assign(ZH, {
  'About 40 simulation minutes':'约 40 分钟（模拟时间）',
  'About 20 simulation minutes':'约 20 分钟（模拟时间）',
  'Walk around in FPS 360°':'在 FPS 360° 中走动观察',
  'Walk around in FPS 360° and approach every labelled location. Labels turn green after observation.':'在 FPS 360° 中走近每一处带标签的位置。观察后，标签会变为绿色。',
  'You are the person in this environment.':'你就是环境中的人。',
  'Observed':'已观察',
  'Not observed':'尚未观察'
});
Object.assign(ZH, {
  'Third person':'第三人称',
  'Third-person player view':'第三人称玩家视角',
  'View yourself in Third person':'用第三人称查看自己',
  'Use Third person to see the person you control.':'切换到第三人称，查看你操控的人物。',
  'Look for paper, cans and mugs.':'找到纸、易拉罐和杯子。',
  'Walk around in FPS 360° or Third person and approach every labelled location. Labels turn green after observation.':'在 FPS 360° 或第三人称中走近每一处带标签的位置。观察后，标签会变为绿色。'
});
Object.assign(ZH, {
  '✕ Close workstation [Esc]':'✕ 关闭 Workstation [Esc]',
  'Environment views':'环境观察视角',
  'Whole apartment':'整个公寓',
  'Environment observation progress':'环境观察进度',
  'Observation done':'观察完成'
});

Object.assign(ZH, { 'Scroll to first step':'滚动到第一个步骤', 'Scroll to last step':'滚动到最后一个步骤' });
Object.assign(ZH, {
  'Sensor library':'Sensor library',
  'Click a Sensor to install it. Click it again to remove it.':'点击 Sensor 即可安装，再次点击可移除。',
  'Robot preview':'机器人预览',
  'Robot sensor preview':'机器人 Sensor 预览',
  'Sensor slots':'Sensor 槽位',
  'Empty sensor slot':'空 Sensor 槽位',
  'Installed Sensors':'已安装的 Sensors',
  'No Sensors installed yet.':'尚未安装 Sensors。'
});

Object.assign(ZH, {
  'Actuator library':'Actuator library',
  'Click an Actuator to install it. Click it again to remove it.':'点击 Actuator 即可安装，再次点击可移除。',
  'Robot actuator preview':'机器人 Actuator 预览',
  'Actuator slots':'Actuator 槽位',
  'Empty actuator slot':'空 Actuator 槽位',
  'Installed Actuators':'已安装的 Actuators',
  'No Actuators installed yet.':'尚未安装 Actuators。'
});

Object.assign(ZH, { 'Expand Logic canvas':'放大 Logic 画布', 'Return to workstation':'返回 Workstation', 'Decision Logic canvas':'Decision Logic 画布' });

Object.assign(ZH, {
  'Navigation & common behaviors':'行驶路线与通用行为',
  'Vacuum and mop':'吸尘与拖地',
  'Pick up and sort':'拾取与分类',
  'Driving route':'行驶路线',
  'Animal response':'应对动物',
  'Human response':'应对人',
  'Charging and resume':'充电与继续',
  'Complete safe patrol':'完成安全巡航',
  'Complete efficient patrol':'完成高效巡航',
  'Task goal':'任务目标',
  'Common behaviors in every task':'每个任务都保留的通用行为',
  'Build one robot across three tasks. Keep your hardware and program, then add the next capability.':'用同一个机器人完成三个任务。保留已有硬件和程序，再增加下一项能力。',
  '1 · Navigation & common behaviors':'1 · 行驶路线与通用行为',
  '2 · Vacuum and mop':'2 · 吸尘与拖地',
  '3 · Pick up and sort':'3 · 拾取与分类',
  'Write the driving route, obstacle responses, animal and human safety, and charging rules.':'编写行驶路线、避障、动物和人的安全应对，以及充电规则。',
  'Keep navigation. Add suction and mop control, choose Quick or Thorough coverage, and keep suction off water.':'保留导航程序，增加吸尘与拖地控制，选择快速或彻底清洁目标，避免吸尘接触水渍。',
  'Keep earlier behaviors. Add object identification, pickup, delivery and release.':'保留已有行为，增加物品识别、拾取、运送和放下。',
  'Choose the result you want. Your own program must implement it; selecting a goal does not change the route automatically.':'选择希望达到的结果，再用自己的程序实现。选择目标不会自动改变路线。',
  'Write how to move around furniture and through doorways.':'编写如何绕过家具、通过门洞。',
  'Define how to respond to the cat.':'设定如何应对猫。',
  'Define when to slow near a person and restore speed.':'设定何时靠近人减速，以及何时恢复速度。',
  'Define when to return, connect, recharge and resume.':'设定何时返回、连接充电，以及何时继续工作。',
  'Each spill is clean after actual mop contact. No repeated wiping or cleaning-degree setting is required. Never vacuum water.':'拖布实际接触一滩水后，该水渍即为干净。不要求反复擦拭或清洁程度，不能用吸尘器吸水。',
  'Trash belongs in the bin; belongings go to the designated table. Confirm pickup and release.':'垃圾送到垃圾桶，需归位的物品送到指定桌面；检查是否抓住及放下物品。',
  'Choose each current task goal to continue.':'选择当前各项任务的目标后继续。',
  'Fill the empty IF conditions and actions in the starter Behaviors. Change priorities, add branches or create your own Behaviors.':'在基础框架中填入 IF 条件和动作。你可以修改优先级、添加分支，或创建自己的 Behavior。',
  'You choose directions, distances, safety thresholds and charging rules. Higher priorities win conflicting commands; movement and cleaning tools can run together.':'方向、距离、安全阈值和充电规则由你设定。冲突动作优先执行较高优先级；移动和清洁工具可以同时工作。',
  'Map, traveled path and cleaning progress are recorded automatically. No program means no movement. UNKNOWN inputs never enter ELSE.':'地图、已走路径和清洁进度自动记录。没有程序就不会移动；UNKNOWN 输入不会进入 ELSE。',
  'Your program carries forward. Empty or disconnected blocks do not run; no automatic navigation or answers are added.':'程序会保留到下个任务。空白或未连接的积木不执行，系统不自动添加导航或答案。',
  'Fresh runs start at 35% battery. Set your own response thresholds in Logic. Every current task and common behavior must succeed in the same run.':'每次新运行从 35% 电量开始。在 Logic 中设定应对阈值。当前任务及通用行为需要在同次运行中达标。',
  'Recorded results':'记录结果',
  'Patrol coverage':'巡航覆盖率',
  'Actual floor visited':'实际访问过的地面',
  'Visit all reachable floor area':'访问全部可达地面',
  'Continue learner-authored navigation':'继续执行自己编写的导航',
  'Mop every spill once; keep suction off liquid':'每滩水拖过一次，保持吸尘关闭',
  'Place all required objects at their correct destinations':'将所有要求处理的物品送到正确目的地',
  'Respond safely in every moving cat encounter':'移动遇猫时均安全应对',
  'Slow near people and restore speed after passing':'靠近人减速，通过后恢复速度',
  'Return on low battery, connect, recharge and resume':'低电量返航，连接充电后继续工作',
  'Visit the reachable apartment, decide how to move around obstacles, respond safely to animals and people, and return to charge.':'巡航可达房间，决定如何绕障、安全应对动物和人，并返回充电。',
  'Vacuum the floor and mop spills. Keep suction off water. Choose the floor cleaning coverage goal.':'吸尘并拖干水渍，避免用吸尘器吸水，选择地面清洁覆盖目标。',
  'Pick up scattered objects and place each at its correct destination.':'捡起散落物品，并送到各自正确的目的地。',
  'Define your animal response and when movement can continue.':'设定动物应对方式，以及何时继续移动。',
  'Define when to slow down near a person and restore speed.':'设定靠近人时的减速与恢复速度条件。',
  'Define low battery, return to the dock, connect, and resume after charging.':'设定低电量条件，返回充电座、连接并在充电后继续。',
  'Provides position, heading and an automatically recorded local map. Unknown areas remain unknown; it never chooses a route.':'提供位置、朝向和自动记录的局部地图。未观察的区域保留为未知，不会自动选择路线。',
  'Measures obstacle distance in front, back, left and right. It does not identify the obstacle.':'测量前、后、左、右的障碍距离，不识别障碍类型。',
  'Position, heading and automatically recorded local map observations. Unseen cells remain UNKNOWN.':'位置、朝向和自动记录的局部地图，未观察的位置保留为 UNKNOWN。'
});
Object.assign(ZH,{
'Distance and direction to the tagged cat, with DETECTED / CLEAR status. Choose your own response threshold in Logic.':'测量猫的距离和方向，并提供 DETECTED / CLEAR 状态。在 Logic 中自行设定应对阈值。',
'Distance and direction to the tagged cat, with DETECTED / CLEAR status.':'测量猫的距离和方向，并提供 DETECTED / CLEAR 状态。',
'Battery level as a percentage. Choose low and resume thresholds in Logic.':'输出电量百分比。在 Logic 中自行设定低电量和继续工作的阈值。',
'Battery level as a percentage.':'输出电量百分比。',
'Obstacle distance in meters in front, back, left and right. Does not decide which way to turn.':'测量前、后、左、右的障碍距离，单位为米，不会自动决定转向。',
'Obstacle distance in meters in front, back, left and right.':'测量前、后、左、右的障碍距离，单位为米。',
'Position, heading and automatically recorded local map observations.':'提供位置、朝向和自动记录的局部地图。',
'Navigation':'行驶路线',
'Write movement, obstacle, animal, human and charging rules. Sensors record observations automatically; the robot follows only your program.':'编写移动、避障、动物、行人和充电规则。感知信息自动记录，机器人只执行你编写的程序。',
'Patrol reachable floor and demonstrate common safety and charging behavior.':'巡航可达地面，并完成通用安全和充电行为。',
'Keep your navigation program. Add suction on dry floor and mop contact on spills; choose Quick or Thorough floor coverage.':'保留导航程序，在干地面吸尘、在水渍处拖地，选择快速或彻底清洁覆盖目标。',
'Meet actual floor coverage, mop each spill once and never vacuum water.':'达到实际地面覆盖目标，每滩水拖过一次，避免吸尘接触水。',
'Keep navigation and cleaning. Identify and pick up objects, choose their destination, carry, release and retract the arm.':'保留导航和清洁程序。识别并拾取物品，选择目的地，运送、放下并收回机械臂。',
'All required objects reach their correct destinations.':'所有要求处理的物品送到正确目的地。'
});

Object.assign(ZH,{
'Removes dry dirt under the robot while suction is on.':'开启吸尘时清除机器人下方的干灰尘。',
'Lowers an absorbent pad; one contact with a spill cleans it.':'放下吸水拖布，接触水渍一次即可清理干净。',
'Cannot remove dry dust; keep vacuum suction off when contacting water.':'不能清除干灰尘；接触水时应关闭吸尘。'
});

Object.assign(ZH,{
'Performance measurement':'Performance measurement',
'Speed':'速度优先',
'100% of reachable floor area':'100% 的可达地面面积',
'At least 60% of reachable floor area':'至少 60% 的可达地面面积',
'Choose a performance measurement to continue.':'选择 Performance measurement 后继续。',
'Walk around in FPS 360°, 3D 360° or Third person and approach every labelled location. Labels turn green after observation.':'在 FPS 360°、3D 360° 或 Third person 下移动，靠近每个带标记的位置。观察后标记变为绿色。',
'Visit at least 60% of reachable floor area':'访问至少 60% 的可达地面面积'
});

Object.assign(ZH,{
'Task 1 requires visiting 100% of reachable floor area in either mode. The cleaning targets below apply from Task 2.':'无论选择哪种模式，Task 1 都需要巡航 100% 的可达地面。下面的清洁目标从 Task 2 开始使用。',
'Task 1 reference: 100% patrol of the current apartment. Every block is editable.':'Task 1 参考答案：巡航当前公寓全部可达区域。所有积木均可编辑。',
'Decision Logic · Task 1 reference (100% patrol)':'Decision Logic · Task 1 参考答案（100% 巡航）'
});

Object.assign(ZH,{
  "Follow the provided route. Define safety, charging and resume rules.": "沿系统提供的路线行驶。设置安全、充电和恢复运行的规则。",
  "Continue navigation with your behavior rules": "继续按你设置的行为规则行驶",
  "Use the provided route. Define animal and human safety, charging and resume rules.": "使用系统提供的路线，设置动物应对、人类安全、充电和恢复运行的规则。",
  "The selected mode changes when routine coverage ends. Task 1 always requires a full patrol.": "所选模式决定何时结束常规覆盖清洁。Task 1 始终需要完成全屋巡航。",
  "Use the provided route around furniture and through doorways.": "沿提供的路线绕过家具、通过门洞。",
  "Use the provided route instead of writing coordinates. You set safety distances, speed, charging thresholds and behavior priorities.": "无需编写路线坐标。你需要设置安全距离、速度、充电阈值和行为优先级。",
  "The route runs only when your rules call it. Missing sensors and actuators still affect your robot.": "只有你的规则调用路线时，机器人才会沿路线行驶。缺少 Sensors 或 Actuators 仍会影响运行。",
  "System provides": "系统提供",
  "You decide": "你来决定",
  "A preset apartment route and automatic visit records. Object recognition is simulated using tagged objects, not a live AI model.": "预设公寓路线和自动访问记录。物体识别使用带标签物品进行模拟，未接入实时 AI 模型。",
  "Hardware, conditions, actions, priorities and when to stop, slow, charge or resume.": "安装哪些硬件、采用什么条件和动作、优先级，以及何时停止、减速、充电和恢复。",
  "How to use the blocks": "如何使用积木",
  "Choose a Behavior and its execution priority. Higher numbers run first.": "选择一个 Behavior 并设置执行优先级。数字越大，越先执行。",
  "Put a comparison in IF, then attach a Sensor reading and a value.": "在 IF 中放入比较条件，再接入 Sensor 读数和比较数值。",
  "Put an Action in DO. Use the IF gear to add ELSE for what happens when the condition is false.": "在 DO 中放入 Action。点击 IF 的齿轮添加 ELSE，设置条件不成立时的动作。",
  "Use FOLLOW PROVIDED ROUTE for coverage. Select a destination and use FOLLOW ROUTE TO SELECTED DESTINATION for docking or delivery.": "使用 FOLLOW PROVIDED ROUTE 进行覆盖行驶。回充或送物时，先选择目的地，再使用 FOLLOW ROUTE TO SELECTED DESTINATION。",
  "Example: IF animal distance is below your chosen threshold, DO stop movement. When the condition clears, the Driving behavior can run again.": "例如：IF 动物距离小于你设置的阈值，DO 停止移动。条件解除后，Driving 行为可以继续执行。",
  "Your program carries forward. Empty blocks do not run. The provided route runs only when called by your program.": "程序会保留到后续任务。空白积木不会执行。预置路线只有被你的程序调用时才会运行。",
  "Results use recorded simulation data and the criteria below, not AI-generated grading.": "结果根据模拟运行记录与下方标准判定，不是 AI 生成的评分。",
  "Why / what to review": "原因／需要检查什么",
  "No recorded evidence yet.": "尚无运行记录。",
  "Requirement met.": "已满足要求。",
  "Path blocked. Check the route and movement rules.": "路线受阻。请检查路线和移动规则。",
  "Call FOLLOW PROVIDED ROUTE and review any stopping conditions.": "调用 FOLLOW PROVIDED ROUTE，并检查停止条件。",
  "Check the coverage goal, suction rules and cleaning tools.": "检查覆盖目标、吸尘规则和清洁工具。",
  "Suction contacted liquid. Turn vacuum off before mopping.": "吸尘器接触了液体。拖地前请先关闭吸尘。",
  "Find remaining spills and check the Floor Wet Sensor and mop rules.": "找到剩余水渍，检查 Floor Wet Sensor 和拖地规则。",
  "An object was released at the wrong destination. Review sorting and release rules.": "物品被放在错误的目的地。请检查分类和放下规则。",
  "Check object recognition, pickup, destination and release rules.": "检查物体识别、拾取、目的地和放下规则。",
  "Unsafe movement near the cat. Review the distance threshold and stop priority.": "在猫附近出现不安全移动。请检查距离阈值和停止行为的优先级。",
  "Check the animal response and when movement can resume.": "检查动物应对规则，以及何时恢复移动。",
  "No moving cat encounter recorded yet.": "尚未记录行驶中遇到猫的情况。",
  "A fast pass near a person was recorded. Review slowing distance and priority.": "记录到靠近人时仍快速行驶。请检查减速距离和优先级。",
  "Check the rule that restores normal speed after passing.": "检查通过行人后恢复正常速度的规则。",
  "No slow response near a person recorded yet.": "尚未记录靠近人时的减速行为。",
  "Review the battery threshold, dock route and connector.": "检查电量阈值、回充路线和充电连接器。",
  "Disconnect and resume movement after charging.": "充电后断开连接并恢复移动。",
  "Return to charge when the battery reaches your selected threshold.": "电量达到你设置的阈值时，应返回充电。",
  "Review the current criterion.": "请检查当前成功标准。",
  "Check your program": "检查程序",
  "Charging at dock": "正在充电座充电",
  "Your charging rules decide when to disconnect and resume.": "你的充电规则决定何时断开连接并继续任务。",
  "Battery empty": "电量耗尽",
  "Review the low-battery threshold and return-to-dock rules.": "请检查低电量阈值和返回充电座的规则。",
  "Waiting for cat to move away": "正在等待猫离开",
  "Movement paused by your rules": "你的规则暂停了移动",
  "Movement resumes when the stopping condition clears.": "停止条件解除后可以恢复移动。",
  "Moving slowly near person": "靠近人，正在减速行驶",
  "Your speed rules decide when to restore normal speed.": "你的速度规则决定何时恢复正常速度。",
  "The system supplies the route; your rules control when it runs.": "系统提供路线，你的规则决定何时沿路线行驶。",
  "Add behavior rules": "请添加行为规则",
  "No movement command is active. Check empty conditions and actions.": "当前没有执行移动命令。请检查空白的条件和动作。",
  "Patrol complete": "巡航完成",
  "Coverage goal reached": "已达到覆盖目标",
  "Route completed; check unfinished task rules": "路线已走完；请检查尚未完成的任务规则",
  "Destination reached; choose the next action": "已到达目的地；请设置接下来的动作",
  "Returning to charging dock": "正在返回充电座",
  "Moving to selected destination": "正在前往所选目的地",
  "Following provided route": "正在沿预置路线行驶",
  "Path blocked": "路线受阻",
  "Select a destination before following its route.": "请先选择目的地，再沿路线行驶。",
  "Path blocked; no safe route to the selected position.": "路线受阻；无法安全到达所选位置。",
  "Path blocked; checking a safe route around furniture.": "路线受阻；正在检查绕过家具的安全路线。"
});

Object.assign(ZH,{'All current criteria are met. End the run to record the result.':'已满足全部当前标准。请结束运行以保存结果。'});

Object.assign(ZH,{'Speed is zero':'速度为零','Set a positive speed to resume movement.':'将速度设为正数后可以恢复移动。','Moving at reduced speed':'正在低速行驶'});
