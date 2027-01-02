# 3D 法术书原型（D&D 2024 × Meshy）

三套可独立打开的可交互 3D 法术书原型，沿用现有法术书的数据骨架与真实法术数据（艾琳·星歌的 15 道法术、环阶、已准备标记、法术位）：

| 原型 | 入口 | 气质 |
| --- | --- | --- |
| A · 星穹魔典 / ASTRAL GRIMOIRE | `/demo-spellbook-3d-astral.html` | 星穹观测台上的悬浮魔典；深蓝丝绒书页 + 金线；电影运镜、星盘符文环、Bloom 星尘 |
| B · 烛影秘卷 / CANDLELIT CODEX | `/demo-spellbook-3d-candle.html` | 烛光书房：Meshy 雕花书桌 + 黄铜烛台 + 哥特书架墙 + 文房道具（墨水瓶 / 羽毛笔 / 散页 / 卷轴 / 火漆印章）；3D 卷曲翻页 + 手撕毛边羊皮纸双页 + 书签环阶索引 + 首字下沉 + 朱印准备 |
| C · 秘法棱镜 / ARCANE PRISM | `/demo-spellbook-3d-prism.html` | 黑曜石奥术阵列；全息玻璃页 + 放射状环阶星盘 + 学派共振筛选 + 悬停 3D 倾斜法术卡 |
| 图鉴入口 | `/demo-spellbook-3d.html` | 三套原型对比、Meshy 资产管线、选型建议 |

> 开发环境由项目现有 Vite dev server（`npm run dev`，端口 5173）直接提供。原型页与仓库里的 `demo-*.html` 一样是独立演示页，不写入真实存档。

## 交互流程（三套一致）

1. **主界面（lobby）**：左侧「主界面」菜单卡（法术书高亮）+ 3D 魔法书 + 右侧入口文案。可拖拽环视、滚轮推近；点选菜单「法术书」、点击 3D 魔法书本体或点主按钮都会翻开法术书。
2. **展开（opening，约 2.4 秒）**：Meshy 魔法书旋转 / 升起并化作光点（暖色或青色爆闪 + 粒子炸开），镜头推向书桌；开卷骨架以书脊为轴翻开 180°——前封皮是**从 Meshy 合书上裁下的真实封面壳**（原浮雕几何 + 原 PBR 贴图），书本位置与镜头同步位移；两页书页淡入并**经投影矩阵精确贴到 3D 书页平面**（四角对齐 3D 页码四角）。
3. **阅读（read）**：按环阶浏览法术列表、点选法查看右侧详情、准备 / 取消准备（上限 9，超限给出提示）、点击未解锁环阶给出提示。
4. **翻页**：切换环阶时，书页叶片绕书脊从右向左翻过（DOM 页面同样由四角投影驱动旋转，中点换页），翻完落定。
5. **合上**：右上角按钮或 `Esc`，反向播放收起动画，回到主界面；键盘 `←` / `→` 可在已解锁环阶间翻页。

## 三套原型差异

| 维度 | A · 星穹魔典 | B · 烛影秘卷 | C · 秘法棱镜 |
| --- | --- | --- | --- |
| 场景 | 星空观测台：星野、星云、浑天仪轨道、悬浮光球、星盘法阵 | 烛光书房：Meshy 雕花书桌（绯红皮面、黄铜包角、鹰爪脚）、两座黄铜三枝烛台（六支烛火）、三组哥特书架墙、墨水瓶与羽毛笔、火漆印章、卷轴、散页羊皮纸；暖炉与月光冷暖对撞 | 黑曜石阵列：六边形基座、全息网格地面、电路符文环、倾斜光环、七枚轨道水晶、上方棱镜、光柱 |
| 书页底色 | 深蓝丝绒（暗底浅字） | 羊皮纸（浅底深墨） | 全息深色玻璃（暗底亮字 + 扫描线网格） |
| 环阶切换 | 横向十环星盘轨 | 左缘十枚书签索引（带计数与已准备分式） | 十节点放射星盘（中心读数 + 脉冲环） |
| 列表布局 | 单列法术行（图标 + 学派 + 仪式 / 专注 + 已准备菱形） | 单列手抄法术行（小图 + 学派 + 动作注记 + 朱印勾） | 双列法术卡（悬停 3D 倾斜 + 光斑跟随） |
| 详情风格 | 辉光图标框 + 标签胶囊 + 金线角饰 | 金框圣像画 + 首字下沉 + 墨线表格 + 朱印按钮 | 切角图标框 + 全息读数格 + FILE / PREPARED 状态条 |
| 特色交互 | 点击悬浮魔典翻开；深空运镜 | 翻开时烛火骤亮；朱印「盖章」准备 | 学派共振筛选（按当前环阶计数，可清除）；悬停卡片 3D 倾斜 |
| 阅读手感 | 氛围最强，长文稍费眼 | 三套中最适合读长描述 | 扫读与筛选用起来最快 |

三套共用同一份数据与逻辑：`src/preview/spellbook3d/spellbookData.ts`（施法者、15 道法术、环阶统计、学派元数据、图标）；准备状态保存在页面内存中。

## Meshy 资产管线

| 步骤 | 调用 | 模型 / 参数 | 积分 | 结果 |
| --- | --- | --- | --- | --- |
| 参考图 | `text_to_image` | `nano-banana-3`，1:1 | 4 | `art/ref-book.png`（1024×1024）：古铜金饰 + 大理石封面 + 星空蓝宝石的星象魔典 |
| 3D 生成 | `image_to_3d` | 几何 `latest`（Meshy 7.5），贴图 `meshy-7` 2K PBR，`target_polycount` 30,000，`auto_size` | 30 | `assets/grimoire.glb`：30,000 三角面，1 材质 3 贴图（基础色 / 法线 / 金属度-粗糙度） |
| 网页优化 | 本地脚本 `tmp/meshy/optimize_book_glb.mjs` | 基础色 2048 q88 JPEG；法线 1024 q92 JPEG；ORM 1024 q86 JPEG | 0 | 14.74 MB → **2.63 MB** |
| 合计 | | | **34** | 余额 2466 → 2432（Premium 下载不限量） |

- 任务 ID：参考图 `01a2a868-ff6e-76f5-8fc6-9df1ffd804a0`；3D `01a2a869-7b53-7591-a915-91ddc125196d`。
- 原始 GLB 备份：`tmp/meshy/glb-original/grimoire.glb`；任务 JSON：`tmp/meshy/book-img.json`、`tmp/meshy/book-3d.json`（仅本地留档）。
- 展示资源：Meshy 缩略图 `assets/grimoire-thumb.png`；原型截图 `shots/*.jpg`（1440×900）：`astral.jpg` / `candle.jpg` / `prism.jpg` 为三套展开后的阅读态，`*-lobby.jpg` 为主界面入口态，`astral-opening.jpg` 为星穹魔典封皮壳开卷帧；烛影秘卷另有 `candle-opening.jpg`（开卷时题名页在 WebGL 叠层中卷起）、`candle-turn.jpg`（环阶切换时曲面纸页飞过书脊）、`candle-scene.jpg`（合上后的书房与 Meshy 文房道具）。
- 真实尺寸：约 24.7 × 30.0 × 7.7 cm（高 × 宽 × 厚）；场景中按比例归一化后摆放。

### 展开骨架的封面壳（`assets/grimoire-lid.glb`）

`image_to_3d` 的合书是一整块融合网格（1 node / 1 mesh / 0 skin，没有铰链与独立封皮），无法直接翻开。为了让「开卷」也使用 Meshy 的美术，而不是 Canvas 重画的封皮，骨架的前封皮**直接从 Meshy 合书模型上裁下来**：

| 步骤 | 工具 / 脚本 | 说明 | 积分 | 结果 |
| --- | --- | --- | --- | --- |
| 裁切前封皮壳 | `tmp/meshy/carve-cover.mjs` | 选出合书中 z > 0.0245 的前封皮三角面（含卷草浮雕、星盘、宝石、书扣与书脊包裹边），保留原 UV 与 PBR 贴图，重映射到骨架的铰链局部坐标（宽高比例 0.865 的轻微横向收窄以匹配 670×950 的书页比例） | 0 | `tmp/meshy/cover-shell.glb`：11,395 三角面 / 8,779 顶点 |
| 压缩 | `tmp/meshy/optimize_cover_glb.mjs` | 基础色 1024 q88、法线 1024 q90、ORM 512 q85（JPEG），索引收窄为 uint16 | 0 | 2.16 MB → **1.05 MB** |
| 试过但未采用 | `texture_model` ×4 | meshy-7（参考图 / 提示词）与 meshy-n1 给骨架平面盖重新生成贴图：分别得到棕褐色做旧版画、暗色石纹 + 平涂金、拉伸色条，均不能还原概念图的白色大理石 + 古铜金 + 蓝宝石，因此改为直接裁真实封面 | 40 | 任务 `01a2a8ac-6364-7396-b692-20baa39fbe49`、`01a2a8ad-b5a8-7594-98dc-025c6e102200`、`01a2a8b0-1081-7110-899c-9f943b105ca8`、`01a2a8b0-a84d-73c5-b75b-91254be88514` |

余额 2432 → 2392（4 次 texture_model 试错）。

封面壳在运行时挂到 `bookRig` 的 `flip`（铰链）组：它随前封皮一起绕书脊旋转 180°；程序化的前封皮、角板、星盘环、宝石、书扣、书脊管与金箍会在壳加载完成后隐藏（壳自带书脊包裹与书扣，避免穿插），页芯与封面内侧仍由程序化页块 + 大理纹衬纸背板承担。壳加载失败时自动回退到原先的 Canvas 封皮。

### 原型 B 的书房陈设（第二组 Meshy 资产）

烛影秘卷原本的书桌与蜡烛是程序化平面 / 圆柱体，质感偏弱；后来改为整套 Meshy 书房家具：雕花书桌（绯红皮面 + 黄铜包角 + 鹰爪脚）、两座黄铜三枝烛台（未点燃蜡烛，火苗与点光源由场景挂到烛芯位置）、三组哥特书架墙（装满古籍、星盘、水晶球、药水瓶）。三件都是 `nano-banana-3` 概念图 → `image_to_3d`（几何 `latest` + 贴图 `meshy-7` 2K PBR）→ 本地压缩：

| 步骤 | 调用 / 脚本 | 参数 | 积分 | 结果 |
| --- | --- | --- | --- | --- |
| 书桌参考图 | `text_to_image` | `nano-banana-3`，1:1 | 4 | `tmp/meshy/art/desk-img.png`（1024×1024） |
| 烛台参考图 | `text_to_image` | `nano-banana-3`，1:1 | 4 | `tmp/meshy/art/candelabra-img.png` |
| 书架参考图 | `text_to_image` | `nano-banana-3`，1:1 | 4 | `tmp/meshy/art/bookshelf-img.png` |
| 书桌 3D | `image_to_3d` | `latest` + `meshy-7` 2K PBR，`target_polycount` 30,000 | 30 | `assets/study-desk.glb`：30,000 面，约 1.91 × 0.86 × 1.08 m |
| 烛台 3D | `image_to_3d` | 同上，`target_polycount` 20,000 | 30 | `assets/candelabra.glb`：20,000 面，约 1.25 × 1.90 × 0.57 m；三支烛芯坐标见下 |
| 书架 3D | `image_to_3d` | 同上，`target_polycount` 30,000 | 30 | `assets/bookshelf.glb`：30,000 面，约 1.90 × 1.67 × 0.23 m（三栏哥特书架墙） |
| 网页优化 | `tmp/meshy/optimize_prop_glb.mjs` | 书桌基础色 2048 q84 / 法线 1024 / ORM 512；烛台与书架 1024 / 1024 / 512（JPEG），索引收窄 uint16 | 0 | 书桌 2.10 MB、烛台 1.22 MB、书架 2.25 MB（原始各约 13.5 MB） |
| 未采用 | `text_to_image` ×4（整幅书房背景画） | nano-banana-3 / 2-1 / pro 均输出透明底、内容残缺的房间图（RGB 与 alpha 错位） | 21 | 改为 3D 书架墙 + 灯光，反而有真实视差与投影 |
| 合计 | | | **123** | 余额 2392 → 2269（Premium 下载不限量） |

- 任务 ID：书桌图 `01a2a926-1aaf-770b-8018-d01cda8fbddc` → 3D `01a2a926-e02f-755a-a576-d26693a2cbb3`；烛台图 `01a2a926-1ab5-7367-bf46-acfb5ed6b952` → 3D `01a2a926-e03a-762b-9eb5-38846f699a97`；书架图 `01a2a928-d9a3-76d0-96ec-e739710b88c2` → 3D `01a2a929-49a8-7613-804e-772dba8d7091`；原始 GLB 与脚本在 `tmp/meshy/`（仅本地留档）。
- 场景摆放（`candle.ts:boot()`）：`loadProp()` 统一归一化为「高 1、底在 y = 0、XZ 居中」；书桌按宽 7.0 缩放（桌面即 y = 0，鹰爪脚落在 y ≈ -3.17 的地板上）；书架高 4.4，三组克隆排在书桌后（z ≈ -3.55 / -3.78，两侧略斜）；烛台高 1.58 / 1.40 放在书桌后缘左右。
- 烛台火苗：用 `tmp/meshy/inspect_glb.mjs clusters` 对模型顶部顶点聚类得到三支烛芯的归一化坐标（-0.2545 / 0.0011 / 0.2532，y 0.93 / 1.00 / 0.93），`addCandelabra()` 在这些位置挂火焰面片 + 光晕精灵，并给每座烛台一盏摇曳的暖色点光源（`#ff9c45`）。翻开时 `candleFlare` 让六支火苗与光晕一起骤然变亮。
- 展示截图（1440×900，Chromium SwiftShader 软件渲染、`tmp/qa-shots2.mjs` 暂停 rAF 捕捉半空翻页帧）：`shots/candle-lobby.jpg`、`shots/candle-opening.jpg`、`shots/candle.jpg`、`shots/candle-turn.jpg`、`shots/candle-scene.jpg`；旧的 `candle-low.jpg` 已随桌面道具更新移除。
- 灯光：暖色主光（带 1024 阴影贴图）+ 冷色月光方向光 `#86a8ff` + 暖色炉火点光（左后）+ 冷色月光反弹点光（右后）+ 中央暖点光 + 两盏烛台点光，共 8 盏（含半球光）；`FogExp2('#150c07', 0.032)` 做书房纵深。Bloom 阈值调至 0.9 并把 3D 书页底衬调暗（`color: '#cfb995'`），避免翻页淡入时纸张泛白雾。
- 旧素材移除：平面木纹桌面、丝绒桌旗、程序化圆柱蜡烛与方盒旧书堆；原先程序化的墨水瓶、羽毛笔（形似树叶）、火漆印章、卷轴与散页羊皮纸也已全部换成 Meshy 3D 模型（见下节）。

### 原型 B 的文房道具与翻页羊皮纸（第三组 Meshy 资产）

为去掉桌面道具的「程序化感」，用同一管线生成了五件文房道具（`nano-banana-3` 概念图 → `image_to_3d` 几何 `latest` + 贴图 `meshy-7` 2K PBR，`target_polycount` 20,000，`enable_pbr`）：

| 资产 | 概念图 4 积分 | 3D 30 积分 | 网页优化后 | 归一化尺寸（高 1） |
| --- | --- | --- | --- | --- |
| 玻璃墨水瓶 + 黄铜瓶塞 | `tmp/meshy/art/inkwell-img.png` | `assets/inkwell.glb` | 1.03 MB（基础色 1024 / 法线 1024 / ORM 512） | 0.64 × 1 × 0.64 |
| 鹅毛羽毛笔 + 黄铜笔尖 | `tmp/meshy/art/quill-img.png` | `assets/quill.glb` | 0.81 MB（1024 / 512 / 256） | 0.68 × 1 × 0.06（斜置在 XY 平面） |
| 缎带火漆卷轴捆 | `tmp/meshy/art/scrolls-img.png` | `assets/scrolls.glb` | 0.84 MB（1024 / 512 / 512） | 2.83 × 1 × 1.22（长轴在 X） |
| 手撕羊皮纸散页堆 | `tmp/meshy/art/sheets-img.png` | `assets/sheets.glb` | 0.79 MB（1024 / 512 / 512） | 11.59 × 1 × 10.01（平摊，按 0.12 缩放 ≈ 1.39 × 1.20 m） |
| 木柄黄铜火漆印章 | `tmp/meshy/art/stamp-img.png` | `assets/wax-stamp.glb` | 0.69 MB（512 / 512 / 256） | 0.31 × 1 × 0.31 |

- 合计 **174 积分**（6 张概念图，其中一张全幅羊皮纸纹理仍被图像模型输出为透明底而弃用；5 件 3D），余额 2269 → 2095。
- 任务 ID：墨水瓶图 `01a2a95f-d314-7372-a15f-50cd24d43506` → 3D `01a2a960-5ca0-77f9-b3f0-9359982e233f`；羽毛笔图 `…d326-77b4-bafc-d95d76c560e1` → 3D `…5cb0-740e-a869-fc97bf6adc6b`；卷轴图 `…d322-738d-af2e-ee7d5c041774` → 3D `…5cb0-755b-8916-c1a9c6f976e3`；散页图 `…d337-7494-a65f-d8d81e50ecc7` → 3D `…5cbb-7331-b316-b6776bdc0ac6`；火漆印章图 `…d487-76ae-b3c4-49a7a07ceade` → 3D `…5cac-7477-a4b5-03b3a66ea556`（完整 ID 见 `tmp/meshy/art/*-3d.txt`）。
- 摆放（`candle.ts:placeDeskProps()`）：`loadProp()` 沿用统一归一化；羽毛笔因原模型竖立在 XY 平面，额外绕 X 旋转 −90° 平放在左侧纸堆上（并用 `DoubleSide` 修复薄片背面）；火漆印章立在右侧纸堆上，卷轴捆在书前右侧，墨水瓶在左前。摆放坐标按 1440×900 主界面镜头反算，避免被左右羊皮纸信息卡遮住。

### 真 3D 翻页与羊皮纸重做

- **纸张生成（`parchment.ts`）**：新增程序化羊皮纸 `createPaperCanvas()`（暖色渐变底、大块云斑、帘纹与链线、短纤维、细颗粒、霉斑簇、茶渍环、磨损边与四角污渍）与手撕毛边蒙版 `createDeckleMask()`；`applyDeckle()` 把蒙版打进画布 alpha。两张 670×950 的活页纸把毛边直接烘焙进带 alpha 的 WebP，以 data URL 注入 `#spread` 的 `--paper-left / --paper-right` CSS 变量，`.pg` 的透明撕裂边自然露出下方 3D 书页的旧纸边与手绘双线框（不用 CSS `mask-image`，避免大页面变换时软件合成卡顿）。删除了原先的 SVG `feTurbulence` 噪点叠层（纸张本身已有颗粒与纤维）。
- **3D 页块（`bookRig.ts`）**：左右页芯由「整块方块」改为多层页块：底部页芯 + 4 层逐层内缩、带微小错位与偏转的薄纸叠层，最上层用新的旧纸纹 `paintPageTop()`，侧边用 512×128 的页边纹 `paintPageEdge()`（细密纸层 + 深色缝线 + 烫金反光），从拖拽低角度看得出真正的书页厚度；`paintPageTop()` 不再画金框与星盘，改为旧纸 + 手绘双线 + 书脊阴影。
- **WebGL 3D 卷曲纸页（`candle.ts`）**：翻页不再是 DOM 贴片或投影切片。页面新增 `#leaf-canvas` 叠层（`z-index: 30`）与第二个 `WebGLRenderer`（透明底、ACES、与主场景共用同一台 `camera`）；`leafScene` 用半球光 + 暖色主光 + 暖填充 + 冷月光边缘光 + 两盏烛台点光模拟书房，`MeshStandardMaterial` 带 256² 纸纹 `bumpMap`（repeat 4×5，`bumpScale 0.5`），正反面分别用 `FrontSide` / `BackSide` 材质共享同一张几何体。纸页网格为 45×9 顶点（44×8 细分）：对每行高度 `v∈[0,1]` 积分切线角 `φ(u) = A + bendRow·(0.5 − u)`（`A = progress·π`，`bendBase = 0.92·sin A`，`bendRow = bendBase·(0.84 + 0.32v) + 0.06·sin A·sin(πv)`），不同高度弯曲略异，得到不是完美圆柱的柔性纸面；每帧更新顶点并 `computeVertexNormals()`，网格跟随 `rig.spreadLocal(0.93)` 的书脊与页面范围。纸页贴图由 Canvas 现场绘制并缓存：左页列表（`paintLeafList`）、右页法术详情（`paintLeafDetail`，复用法术数据、真实描述文本自动换行）、开卷题名页（`paintLeafTitle`）；背面用 `mirrorCanvas()` 水平镜像，翻到左页后文字正读；只给已解锁 0–3 环预生成详情 / 背面列表贴图，题名页正反各一张。`.cd-leaf-shade` 阴影带仍随进度扫过双页；`rAF` 停顿关闭后 `leafRenderer.clear()` 并隐藏画布，阅读态不增加渲染开销。
- **字体与清晰度**：翻页图稿在 896×1270 画布上按 512×726 逻辑坐标绘制（`ctx.scale(1.75, 1.75)` 超采样），Canvas 字体显式写全回退栈 `Cinzel, "Noto Serif SC", serif`（原先把中文画在仅 `Cinzel, serif` 的字体里，中文会落到系统 serif，部分环境出现缺字 / 字体不一致）；只用实际导入的字重（Noto 400/600/700、Cinzel 500/600/700），并在 `preparePaperSurfaces()` 前用 `document.fonts.load()` 显式加载 700/600/400 中文与 Cinzel 字重，避免 Canvas 用回退字体抢跑。贴图设置 `SRGBColorSpace`、`LinearMipmapLinear` 与最大各向异性；翻页材质在 boot 时用题名页贴图 `leafRenderer.compile()` 预热，首次翻页不卡顿。活页 DOM 增加 `text-rendering: geometricPrecision`，在矩阵透视变形下字形更平滑；`Cinzel 400` 未引入，保持现有 500 字重的界面观感不变。
- **开卷题名页**：`opening` 阶段在封皮翻开后（进度 0.72–0.99）自动翻落一页题名页（烛影秘卷 / Candlelit Codex / 奥术星环 / 艾琳·星歌 的法术书），让封面打开后有真正的「翻页落定」过程；之后阅读态每切一次环阶，右页翻到左页，书页落下时在 `.cd-leaf-shade` 上扫过一条跟随进度的阴影带。

## 3D 侧实现要点

- **合上与展开分工**：合上 / 主界面状态直接显示 Meshy 模型（PBR 贴图 + 环境光照 + bloom）；展开瞬间模型旋转收缩 + 闪光 + 粒子，铰链骨架（`bookRig.ts`）接替完成开卷，其前封皮就是上面裁出的 **Meshy 封面壳**（`assets/grimoire-lid.glb`），所以合书 → 开卷的交接在美术上连续。合上动画反向交接。
- **可开合古书骨架（`bookRig.ts`）**：`flip` 组以书脊为轴，`setOpen(t)` 让「前封皮 + 左页芯」旋转 180°，同时整体平移使展开后书页居中。骨架本体：封底、书脊（含金箍）、左右页芯（多层错位薄页叠出的页块，见上节）、前封皮（Meshy 封面壳；未加载或加载失败时用 Canvas 绘制的备用封皮 + 角板 / 星盘环 / 宝石 / 书扣）、衬纸背板（盖住壳内侧，翻开后成为左封皮内衬）。左右页芯顶部是旧纸纹理，展开后由投影贴合的 DOM 书页覆盖。
- **DOM 页面贴合**：书页内容用固定逻辑尺寸（1340×950，单页 670×950）的 HTML 排版；每帧把书页平面的四角经相机投影到屏幕，用四点透视变换（`warpQuad`）写入 `matrix3d`，浏览器直接栅格化清晰文字并按透视变形——既保留可点击 / 可滚动 / 可访问的网页排版，又像是印在 3D 书页上。翻页改由 WebGL 叠层里的 3D 曲面纸页承担（见上节），其它原型仍用单叶 `leafLocal` 四边形。
- **共享 3D 套件（`spellbookKit.ts`）**：渲染器 / ACES 色调映射 / 软阴影、EffectComposer + UnrealBloomPass + OutputPass、RoomEnvironment 环境光、Meshy GLB 加载与归一化（`loadGrimoire` 归一化高度；`loadProp` 通用道具：高 1、底在 y = 0、XZ 居中并缓存）、Canvas 符文纹理（arcane / celestial / circuit 三种风格）、符文环、星野、漂浮尘埃、SparkBurst、OrbitCam（拖拽 / 滚轮 / 自动环绕 / 鼠标视差）、四点投影贴合工具。`parchment.ts` 提供程序化羊皮纸与手撕毛边蒙版，`bookRig.ts` 与 `candle.ts` 共用。
- **无额外 UI 库**；字体沿用项目已有 `@fontsource/cinzel`、`@fontsource/cinzel-decorative`、`@fontsource/noto-serif-sc`；法术图标复用项目 `public/images/spells/svg/*.svg`（经 `@/utils/spellIcons`）；立绘复用 `public/demo-camp-3d/portraits/elin.webp`。

## 源码

- 数据与图标：`src/preview/spellbook3d/spellbookData.ts`；图标在共享套件 `src/components/game/spellbook3d/kit/icons.ts`
- 共享套件（`src/components/game/spellbook3d/kit/`）：`spellbookKit.ts`（渲染、纹理、粒子、相机、DOM→3D 投影）、`bookRig.ts`（可开合古书）、`parchment.ts`（羊皮纸与毛边）、`math.ts`、`icons.ts`（原型与正式游戏共用）
- 原型 A：`astral.ts` + `astral.css` + `demo-spellbook-3d-astral.html`
- 原型 B：`candle.ts` + `candle.css` + `demo-spellbook-3d-candle.html`
- 原型 C：`prism.ts` + `prism.css` + `demo-spellbook-3d-prism.html`
- 图鉴：`gallery.ts` + `gallery.css` + `demo-spellbook-3d.html`

## 正式接入（已上线到 V4 叙事页法术书弹窗）

- `src/components/game/Spellbook3DDisplay.vue`：替换 `V4Panels.vue` 里的 `SpellbookDisplay`（props 契约一致：`player / party / slotTotals / slotUsage / declaredOnly / operate / @close`）；打开弹窗后自动播开卷动画，Esc / 「合上秘卷」/ 点遮罩先播合书动画再关闭；无 WebGL、`prefers-reduced-motion`、窄屏（< 720px）或场景启动失败时回退到原 `SpellbookDisplay`。
- `src/components/game/spellbook3d/candleStage.ts`：根容器作用域的烛影舞台引擎（按需动态加载 three.js），负责开卷 / 合卷 / 曲面纸页翻页 / DOM 页面贴合。
- `src/components/game/spellbook3d/leafArt.ts`：翻页纸叶的 Canvas 图稿（题名页、环阶列表页、法术批注页），由真实法术数据驱动。
- `src/components/game/spellbook3d/spellbook3d.css`：全部样式限定在 `.sb3d-root` 下，并屏蔽全局金色渐变标题对内页墨色文字的影响。

## 已知边界与接入建议

- 原型页仍是前端原型：准备状态只存在页面内存，刷新即重置；正式接入见上节 `Spellbook3DDisplay.vue`（真实法术书数据与 `operate` 回调）。
- 3D 资源从 `/demo-spellbook-3d/` 静态路径加载，需通过 dev server（或把 `public/` 挂在同路径的静态服务器）访问，不要 `file://` 直接打开；原型页不支持 WebGL2 时会停在加载提示（正式页回退到经典法术书）。
- 三套原型按桌面 1440×900 设计（≤1100px 有简化的 lobby 布局；书页展开态需要足够宽的视口）。
- 接入正式法术书时可保留现有 `SpellbookDisplay` 的数据计算（`buildUserVisibleSpellCatalog`、法术位、`operate` 回调），把渲染层换成本套 3D 壳：主界面入口 → 展开 → 双页；准备 / 取消准备、记忆法术等动作继续走现有 `operate` 通道。若作为独立弹窗（`V4Panels` 的 `spells` modal）接入，建议弹窗打开即播放展开动画，关闭按钮复用合上动画。
- 烛影秘卷的静态资源约 13.4 MB（魔法书 2.6 + 封面壳 1.05 + 书桌 2.10 + 烛台 1.22 + 书架 2.25 + 文房五件 4.16 MB），首次进入需等待加载条走完；程序化活页纸与 10 张 896×1270 翻页贴图（共享同一张底纸生成）在 boot 时于主线程生成。
- 翻页过程由独立的 WebGL 叠层画布承担（仅纸页出现时渲染，第二个 WebGL 上下文常驻），屏幕阅读器只能读到静态 DOM 双页；正反页内容在翻页过半（progress ≥ 0.5）时切换到目标环阶，阅读态 DOM 本身保持可访问与可交互。
- 软件渲染（无 GPU）下帧率较低，动画按真实时间播放但受每帧 `dt` 上限（0.05s）节制，会显得慢；正常 GPU 浏览器为流畅 60fps。
- 首次通过冷启动的 dev server 访问时，Vite 的依赖预构建可能触发一次自动刷新，导致首次字体加载失败（项目现有 `demo-camp-3d-*` 页同样如此）；刷新页面或再次进入即可恢复。
