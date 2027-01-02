# 3D 营地原型（D&D 2024 × Meshy）

三套可独立打开的可交互 3D 营地原型，沿用现有营地页（`src/views/V4CampView.vue`、`src/components/camp/campTabs.ts`、`src/preview/campPreviewSeed.ts`）的设施骨架与演示档数据：

| 原型 | 入口 | 气质 |
| --- | --- | --- |
| A · 余烬长夜 / EMBERLIGHT | `/demo-camp-3d-ember.html` | 全屏电影感长夜营地 + 暗色玻璃金边 HUD |
| B · 烛卷营地 / CANDLEWICK | `/demo-camp-3d-candle.html` | 正交浮岛沙盘 + 羊皮纸手记式界面 |
| C · 星界秘营 / ASTRAL HAVEN | `/demo-camp-3d-astral.html` | 悬浮黑曜石法阵 + 极光/浑天仪/星图 HUD |
| 图鉴入口 | `/demo-camp-3d.html` | 三套原型对比、Meshy 资产管线与选型建议 |

> 开发环境由项目现有 Vite dev server（`npm run dev`，端口 5173）直接提供。原型页与仓库里的 `demo-*.html` 一样是独立演示页，不写入真实存档。

## 功能范围（三套一致）

- 五个设施：队伍（留营 / 召回、角色卡）、工坊（选择配方并开工）、法术书（法术详情 + 施放预览特效）、抄写（扣 50 金币、记入抄写队列）、神龛（支付 500 金币复活塞拉斯）。
- 时间行动：短休（选生命骰，1 小时）、长休（8 小时，全员回满）、过一天（完成当前工坊项目并推进一天）。
- 角色数据直接取自 `campPreviewSeed.ts` 的演示档：艾琳·星歌与 5 名同伴、工坊「治疗药水」、抄写卷轴、倒下的塞拉斯·铁誓。
- 立绘复用现有资源：`src/assets/preview/camp-player.webp`、`camp-fallen.webp`、`src/assets/preset-companions/*.webp`，复制在 `portraits/`。
- 所有场景、火焰、余烬、法阵、极光、浮岛、UI 与交互均为程序化实现；无额外 UI 库。

## Meshy 资产管线

5 件道具均使用：`nano-banana-3` 参考图（4 积分）→ `meshy-smart-topology-latest` quad 几何（10 积分，目标 8,000–10,000 面）→ `meshy-n1` 2K 贴图（10 积分）。单件 24 积分，共 **120 积分**（Premium 下载不限量）。

营地树林（追加，替换原先的程序化锥形松林）：同一管线，参考图 5 张（4 棵保留 + 1 张最初古苔橡试稿，5 × 4 = 20 积分）→ 5 次 `meshy-smart-topology-latest`（5k–8k quad）+ `meshy-n1` 2K（5 × 20 = 100 积分），共 **120 积分**。最早的古苔橡树冠重建过碎已弃用，改用「密冠古橡 + 枯枝古树」两张更 3D 友好的候选。

营火重制（第二轮）：原 `hearth.glb` 用的是带烟雾、毛毯和铜杯的参考图，Meshy 把壶后烟雾重建成了实体白条带（水壶旁边那个“挡着的东西”）。重画一张无烟、无蒸汽、无毯子、无土台的参考图（`nano-banana-3` 4 积分），再用 `meshy-smart-topology-latest` 7k quad + `meshy-n1` 2K（20 积分）生成，共 **24 积分**；新 `hearth.glb` 15,590 三角面 / 1.00 MB，只保留符文石环、柴堆、铁三脚架与吊锅。

低模尝试：为加密森林用 `meshy-t2.5` 按原参考图生成过 4 棵低模（4 × 15 = 60 积分），但树冠/枝干碎裂明显，全部弃用；最终改用本地 `meshoptimizer` 对 4 棵高模做 40% 减面得到 `tree-*-lod.glb`（无额外 Meshy 费用）。项目累计 **324 积分**，当前账户余额 1891。

| 资产 | 文件 | 三角面 | 优化前 PNG GLB | 优化后 JPEG GLB | 参考图任务 ID | 3D 任务 ID |
| --- | --- | --- | --- | --- | --- | --- |
| 星燧石环营火（重制） | `assets/hearth.glb` | 15,590 | 5.54 MB | 1.00 MB | `01a2ad8f-7782-7478-9140-13e56ff78690` | `01a2ad90-4de0-741c-9eff-7d57f648dcab` |
| 星纹旅者帐篷 | `assets/tent.glb` | 20,079 | 6.10 MB | 1.52 MB | `01a2a6db-5188-70ff-8149-b08601fb271b` | `01a2a6dc-0985-72e2-9614-3ab2e990b7dc` |
| 篷布补给货车 | `assets/wagon.glb` | 19,903 | 6.22 MB | 1.75 MB | `01a2a6db-5720-710a-b350-9fa2d7987256` | `01a2a6dc-0f14-71bb-9635-b6d100a2cfe6` |
| 青符文神龛 | `assets/shrine.glb` | 15,867 | 6.15 MB | 1.22 MB | `01a2a6db-5e9f-77de-8169-3fbed4c4a43c` | `01a2a6dc-15c7-76d0-8e91-b8dbd4ce7b1c` |
| 炼金工坊长案 | `assets/workbench.glb` | 17,369 | 6.10 MB | 1.49 MB | `01a2a6db-6563-7639-b7a6-274363a839c3` | `01a2a6dc-1aee-761a-9b2e-25f24626f489` |
| 余烬哨兵松 | `assets/tree-sentinel.glb` | 11,837 | 5.97 MB | 1.09 MB | `01a2ad82-6ecc-7009-a77e-9b422adc2dc1` | `01a2ad82-ec96-72a1-afb5-d59b87f7daef` |
| 雾枝冷杉 | `assets/tree-mist.glb` | 8,078 | 5.45 MB | 0.80 MB | `01a2ad82-7523-714d-ab08-3b6c2b50b9a5` | `01a2ad82-f48e-7525-ba60-a058b43d2221` |
| 古苔密冠橡 | `assets/tree-oak.glb` | 19,302 | 5.95 MB | 1.34 MB | `01a2ad84-3b1b-70f4-9e9e-b18a65a85545` | `01a2ad84-a62d-75f8-92df-1bd3d8d71709` |
| 枯枝守望者 | `assets/tree-snag.glb` | 14,628 | 4.99 MB | 1.02 MB | `01a2ad84-40dc-77e6-b5e6-a6e593019447` | `01a2ad84-ad34-75bb-bcb9-ba7222eff3f1` |

- 原始参考图：`art/ref-*.png`；Meshy 缩略图：`assets/*-thumb.png`；总览截图与树林资产拼图：`shots/*.jpg`（`tree-assets.jpg` 为 4 棵树缩略图 2×2）。
- 丢掉的试稿：初版古苔橡（参考图 `01a2ad82-7ae8-77c1-a973-31b292a08717` / 模型 `01a2ad82-fa33-73a0-83e4-291b2990b0f2`）树冠重建为离散薄片，未保存进项目；4 棵 `meshy-t2.5` 低模同样已弃用。
- 本地 LOD：`assets/tree-*-lod.glb` 由 `meshoptimizer` 把高模减到 40% 三角面（哨兵松 4,734 / 冷杉 3,231 / 密冠橡 7,719 / 枯枝 5,851），贴图 1024 JPEG，4 个文件共约 2.4 MB（脚本 `tmp/meshy-trees/make_tree_lods.cjs`，仅本地留档）。
- 优化方式：将 GLB 内嵌的 2K PNG 贴图转成 2048 JPEG 并重写 bufferView；5 件道具约 7 MB（含重制营火 1.00 MB），4 棵高模树约 22.4 MB → 4.25 MB。几何、UV 未改动。

## 源码

- 共享：`src/preview/camp3d/campData.ts`、`campKit.ts`（GLB 加载/归一化、火焰/余烬/萤火/烟雾着色器、符文环、极光、星云、松林、后期 Bloom）、`emberMeta.ts`（镜头预设 / 设施热点 / 天光映射）、`src/components/camp/campIcons.ts`。
- 原型 A：`src/preview/camp3d/ember.ts` + `ember.css`；场景舞台 `src/preview/camp3d/emberStage.ts`（独立原型与正式营地共用）
- 原型 B：`src/preview/camp3d/candle.ts` + `candle.css`
- 原型 C：`src/preview/camp3d/astral.ts` + `astral.css`
- 图鉴：`src/preview/camp3d/gallery.ts` + `gallery.css`

## 正式营地接入（V4CampView）

- 正式营地页 `src/views/V4CampView.vue` 已接入余烬长夜外壳：全屏 3D 舞台（`emberStage.ts`）+ 暗色玻璃金边 HUD（`src/components/camp/emberCamp.css`）。
- 左侧设施轨直接来自真实 `campTabs` 注册表（徽标、可见性、禁启用逻辑不变）；右侧画册面板嵌入原队伍 / 工坊 / 法术书 / 抄写 / 神龛页签；所有动作仍经 `ctx.run` 走真实控制器与 IndexedDB 本地事务。
- 底部短休 / 长休 / 过一天、左下聚焦卡、右上时钟与真实存档联动；长休 / 过一天后舞台天光随 `clockAt` 自动切换长夜 / 拂晓 / 白昼。
- 3D 舞台按左侧裸露区域构图（`setFocusCenter` 光学轴偏移），切页签自动运镜；场景热点可点击切换设施；WebGL 初始化失败时退回静态背景，不影响营地操作。
- 正式营地「队伍」等镜头使用 `EMBER_CAMP_CAMERA_PRESETS`（`emberMeta.ts`），把篝火放在左侧露出区域中央，修复此前篝火被设施轨压住/偏出画面的 3D 构图问题；营火已换成无烟、无杂物重制版。
- 树木改为 `addMeshyForest`：近景 14 棵高模 + 中景 22 棵 LOD + 远景 28 棵 LOD + 18 棵灌木/幼树 LOD，共 **82 棵树**，按变体合并成 8 个 `InstancedMesh`（高模 4 + LOD 4），替代程序化锥形松林。
- 独立原型页 `/demo-camp-3d-ember.html` 保留，与正式营地共用 `emberStage.ts`。

## 原型差异速览

- **A 余烬长夜**：透视镜头、全屏夜林空地、Bloom、火光 + 冷月光；切页签自动运镜，点击场景光点聚焦；长休 / 过一天会把场景从夜晚过渡到拂晓 / 清晨。森林由 Meshy 生成的 4 种树（哨兵松、冷杉、密冠橡、枯枝）组成，82 棵树分层围成密集丛林。
- **B 烛卷营地**：正交镜头、浮岛沙盘（岩层、草地、池塘、松林、浮石、远景浮岛）；7 枚肖像棋子 + 5 枚设施图钉；黄昏 / 入夜 / 拂晓时间轮盘；手记与待办随操作更新。
- **C 星界秘营**：透视镜头、黑曜石法阵平台、极光、星云、三重浑天仪光环、悬浮 d20、水晶簇；底部扇形行动轮盘与「星辉」潮汐开关；施法 / 休整 / 复活触发地面法阵扩散。

## 已知边界

- 均为前端原型：数据保存在页面内存，刷新即重置；不接真实营地事务与存档。
- 3D 资源从 `/demo-camp-3d/` 静态路径加载，需通过 dev server（或把 `public/` 挂在同路径的静态服务器）访问，不要直接 `file://` 打开。
- 高性能 GPU 上 60fps；无 WebGL2 的设备会显示错误页。
- 营地现在一次加载 5 件道具 + 4 棵高模树 + 4 棵 LOD 树共 13 个 GLB（约 13.9 MB），82 棵树为静态实例（无骨骼）；低端设备首次进入营地会慢一点。
