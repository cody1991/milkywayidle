export interface RecentTodoItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
  costOrTime?: string;
}

export interface RecentTodoSection {
  id: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  accent: 'indigo' | 'emerald' | 'amber';
  items: RecentTodoItem[];
}

export interface DeferredItem {
  title: string;
  note: string;
}

export interface ScrollCheatItem {
  scene: string;
  scrolls: string;
  tip: string;
}

export const RECENT_TODO_META = {
  updatedAt: '2026-12-28 17:50',
  phaseTitle: '熊熊 T3 冲远程 101 → 105 · 迷宫 F11 满箱 (769 币) · 火把停 7/15 直补战斗科技',
  summary:
    '熊熊星球 T3 3 人队稳挂中（远程 101 级 59.84%，156.6K/h · 42.7M/天）。迷宫停在 F11（宝藏 6/6 已满、剩余 81 火把 / 0 斗篷、769 币），火把已溢出停在 7/15，接下来直接按「迷宫代币兑换队列」顺序拉满战斗四件套 12/12。',
  stats: [
    { label: '当前挂机状态', value: '熊熊星球 T3', sub: '3 人队 156.6K/h · 42.7M/天' },
    { label: '冲级进度', value: '远程 101 → 105', sub: '当前 59.84% · 魔法已 105 ✅' },
    { label: '迷宫与代币', value: '769 币 · F11 满箱', sub: '火把停 7/15 ✅ · 剩余 81 火把' },
    { label: '房屋与资金', value: '现钞 76M (+5.76M)', sub: '净资产 17.64B · 5/30 挂单' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'now',
    stepLabel: '第一步',
    title: '当前挂机 & 随手事项',
    subtitle: '配装、房屋、迷宫阈值全已就绪，安心挂机即可',
    accent: 'indigo',
    items: [
      {
        id: 'todo-ranged-105',
        title: '熊熊星球 T3 稳挂「远程」101 (59.84%) → 105 级（可叠开伤害/攻速卷轴提速）',
        detail:
          '当前 3 人队（13bxys + xavierma + wsp123）156.6K/h、42.7M/天，0 阵亡无断药，排队丛林 T1 兜底。经验卷轴继续留给后期主力锤子，伤害/攻速/暴击卷轴富裕可直接叠开提速。',
        tag: '持续主线',
        costOrTime: '约 1.5 天',
      },
      {
        id: 'todo-sell-remaining-32',
        title: '市场领 5.76M + 25 个空槽挂第二批清仓，盯「神圣强化器 +9 (63.75M)」',
        detail:
          '稀有发现耳环已成交待领 5.76M；当前 5/30 挂单（25 个空槽），神圣强化器 +9 仍在 63.75M 未被压价。趁高价把迷宫新掉落（精炼碎片 12、迷宫精华 8,240、专家食物/茶/咖啡箱 56/25/25）及第二批 122 项顺手挂出。',
        tag: '领钱 + 清仓',
        costOrTime: '5/30 挂单中',
      },
      {
        id: 'todo-purple-gift-50',
        title: '小紫牛礼物新一轮 37/50（当前 0/20 任务，2h 14m 后刷新）',
        detail:
          '已推进至 37/50（任务代币 27）；当前无待做任务，等刷新后顺手清即可，炼金 97 级已 99.62% 即将升级。',
        tag: '顺手白嫖',
        costOrTime: '新一轮 37/50',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '迷宫 F11 结算 & 代币规划（火把停 7/15 ✅）→ 按下方队列直补战斗/专业 12/12',
    subtitle: '实测火把 7/15 打完 F11 还剩 81 个，瓶颈已转为斗篷（满级 8/8）与战斗属性',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-torch-7',
        title: '结束 F11 迷宫（6/6 宝藏已满），火把停在 7/15，按下方「迷宫代币兑换队列」顺序点科技',
        detail:
          'F11 剩余 81 火把 / 0 斗篷且多房间 0% 胜率，可直接结束结算。今天 769 币先点队列 #1「攻击速度 10 → 11」(440 币，剩 329 币)，勾选后队列会自动高亮下一个该点的项目。',
        tag: '迷宫升级',
        costOrTime: '今天 769 币',
      },
      {
        id: 'todo-lab-auto-hold',
        title: '「完全自动化 11/15 → 12/15」先暂缓，等能稳进 12 层再插队点（360 币）',
        detail:
          '目前 11/15 已覆盖 11 层，队列里已单独列为「条件插队」，稳进 F12 时随时花 360 币补上。',
        tag: '代币规划',
        costOrTime: '360 代币（插队）',
      },
      {
        id: 'todo-sell-runes',
        title: '迷宫产出继续趁高价变现，腰带/符石持续观望（已在回落）',
        detail:
          '符石腰带已从 149M 跌至 141M、高级核心从 138M 跌至 126.5M；继续攒钱冲 1.5B，等 1~2 周溢价跌稳再入场。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'after-ranged-105',
    stepLabel: '第三步',
    title: '远程也到 105 之后：切回主力「锤子」全力刷钱 + 追攻击',
    subtitle: '魔法 105 + 远程 105 双副系毕业，全面转入主力锤子刷钱攒 1.5B 阶段',
    accent: 'amber',
    items: [
      {
        id: 'todo-hammer-farm-and-attack',
        title: '切回主力「锤子」刷暮光 T3 / 清地下城钥匙本（换攻击护符追 126 → 135+）',
        detail:
          '平换「专家近战护符 → 专家攻击护符」把攻击往 135+ 追；组队刷暮光之地 T3 或打 D3/D4 精炼本（换暴击咖啡，攒着的战斗/经验卷轴就是这时候开吃），同时刷新一次迷宫远程阈值。',
        tag: '主力回归',
        costOrTime: '远程 105 后',
      },
      {
        id: 'todo-alchemy-enhancing-105',
        title: '穿插补齐最后两个百级以下短板：炼金 97 → 105、强化 96 → 105',
        detail:
          '全账号 17 个技能只剩炼金(97)和强化(96)没破百，且强化(+65)是迷宫生活房唯一明显短板。有空挂左一买单时优先跑炼金点金（0 风险稳赚 3~5M/h，用现成催化茶 + 生活卷轴）；现金充裕时蹭社区强化 Buff 挑 Enhancelator 正期望底材敲 +5/+7 冲强化 105+（严守 1/5 现金法则）。',
        tag: '补短板 + 赚钱',
        costOrTime: '穿插推进',
      },
      {
        id: 'todo-belt-auras-trials',
        title: '1~2 周内低价配齐腰带/符石 + 补光环至 50+ + 每周五报名公会试炼',
        detail:
          '等符石腰带与基础核心溢价跌稳后低价填满空槽；有闲钱把猛烈光环(38) / 狂暴光环(38)补到 50+；每周五早 8:00 准时报名 CowBeyo 6 项周试炼。',
        tag: '中期补强',
        costOrTime: '1~2 周内',
      },
      {
        id: 'todo-refined-armor-12',
        title: '攒够 1.5B+ 启动终局大件：先全身精炼防具 ★+10 → ★+12',
        detail:
          '先防具后武器（锤子/切枪通用，直接打穿迷宫 12 层+）；之后再看 ★+14 混沌连枷、+12 神圣合苍穹强化器与强化 105+ 冲 +8 阴森披风。',
        tag: '终局目标',
        costOrTime: '攒够 1.5B+',
      },
    ],
  },
];

export const SCROLL_CHEATSHEET: ScrollCheatItem[] = [
  {
    scene: '挂战斗冲级（当前策略：先留着给后期主力锤子！）',
    scrolls: '经验（仅剩 38 张）+ 战斗伤害 + 攻击速度 + 暴击 + 稀有发现',
    tip: '魔法/远程 105 过渡阶段先不开卷轴，把宝贵的经验/战斗卷轴留给后期主力锤子冲高难或地下城时再集中吃。',
  },
  {
    scene: '挂三采（挤奶 / 采摘 / 伐木）',
    scrolls: '采集 + 效率 + 行动速度 + 稀有发现 + 经验（需要自动加工再开加工）',
    tip: '挂生活前一次性叠吃覆盖整段挂机时间即可。',
  },
  {
    scene: '挂烹饪 / 冲泡 / 制作 / 炼金 / 强化',
    scrolls: '效率 + 行动速度 + 经验 + 稀有发现（烹饪/冲泡再加美食卷轴）',
    tip: '冲大批量制造或强化时白嫖省时间。',
  },
  {
    scene: '进迷宫 / 打公会试炼',
    scrolls: '一张都别开！',
    tip: '官方机制：卷轴仅在迷宫和公会试炼「外」生效，进迷宫吃 0 效果。',
  },
];

export const DEFERRED_ITEMS: DeferredItem[] = [
  {
    title: '腰带 & 符石（1~2 周后低价入场）',
    note: '等开服溢价跌稳，再花小钱买 1 槽「符石腰带」+ 基础符石填满空槽；暂不碰巨龙星球和 100 级新三采。',
  },
  {
    title: '精炼防具全套 ★+10 → ★+12（中后期攒钱）',
    note: '先防具后武器（近战/切枪通用）；等双冲 105 与迷宫滚雪球攒够 1.5B+ 流动资金后再启动。',
  },
  {
    title: '阴森披风 +8/★（后期再冲）',
    note: '阴森披风继续用锁定 +7，包里保留 6 件 +0 底材，等强化 105+ 且白板 ≥ 15 件再冲 +8/+10 并精炼 ★。',
  },
];

export interface LabyrinthTokenStep {
  id: string;
  order: number;
  phase: 'combat' | 'skilling' | 'conditional';
  name: string;
  fromTo: string;
  cost: number;
  note: string;
}

export const LABYRINTH_TOKEN_QUEUE: LabyrinthTokenStep[] = [
  // 第一阶段：战斗四件套 12/12（专治 F11 卡关）
  {
    id: 'lab-tok-as-11',
    order: 1,
    phase: 'combat',
    name: '攻击速度',
    fromTo: '10 → 11',
    cost: 440,
    note: '物理/远程 7 个战斗房全吃，今天 769 币优先点它（剩 329 币）',
  },
  {
    id: 'lab-tok-dmg-11',
    order: 2,
    phase: 'combat',
    name: '战斗伤害',
    fromTo: '10 → 11',
    cost: 440,
    note: '全战斗通用乘法增伤',
  },
  {
    id: 'lab-tok-crit-11',
    order: 3,
    phase: 'combat',
    name: '暴击率',
    fromTo: '10 → 11',
    cost: 440,
    note: '全战斗通用',
  },
  {
    id: 'lab-tok-cast-10',
    order: 4,
    phase: 'combat',
    name: '施法速度',
    fromTo: '9 → 10',
    cost: 400,
    note: '拉水法（巨蝎/独眼）与技能循环',
  },
  {
    id: 'lab-tok-as-12',
    order: 5,
    phase: 'combat',
    name: '攻击速度',
    fromTo: '11 → 12',
    cost: 480,
    note: '攻速封顶 12/12',
  },
  {
    id: 'lab-tok-dmg-12',
    order: 6,
    phase: 'combat',
    name: '战斗伤害',
    fromTo: '11 → 12',
    cost: 480,
    note: '战斗伤害封顶 12/12',
  },
  {
    id: 'lab-tok-crit-12',
    order: 7,
    phase: 'combat',
    name: '暴击率',
    fromTo: '11 → 12',
    cost: 480,
    note: '暴击率封顶 12/12',
  },
  {
    id: 'lab-tok-cast-11',
    order: 8,
    phase: 'combat',
    name: '施法速度',
    fromTo: '10 → 11',
    cost: 440,
    note: '补齐施法速度',
  },
  {
    id: 'lab-tok-cast-12',
    order: 9,
    phase: 'combat',
    name: '施法速度',
    fromTo: '11 → 12',
    cost: 480,
    note: '战斗四件套全部毕业 12/12',
  },

  // 第二阶段：专业四件套 12/12（为 F12/F13 铺路）
  {
    id: 'lab-tok-succ-11',
    order: 10,
    phase: 'skilling',
    name: '专业成功率',
    fromTo: '10 → 11',
    cost: 440,
    note: '优先护住最薄弱的强化房（+65）',
  },
  {
    id: 'lab-tok-spd-11',
    order: 11,
    phase: 'skilling',
    name: '专业速度',
    fromTo: '10 → 11',
    cost: 440,
    note: '为 F12/F13 高难生活房提速',
  },
  {
    id: 'lab-tok-dbl-11',
    order: 12,
    phase: 'skilling',
    name: '专业双倍进度',
    fromTo: '10 → 11',
    cost: 440,
    note: '提升生活房冲刺效率',
  },
  {
    id: 'lab-tok-eff-11',
    order: 13,
    phase: 'skilling',
    name: '专业效率',
    fromTo: '10 → 11',
    cost: 440,
    note: '补齐生活四件套 11/12',
  },
  {
    id: 'lab-tok-succ-12',
    order: 14,
    phase: 'skilling',
    name: '专业成功率',
    fromTo: '11 → 12',
    cost: 480,
    note: '专业成功率封顶 12/12',
  },
  {
    id: 'lab-tok-spd-12',
    order: 15,
    phase: 'skilling',
    name: '专业速度',
    fromTo: '11 → 12',
    cost: 480,
    note: '专业速度封顶 12/12',
  },
  {
    id: 'lab-tok-dbl-12',
    order: 16,
    phase: 'skilling',
    name: '专业双倍进度',
    fromTo: '11 → 12',
    cost: 480,
    note: '专业双倍进度封顶 12/12',
  },
  {
    id: 'lab-tok-eff-12',
    order: 17,
    phase: 'skilling',
    name: '专业效率',
    fromTo: '11 → 12',
    cost: 480,
    note: '专业四件套全部毕业 12/12',
  },

  // 条件插队项（不阻塞主队列“下一个”指针）
  {
    id: 'lab-tok-auto-12',
    order: 0,
    phase: 'conditional',
    name: '+1 层完全自动化',
    fromTo: '11 → 12',
    cost: 360,
    note: '条件插队：实测能稳定进 F12 时随时花 360 币点出',
  },
];

export const LABYRINTH_TOKEN_SKIP_NOTES: string[] = [
  '火把停在 7/15（200 上限）：打完 F11 还剩 81 火把，已严重溢出，以后冲 F13+ 真缺火把再花 800 币升 8/15。',
  '跳过探照灯（停在 5/10）：纯全自动迷宫不消耗探照灯。',
  '暂缓经验（停在 5/12）：等战斗 + 专业四件套全部 12/12 再补。',
  '别憋 10,000 币机缘披风或买消耗品：现阶段太拖节奏，等科技满、稳打高层代币翻倍后再顺手换。',
];
