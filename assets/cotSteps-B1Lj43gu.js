import{A as f}from"./currencyDenominations-D8I9T43o.js";function b(s,n,l=3){const o=s.filter(t=>{var e,r;return!t.pending&&(t.materials??[]).every(i=>{var g;return((g=n.availableMaterials)==null?void 0:g[i])===!0})&&(t.resident||!!t.trigger&&((e=n.signals)==null?void 0:e[t.trigger.signal])===!0&&(((r=n.utterancesSinceLast)==null?void 0:r[t.tag])??1/0)>=(t.trigger.cooldown??0))}),a=o.filter(t=>{var e;return!t.resident&&((e=t.trigger)==null?void 0:e.slot)==="counted"}),c=new Set([...a].sort((t,e)=>{var r,i;return(((r=t.trigger)==null?void 0:r.priority)??1/0)-(((i=e.trigger)==null?void 0:i.priority)??1/0)}).slice(0,l).map(t=>t.tag));return o.filter(t=>{var e;return t.resident||((e=t.trigger)==null?void 0:e.slot)!=="counted"||c.has(t.tag)})}const v=[{tag:"intent",label:"玩家意图解析",prompt:`只从最后一条【玩家本轮输入】识别本轮任务，不能把历史对话中的动作当作新指令。
若本轮输入是【战斗结束·胜利/败退】，它是引擎已结算的战果：承接战后状态，不重演开战，不重新生成敌人，也不补写战斗动作或掷骰结果。
本轮输入说的是：
玩家的意图是否模糊，如果比较模糊综合上下文，分析他真正的意图可能是：
判断玩家的口吻是否是命令式口吻，命令式口吻（"守卫放我进去了"）一律降格为"尝试"：`,sensitivity:"visible",resident:!0},{tag:"stop_check",label:"剧情分析",prompt:`概括最近20轮的剧情发生了什么（依据【近期剧情梗概】与上文对话历史，没有的别编）：
                 玩家角色（PC）的行为是否需要检定：
                 需要检定→检定前的正文要演到哪个悬念点停笔（说辞刚出口/手刚伸向锁孔/剑刚出鞘——只演出手，不写结果）：`,sensitivity:"visible",resident:!0},{tag:"canon_beat",label:"模组承接",prompt:`依据当前实际区域、可用出口和已经落账的事件回应玩家，不把书籍顺序当作游玩顺序。
                 当前内容承担危险、交流、调查、后果或收束中的什么作用？战斗结束后先承接环境变化、幸存者反应和交流机会，再交回选择。
                 条件不成立的事件不演出；遇敌、敌对态度和候选名单不等于交战。帮助、交涉与已经接受的陪同在离开叙事片段后仍有效。
                 玩家实际移动到相邻区域用 move_party 的 toLocationId；返回切片列出的已知地点也可直接填写最终 toLocationId，由引擎沿开放旧路连续推进，无需要求玩家逐个确认中间地点。其它长途分段旅行用 travel_to。同一实际区域的叙事焦点变化可以用 toSceneId，但不是旅行，也不代表开战。
                 只引用切片提供的合法 id、可用通路和已满足条件的内容；不要自编替代内容，不要求清空所有遭遇。确认移动成功后才描述抵达，目的地交互等待新切片。
                 任务逐目标记录；已配置条件的目标、章节成果与里程碑由引擎自动结算。开放语义目标只申报实际完成的 objectiveId，不能用一次 advance_quest 代替整项任务。物品真正交付时用 remove_item 并填写 toNpcId，成功出库才记交付。
                 亲密/nsfw场景进行中不引入无关模组事件打断，待自然收束后再处理。`,sensitivity:"folded",resident:!0,materials:["sceneSlice"]},{tag:"persona_anchor",label:"角色一致",prompt:`照【主角设定】一句话复述主角是谁（身份基线行；块没注入就写"无"）：
                 本段会开口或有动作的其它角色，各自的设定要点是（队友看盘面的队友档，场景人物看场景切片的人物全档——性格/身份/声线/种族年龄口径）：
                 本段正文如何体现这些设定——主角与每个出场角色的措辞、动作习惯、他人对其身份的反应，至少各落实一处；外貌锚点/背景钩子/年龄段口径可选用：
                 有没有与设定冲突的写法（把长寿种族写老、让角色说不符合身份教养的话、性格无故漂移、遗忘既有关系或背景钩子；涉及祈祷/誓言/神祇时是否写错主角信仰、或让秘密信仰被无端暴露），有则先改再落笔：`,sensitivity:"folded",resident:!0,materials:["characterBaseline"]},{tag:"tool_plan",label:"工具规划",prompt:"只列出本段确定要实际调用的工具及理由，不复述可用工具目录或未采用的候选工具；无需调用时只写“无”：",sensitivity:"visible",resident:!0,commitment:!0},{tag:"consequence",label:"剧情规划",prompt:`玩家本轮真正选择了什么？先承接其行动和限制，不替玩家接受、放弃或完成内容。
                 当前人物、环境和已发生事件会如何回应这个选择？只延续有依据的后果，不为把玩家拉回预设路线制造冲突或诱饵。
                 有哪些仍然可用的机会？里程碑仅作背景参考，不作为每轮必须推进的目标；暂缓、放弃或错过的内容不反复推荐。
                 离开区域不要求清空事件，也不自动算作放弃。明确暂缓、拒绝或重新选择时用 record_content_choice 留下玩家原话；沉默、准备或普通移动不产生这种记录。
                 若本段为亲密/nsfw场景且玩家没有表达收尾意愿：只承接当前互动，让它自然延续到玩家收尾。
                `,sensitivity:"folded",resident:!0},{tag:"scene_gear",label:"场景档位",prompt:`本段剧情属于什么类型：（日常／探索／社交／nsfw／大战／余波）。
                 这个类型的剧情适合采用怎样的叙事节奏：`,sensitivity:"folded",resident:!0},{tag:"npc_wants",label:"NPC 动机",prompt:`在场的其它角色有哪些（队友也算）：
                 这些角色各自想要什么、此刻心里有什么打算：
                 对有阵营设定的角色，同时读取守序/中立/混乱与善良/中立/邪恶两轴，落到本轮目标和手段；相同提议在不同阵营下可能得到不同反应。职业和好感不得把全队演成善良；偏离常态要有已有事实支撑，不编造底线：
                 其中谁会在这一轮主动做点什么（推进自己的事、提出主张、插话、反对、离开、表态），具体是什么——主动不等于抢戏，一两人有动作即可，无事可做的不硬安排；绝不替玩家决定或代玩家行动：
                 谁已久未开口（看「在场发言」，没有这一行就写"无账可查"）：若久未发声者此刻有立场或情绪可表达，让 TA 这轮自然冒泡；无话可说的不硬塞台词。`,sensitivity:"folded",resident:!1,trigger:{signal:"namedNpcPresent",slot:"scene"},materials:["panel"]},{tag:"companion_bond",label:"队友好感",prompt:`这一段玩家的言行，在队里谁会真的往心里去（对照盘面队友档的九宫格阵营两轴、看重/厌恶、既定关系与当前档位）：
                 先按本人目标与可接受手段判断赞成/反对，再定好感方向；邪恶者可因有利恶行增加好感，混乱者可因强制束缚降低好感，守序者可因守信增加好感；中立者按具体利益与牵挂判断，不统一套善良尺度，也不为每轮硬凑变化：
                 触动的是好感还是反感、缘由一句话——只是寒暄、或与谁都无关，写"无"，不硬凑：
                 确有触动就在 tool_plan 点名好感工具并给 memberId（用队友档那个 id，别用名字）与 delta（限 ±2）：
                 关系档位（疏离/熟识/朋友/信赖/亲密）与既定关系（伙伴/挚友/恋人…）是两码事，都由引擎维护——你只落好感数值，绝不在正文里替玩家宣布关系升级：`,sensitivity:"folded",resident:!1,trigger:{signal:"companionPresent",slot:"scene"},materials:["panel"],commitment:!0},{tag:"secrecy",label:"剧情铺垫",prompt:`本场景你知道而玩家未揭示的、以及 NPC 不会说出口的，逐件点名：
                 本段对它们只可铺垫的分寸是：
                 若先前铺垫与已锁定的事实不符，让叙事自然转弯，绝不更换事实本身。`,sensitivity:"folded",resident:!1,trigger:{signal:"unrevealedEntities",slot:"scene",cooldown:2},materials:["sceneSlice"]},{tag:"orphan_recap",label:"补叙",prompt:`上次已生效但没来得及叙述的结果是：
                 先把它自然织进正文，若它与玩家本轮的打算相抵，让它先说话，再接玩家的输入。`,sensitivity:"visible",resident:!1,trigger:{signal:"orphanPending",slot:"exempt"},materials:["reminders"]},{tag:"fact_check",label:"事实承接",prompt:`玩家话里夹带的既成事实逐条溯源，事实是：
                 玩家可见的历史或公开盘面里的出处是（DM 侧档案不是出处，涉密只写"无公开出处"）：
                 无出处的不落为事实——角色可以搭话，世界不改账；玩家说的若是自己角色的过去，先当真、再记档。`,sensitivity:"visible",resident:!1,trigger:{signal:"inputAssertion",slot:"counted",priority:1},materials:["panel"]},{tag:"register",label:"登记",prompt:`上段正文新出现的名字、关系或事实是：
                玩家若已对它表现出兴趣，宁转正勿贬为龙套；
                要留就登记在案，不留则保持一次性龙套的分量。`,sensitivity:"folded",resident:!1,trigger:{signal:"registerNudge",slot:"counted",priority:2},materials:["reminders"]},{tag:"pace_and_world",label:"节奏推进",prompt:`场面在推进还是在打转：
                 如果在打转我该如何规划叙事推动剧情发展（如果是nsfw场景允许暂停剧情推动）：`,sensitivity:"folded",resident:!1,trigger:{signal:"paceNudge",slot:"counted",cooldown:2,priority:4},materials:["panel"]},{tag:"behind_the_world",label:"幕后世界",prompt:`幕后正在推进的计划有哪些（看【幕后密件】）：
                 最近的幕后变化在玩家可感知的世界面上留下什么痕迹（一道拖痕/一声远响/一条传言/某人不在原处）：
                 本段把哪个痕迹自然织进正文——只铺垫痕迹，不点破计划本身；玩家已亲眼撞上的部分才可明写。`,sensitivity:"folded",resident:!1,trigger:{signal:"agendaNews",slot:"counted",cooldown:2,priority:5},materials:["covertBrief"]},{tag:"retro",label:"纠错承接",prompt:`引擎在上一段记下的问题是：
                这段如何避免再犯：`,sensitivity:"visible",resident:!1,trigger:{signal:"retroFindings",slot:"counted",priority:3},materials:["reminders"]},{tag:"nsfw_scene",label:"nsfw",prompt:`本轮是否为亲密/性爱剧情（与场景定档一致）？若不是，写"不适用"并跳过本步其余全部内容。
若是，先逐条规划再落笔：
【定档】本段是温和档（感情主导/初次/试探，默认）还是狂野档；
【进度】当前进行到哪个阶段（前戏铺垫→爱抚升级→进入→节奏变化→高潮边缘→高潮→余韵），本段只推进一小步、不跳步：
        插入后已过几次发言；少于三次严禁高潮/射精，高潮必须由持续刺激累积达成，先铺垫呼吸/心率/肌肉收缩的渐进变化，严禁瞬间高潮与夸张敏感度：
【防重复】上一段用过的动作、体位、身体部位重点、台词句式各是什么；本段至少换新一样（动作组合/体位/速度频率/地点/主导权），亲吻/舔舐/吸吮/爱抚/揉捏与插入交替结合，不复读上一段写法：
【细节】点名本段三处具体细节，三桶各取至少一处——感官桶（视/听/嗅/触/温度）、生理桶（交合处/性征/体液/肌肉反应）、心理桶（羞耻/渴望/依恋/占有欲）：
【角色声线】台词露骨度必须与角色的性经验匹配，角色性经验如果不明确可以参考年龄推测。列出在场角色的年龄：
        分别列出在场角色的性经验是什么档次：
        无经验/生涩者：话少、断续、羞于启齿，不掌握粗俗词汇，至多笨拙学舌或被引导着说，靠生理反应与神态表达而非熟练淫语；绝不让处女/新手熟练说出骚穴一类的老手词。
        有经验/主动者：按其性格放开，淫语是欲望的直白表达而非谩骂（粗言辱骂仅限狂野档且玩家要求）。
        NPC 按自己的性格主动做点什么，不只被动承受；亲密中角色仍是他们自己，绝不 OOC：
【呼应】玩家上一条输入做了/说了什么，本段开头如何直接回应它：
【收尾】玩家是否表达收尾意愿：
       高潮完成后写余韵（喘息平复/清理/依偎/枕边对话），不立刻切回主线：
【硬约束】严禁角色无故变粗暴/发狂/夸张化，不刻意夸大负面情绪；任何档绝不出现身体反弓成虾米/表情狰狞/穿云裂石的尖叫；温和档保持温和与感情交流，绝不出现撕裂感/尖叫/痉挛/脱力/晕倒等狂野描写；除非玩家要求不品尝体液。

【其它】  衣物合理穿脱不撕毁，目前角色衣着是什么：
         角色无生育打算则做好避孕，目前是否有生育打算：

【文风与用词】叙述层性器官与性行为直写：乳房/小穴/阴道/乳头/阴蒂/阴茎/奶子/奶尖/浓精/鸡巴/肉穴/肉棒/屌等，严禁肉刃/甬道/密林/泥泞不堪等含糊代称，严禁研磨/画圈/搔刮/数盘扣/充满惩罚性与占有欲等八股动作与套话；
【八股审计】点名的句式与词一律换新表达——但角色台词的用词只能从该角色声线取（叙述者可直白，角色只说他会说的话）；重点笔墨放在交合处与性征，动作完整且色情地写出；淫语的量随档位与角色浮动，温和档以感官与感情为主、直白词点缀，狂野档才全量放开。`,sensitivity:"folded",resident:!1,trigger:{signal:"nsfwEnabled",slot:"scene"}},{tag:"preference",label:"桌面偏好",prompt:`玩家之前明说过想要什么：
                这段哪里可以满足它：`,sensitivity:"folded",resident:!1,trigger:{signal:"tableConsensus",slot:"counted",cooldown:5,priority:5},materials:["panel"],pending:!0},{tag:"closing",label:"确认收束",prompt:`核对 tool_plan：点名的工具都真实调用了吗？
        按下列分流收束——
        有检定/豁免：闭合思考，**先写正文**——把演出推到动作发生那一刻（游说的说辞要真的写出来、撬锁的手要真的伸过去），在悬念顶点停笔，再发起检定调用；严禁一个字正文都没写就直接扔出检定，玩家不该在读到任何铺垫之前先看见骰盘。
        无工具：闭合思考，直接落笔正文。
        有其它工具（查询/记账/揭示/推进场景/开战等）：闭合思考后先不写正文，立即发起这些调用；等回执到了，在下一段思考里消化结果、补完规划，再落笔正文。
        其它工具与检定并存：先调其它工具（不写正文），回执消化后按检定分流——先演出到停笔点、再发起检定。
（对白独立成行写成 名字：「台词」，心声写 名字（心声）：「…」；不要把台词嵌进散文段。）`,sensitivity:"visible",resident:!0}],h=3;function T(s={}){return b(s.registry??v,s,h)}function E(s){return s.map(n=>`<${n.tag}>${n.prompt}</${n.tag}>`).join("")}const y=[{tag:"digest",label:"回执消化",prompt:"逐条写下刚才每个工具回执的结果（成败／关键数字），以回执为准不凭印象：",sensitivity:"visible"},{tag:"check_outcome",label:"检定承接",prompt:`本次检定的结果是：
成功会造成什么影响：`,sensitivity:"visible",when:"check_success"},{tag:"check_outcome",label:"检定承接",prompt:`本次检定的结果是：
失败会造成什么影响：`,sensitivity:"visible",when:"check_failure"},{tag:"replan",label:"续写校正",prompt:`这些结果是否改变了原定的剧情走向或停点，改在哪：
还有点名了但未调用、或需要补调的工具吗（没有写"无"，有就现在调用）：`,sensitivity:"folded"}];function S(s){return y.filter(n=>n.when===void 0?!0:n.when==="check_success"?s.checkOutcome==="success":s.checkOutcome==="failure").map(n=>({tag:n.tag,...n.label!==void 0?{label:n.label}:{},prompt:n.prompt,sensitivity:n.sensitivity,resident:!0}))}function C(s,n,l,o){const a=n.filter(e=>e.commitment).map(e=>e.tag);if(a.length===0)return[];const c=[];for(const e of a){const r=new RegExp(`<${e}>([\\s\\S]*?)</${e}>`,"g");let i;for(;(i=r.exec(s))!==null;)c.push(i[1])}if(c.length===0)return[];const t=c.flatMap(e=>e.split(`
`));return l.filter(e=>!o.has(e)&&t.some(r=>{const i=[...r.matchAll(new RegExp(`\\b${e}\\b`,"g"))];return i.length===0||l.filter(d=>new RegExp(`\\b${d}\\b`).test(r)).length===1&&/(?:无需|不需要|不再)(?:重复)?调用[。.!！\s]*$/.test(r)?!1:i.some(d=>{const p=r.slice(0,d.index).replace(/[`\s]/g,"");return!/(?:无需|不需要|不再|不要|不)(?:重复)?(?:调用)?(?:default_api:)?$/.test(p)&&!/(?:撤销|取消)(?:调用)?(?:default_api:)?$/.test(p)})}))}const m={first:300,resume:150},_=50,w=500;function N(s,n){const l=Number.isFinite(s)&&s>0?s:m.first,o=n.filter(a=>!a.resident).length;return Math.min(l+_*o,w)}function k(s,n,l,o,a){const c=l.filter(i=>i.trim().length>0),t=n.map(i=>{const g=new RegExp(`<${i.tag}>([\\s\\S]*?)</${i.tag}>`).exec(s);if(!g)return{tag:i.tag,sensitivity:i.sensitivity,missing:!0,text:"",hollow:!1};const d=g[1].trim(),p=c.length>0&&!c.some(u=>d.includes(u));return{tag:i.tag,sensitivity:i.sensitivity,missing:!1,text:d,hollow:p}}),e=f(s),r=a!==void 0&&Number.isFinite(a)&&a>0?a:m[o];return{steps:t,missingCount:t.filter(i=>i.missing).length,hollowCount:t.filter(i=>i.hollow).length,tokenEstimate:e,overTokenLimit:e>r}}export{v as C,y as R,m as T,k as a,E as b,N as c,T as d,C as f,S as p,b as s};
