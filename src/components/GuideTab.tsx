import { CheckCircle2, Circle, ArrowRight, AlertTriangle, Sparkles, Clock } from 'lucide-react';

export interface GuideStep {
  id: string;
  stage: 'stage1' | 'stage2' | 'stage3';
  stepNum: number;
  title: string;
  where: string;
  timeCost: string;
  actions: string[];
  warning?: string;
  result: string;
}

export const GUIDE_STEPS: GuideStep[] = [
  // Stage 1: 5 min zero-cost
  {
    id: 'step-1',
    stage: 'stage1',
    stepNum: 1,
    title: '立刻修正「锤子」配装：2 血 1 蓝防暴毙 + 戴护符 + 区分单刷/组队技能',
    where: '配装 → 锤子 / 战斗面板',
    timeCost: '3 分钟',
    actions: [
      '【食物立刻改 2 血 1 蓝】太空莓蛋糕（我的缺失HP >= 350）+ 太空莓甜甜圈（我的缺失HP >= 600，你包里有 15,012 个专门防地狱2爆发猝死，可按实际血量在 550–700 微调）+ 火龙果酸奶（我的缺失MP >= 300）。',
      '【单刷高压图技能】用你现有的 5 Buff 纯吸血组（猛烈光环 + 吸血 + 狂暴 + 狂速 + 精确）保命；但如果穿纯怒涛单刷地狱 2 仍每小时死 >1 次，别硬磕，去组队暮光 T3（100M+/天）或混搭 1–2 件锚定防具。',
      '【组队/迷宫抢时间技能】0 死亡场景不要只带 5 Buff！下掉「吸血」换「粉碎冲击 (Lv.60)」放 5 号位（触发：存活>=1 且 目标HP>=200 且 我的MP>=300），打地下城把幸运咖啡换「暴击咖啡」。',
      '【戴上护符】护符虽不加面板攻防，但提供高额「% 经验加成」并定向 70% 战斗经验。别空着槽白丢经验倍率！当前最优先买/戴「攻击护符」把攻击(126)往近战(144)追；同时把采集预设上错戴的「高级炼金护符 +3」换下来。',
      '【补咖啡】究极近战咖啡库存仅剩 100 瓶（约 8 小时），记得补货或切超级近战咖啡。',
    ],
    warning: '纯怒涛是低甲输出板甲，单刷地狱 2 暴毙是机制硬伤，先改 2 血 1 蓝并补神龛/披风，仍死就直接转组队！',
    result: '单刷防猝死、组队不亏 DPS、护符吃满 % 经验倍率，一步到位不走弯路。',
  },
  {
    id: 'step-2',
    stage: 'stage1',
    stepNum: 2,
    title: '给「煉金」预设装上 4,840 瓶催化茶',
    where: '配装 → 煉金',
    timeCost: '30 秒',
    actions: [
      '打开「煉金」预设的饮品栏，把「经验茶」换下来，装上你背包里现成的「催化茶」（4,840 瓶）。',
      '以后做点金/转化赚钱就喝：超级炼金茶 + 催化茶 + 效率茶。',
    ],
    result: '炼金产出直接拉满，4,840 瓶催化茶不再吃灰。',
  },
  {
    id: 'step-3',
    stage: 'stage1',
    stepNum: 3,
    title: '立刻修正迷宫 3 项关键配置 + 开始烧 1,708 张卷轴',
    where: '迷宫 → 自动化 / 道具箱 / 商店',
    timeCost: '2 分钟',
    actions: [
      '【最关键】把「直奔出口到层数」从 9 改成 4 或 5（稀缺的是每天 1 张的入场券而非火把！1–4 层直奔出口，5 层起全扫宝箱拿 35%–45% 掉率的紫多拉之盒与代币）。',
      '【补给箱升级】把「基础茶叶箱 (55)」和「基础咖啡箱 (6)」全换成「专家茶叶箱」「专家咖啡箱」（外部茶/咖啡迷宫无效，换完用胜率插件重算一遍，20 房阈值全涨！）。',
      '【白嫖过关率】把「每房间最多尝试次数」从 1 改成 3（失败重试不额外扣火把，70% 胜率试 3 次综合通过率 97.3%）。',
      '跑 1 局确认开始从 5 层全清后火把不够用时，拿现有 559 代币点 2 级「+20 火把容量」（200/级）；同时挂生活/打本把包里 1,708 张不可交易卷轴全用起来。',
    ],
    warning: '卷轴不可交易囤着零收益；外面的茶/咖啡迷宫不生效，必须用专家补给箱！',
    result: '单张迷宫入场券的紫多拉之盒与代币收益直接翻倍，并激活 ~171M 免费卷轴。',
  },
  {
    id: 'step-4',
    stage: 'stage1',
    stepNum: 4,
    title: '撤掉市场 5 笔 0% 成交的压价死单',
    where: '市场 → 我的挂单',
    timeCost: '1 分钟',
    actions: [
      '取消「灵魂碎片、地狱余烬、恶魔核心、亡者之魂、基础远程护符」这 5 笔挂了 2–5 天还没卖出去的旧单，按当前右一价重新挂出。',
    ],
    result: '收回 8.55M 现金，腾空 30 格挂单栏准备下一阶段大清仓。',
  },

  // Stage 2: Cashout 1.5B-2B & Top 3 ROI upgrades
  {
    id: 'step-5',
    stage: 'stage2',
    stepNum: 5,
    title: '去地下城商店兑换 ~1.39B 现金（一步翻身！）',
    where: '商店 → 地下城',
    timeCost: '3 分钟',
    actions: [
      '海盗商店（你有 315K 币）：全换「神射胸针」或「克拉肯皮革」（2,000 币 = 2,510 金/币，约 788M）。',
      '阴森商店（你有 187K 币）：全换「魔术师织物」或「杂技师彩带」（2,000 币 = 2,980 金/币，约 554M）。',
      '秘法商店（你有 21.7K 币）：全换「裂空宝石」或「主教卷轴」（2,720 金/币，约 57M）。',
      '换完后用 30 格市场位分批挂右一卖单变现（不要直接砸左一亏差价）。',
    ],
    warning: '千万别换各种精华（海盗精华亏 30%，阴森精华直接血亏 80%）！',
    result: '现金从 20M 直接暴涨到 1.4B+，彻底解除资金卡死状态！',
  },
  {
    id: 'step-6',
    stage: 'stage2',
    stepNum: 6,
    title: '清仓淘汰装备 & 过量基础咖啡（再回血 300M–500M+）',
    where: '背包 → 装备 / 饮料 / 资源',
    timeCost: '5 分钟',
    actions: [
      '卖掉背包里重复淘汰的整套「+7 神圣工具」和「+9 神圣强化器」（你身上已穿 +8 工具和 +10 强化器，这套白占 ~193M）。',
      '卖掉 15,069 瓶基础「近战咖啡」（~31M）和 20 多种低级食物（~26M）。',
      '200+ 件 +0 白板掉落/制作装备（31 件暗影皮衣、10 面神圣重盾等 ~220M），市价高于点金价的挂卖，贴近点金价的留着炼金点金。',
    ],
    result: '账户流动现金充裕到 1.8B–2B+，足够把核心战力洼地一次拉满。',
  },
  {
    id: 'step-7',
    stage: 'stage2',
    stepNum: 7,
    title: '等卖单收款后，点亮全部 8 个 0 级「公会神龛」（永久绑定角色！）',
    where: '公会 → 商店 → 公会信用点 / 神龛',
    timeCost: '3 分钟',
    actions: [
      '【先用背包白嫖 4 色信用点】点对应色块 → 选择物品 → 兑换：🟢 绿用「虚空茶叶」(2→1，包里34.9万)；⚪ 白用「福气茶/催化茶」(1→4)；🔵 蓝用「魔像/地狱精华」(5→1，包里51万)；⚪ 银用「太阳石碎片」(12→1，包里2,040)。',
      '【卖单收款后买最划算 3 色】🟤 棕买「探路者磁石」(约4M换6,000点)或「碎裂冲击」书；🔴 红买「高级攻击/近战/远程护符 +0」(约6M换1,600点，勿捐配装里戴着的!)；🟣 紫买「红色厨师帽 +0」(约4.66M换500点，比拆神圣工具便宜)。',
      '【以后怎么判断最便宜】点开任意颜色色块时，你已装的 MWITools 插件会自动弹出「兑换最优推荐」，直接按插件排第一的买就行。',
      '【加点顺序】先花 3,200 代币把 8 个已解锁神龛全从 0 → 1，再优先拉满「力量神龛（伤害/效率，上限8）」和「节奏神龛（攻速/速度，上限8）」，最后补「精神(4)/学者(4)」。',
    ],
    warning: '个人神龛等级永久绑定你的角色，就算以后换公会也不会消失；捐红色护符时千万别选到配装里正在戴的！',
    result: '仅花少量现金 + 现成 56,631 代币，立刻白嫖永久乘法伤害、攻速、效率、HP/MP 与经验！',
  },
  {
    id: 'step-8',
    stage: 'stage2',
    stepNum: 8,
    title: '先升天文台（Lv.3→5+），再自敲「阴森披风」（+1 → +8/+10）',
    where: '房屋 → 天文台 / 强化',
    timeCost: '10 分钟',
    actions: [
      '先花现金把房屋「天文台」从 Lv.3 升到 Lv.5 或 Lv.6（每级天文台直接 +0.05% 乘法强化成功率！）。',
      '顺手把「基础强化护符 +0」换个更高阶的强化护符。',
      '穿齐 神圣强化器 +10 + 附魔手套 +10，喝「超级强化茶 + 福气茶 + 效率茶」（挑社区强化 Buff 时段更好），用 Enhancelator 填入你的真实等级/天文台查看最低期望保护起手层数（通常廉价底材裸点到 +4/+5 再开保护），拿包里 16 件 +0 阴森披风自敲冲 +8/+10！',
    ],
    warning: '背部吃 5× 强化收益且不可交易，必须自己敲；单次敲强化总投入别超现金的 1/5。',
    result: '全身性价比第一的战力飞跃，同时顺便练高强化等级。',
  },
  {
    id: 'step-9',
    stage: 'stage2',
    stepNum: 9,
    title: '花 1,000 牛铃开「配装槽」和「迷宫路径长度」',
    where: '商店 → 牛铃商店（便利升级）',
    timeCost: '1 分钟',
    actions: [
      '买 2 个「+1 配装槽位」（300 × 2 = 600 牛铃，从 9 → 11 槽）：新建「强化专用装」和「锤子-组队输出装」（前 8 个生活/战斗槽都绑了迷宫房别删；若暂不想花牛铃，唯一可临时腾出的是「煉金」槽）。',
      '买 4 级「+1 迷宫路径长度」（100 × 4 = 400 牛铃，从 5 → 9 房），以后迷宫手操舒服很多。',
    ],
    result: '只花 1,000 / 1,752 牛铃，彻底解决满槽卡手和迷宫路径太短的问题。',
  },

  // Stage 3: Next 1-2 weeks
  {
    id: 'step-10',
    stage: 'stage3',
    stepNum: 10,
    title: '本周主线：1 把枪 + 远程水桶 (94→105+) + 评估换强公会',
    where: '市场 / 组队 / 公会',
    timeCost: '1–2 周逐步完成',
    actions: [
      '【高压单刷混搭】勿卖怒涛 ★+10！若 2 血 1 蓝 + 神龛/披风后单刷地狱 2 或迷宫 F11+ 仍扛不住，优先额外买 1 件「锚定胸甲」（+7 起步，充裕买 ★+10）与怒涛腿混搭（高护甲+魔抗+命中，万物可搭锚定）；仍不够再补锚定腿。',
      '花小钱买 1 把枪（+5+ 石英枪或 T95 +7+），把迷宫「暗影弓手」改成穿近战装拿枪打，立刻从 -35 翻正！',
      '找高战队友组队把「远程」从 94 带到 105+（只要战斗等级差不同时低 ≥20% 且低 ≥10 级就无经验惩罚），配一套 T95 远程装（+10 诅咒弓或 +10 涟漪弩+克拉肯），1 套直接通吃海妖/火蜥蜴/树精 3 怪！',
      '把迷宫「独眼巨人」从锤子改配火法（以后再补 95–105 魔法）。',
      '如果不是熟人养老，评估换一个高活跃、开了「稀有神龛」且核心公会建筑等级高的公会。',
    ],
    result: '迷宫深度、每周公会试炼排名和日收益全面跨入下一档！',
  },
];

const STAGES = [
  {
    id: 'stage1' as const,
    badge: '阶段一 · 现在就能做',
    title: '5 分钟零成本修复（立刻止损提战）',
    accent: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'stage2' as const,
    badge: '阶段二 · 今天重点做',
    title: '盘活 1.5B–2B 现金，砸进最值 3 件事',
    accent: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'stage3' as const,
    badge: '阶段三 · 本周主线',
    title: '迷宫水桶跨档 & 长期提战',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

interface GuideTabProps {
  completedSteps: string[];
  onToggleStep: (id: string) => void;
}

export function GuideTab({ completedSteps, onToggleStep }: GuideTabProps) {
  const doneSet = new Set(completedSteps);
  const doneCount = GUIDE_STEPS.filter((s) => doneSet.has(s.id)).length;
  const pct = Math.round((doneCount / GUIDE_STEPS.length) * 100);
  const nextStep = GUIDE_STEPS.find((s) => !doneSet.has(s.id));

  return (
    <div className="space-y-6">
      {/* Top Progress Hero */}
      <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" /> 傻瓜照做路线 · 从第 1 步按顺序打勾就行
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {nextStep ? `当前下一步：第 ${nextStep.stepNum} 步 — ${nextStep.title}` : '🎉 全部 10 步核心提战已完成！'}
            </h2>
            {nextStep && (
              <p className="text-xs text-slate-500">
                游戏内路径：<span className="font-semibold text-indigo-700">{nextStep.where}</span> · 预计耗时 {nextStep.timeCost}
              </p>
            )}
          </div>

          <div className="w-full sm:w-56">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-600">总执行进度</span>
              <span className="font-bold text-indigo-700">
                {doneCount} / {GUIDE_STEPS.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stages */}
      {STAGES.map((stage) => {
        const steps = GUIDE_STEPS.filter((s) => s.stage === stage.id);
        return (
          <div key={stage.id} className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 px-1">
              <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${stage.accent}`}>
                {stage.badge}
              </span>
              <h3 className="text-sm font-bold text-slate-900">{stage.title}</h3>
            </div>

            <div className="space-y-3">
              {steps.map((step) => {
                const isDone = doneSet.has(step.id);
                const isNext = nextStep?.id === step.id;

                return (
                  <div
                    key={step.id}
                    className={`rounded-2xl border p-4 sm:p-5 transition shadow-xs ${
                      isDone
                        ? 'border-slate-200 bg-slate-50/70 opacity-60'
                        : isNext
                        ? 'border-indigo-400 bg-white ring-2 ring-indigo-100'
                        : 'border-slate-200/90 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <button
                        onClick={() => onToggleStep(step.id)}
                        className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-600 transition"
                        title="标记这一步已完成"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                        ) : (
                          <Circle className={`h-6 w-6 ${isNext ? 'text-indigo-600' : ''}`} />
                        )}
                      </button>

                      <div className="min-w-0 flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex h-5 items-center rounded-md px-1.5 text-xs font-bold ${
                                isDone
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isNext
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-slate-900 text-white'
                              }`}
                            >
                              STEP {step.stepNum}
                            </span>
                            <h4
                              className={`text-sm sm:text-base font-bold ${
                                isDone ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {step.title}
                            </h4>
                            {isNext && (
                              <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                                推荐现在做
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                              {step.where}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {step.timeCost}
                            </span>
                          </div>
                        </div>

                        <ol className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed list-decimal pl-4">
                          {step.actions.map((act, idx) => (
                            <li key={idx}>{act}</li>
                          ))}
                        </ol>

                        {step.warning && (
                          <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs text-rose-800">
                            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                            <span className="font-medium">{step.warning}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 pt-0.5">
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          <span>做完效果：{step.result}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
