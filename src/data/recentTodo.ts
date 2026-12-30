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
  updatedAt: '2026-12-30 13:00',
  phaseTitle: '主力锤子回归暮光 T3（刷钱 + 追攻击 126 → 135+）· 双副系 105 毕业 ✅ · 下一目标战伤 10 → 11',
  summary:
    '魔法 105 + 远程 105 双副系毕业！当前全自动闭环稳挂中：① 主力锤子（专家攻击护符 + 幸运咖啡 + 1 血 2 蓝）暮光 T3 3 人队刷钱追攻击 126 → 135+；② 队列已排好 #1 点金海盗精华（5,000 个现成，2.56M/h · 48.67% 利润率冲炼金 97 → 105）→ #2 地狱深渊 T1 兜底。迷宫 329 币（0/5 券，~17h 后新券），下一目标 #2 战斗伤害 10 → 11（440 币）。',
  stats: [
    { label: '当前挂机状态', value: '锤子 · 暮光 T3', sub: '3 人队 · 攻击护符 + 幸运咖啡' },
    { label: '冲级进度', value: '攻击 126 → 135+', sub: '魔法 105 / 远程 105 双毕业 ✅' },
    { label: '迷宫与代币', value: '329 币 · 攻速 11/12 ✅', sub: '0/5 券（~17h 后）· 下一个战伤 11' },
    { label: '房屋与资金', value: '现钞 ~123M', sub: '净资产 17.52B · 挂单 131M（含近战护符）' },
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
        id: 'todo-hammer-twilight-t3',
        title: '主力「锤子」稳挂暮光 T3 刷钱 + 追攻击 126 → 135+（队列已闭环 ✅）',
        detail:
          '专家攻击护符 (+0) + 幸运咖啡 + 1 血 2 蓝（蛋糕 + 杨桃软糖 + 酸奶）+ 粉碎冲击，在 vicetone 3 人队稳刷暮光 T3（血蓝全满）。队列已排 #1 点金海盗精华 (5,000 个) → #2 地狱深渊 T1 兜底，安心挂机即可。提醒：超级近战咖啡仅剩 1,479 杯，挂长队前注意补货。',
        tag: '持续主线',
        costOrTime: '追攻击 135+',
      },
      {
        id: 'todo-sell-remaining-32',
        title: '市场挂单 131M 坐等回血（含「专家近战护符 ~39.6M」与「神圣强化器 +9」），海盗精华点完再补',
        detail:
          '换下的专家近战护符已挂右一待回血，原有迷宫精华已清完；5,000 个海盗精华已按 1,572 现买进包并排入 #1 队列（点完回款 ~11M），点完再按需补买。',
        tag: '坐等回血',
        costOrTime: '挂单 131M',
      },
      {
        id: 'todo-task-triage',
        title: '任务筛选（仅两态）：建议做 2 个高币生活任务，低级打怪任务直接删',
        detail:
          '【建议做（换装/退队空档清）】冲泡 - 超级智力咖啡 0/75（12 币）、奶酪锻造 - 彩虹蒸馏器 0/6（9 币）。【建议不做（直接删）】击败 - 青蛙 图2（3 币）、击败 - 杰瑞 图1（3 币）。',
        tag: '任务筛选',
        costOrTime: '做 2 / 删 2',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '迷宫代币队列推进（攻速 11/12 ✅）→ 下一目标：战斗伤害 10 → 11',
    subtitle: '实测火把 7/15 打完 F11 还剩 81 个，瓶颈已转为斗篷（满级 8/8）与战斗属性',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-torch-7',
        title: 'F11 已结算且 #1 攻击速度 11/12 ✅，下趟迷宫补齐 440 币点 #2 战斗伤害 10 → 11',
        detail:
          '当前 329 币（还差 111 币），入场券 0/5（17h 22m 后新券）。火把停在 7/15，精炼碎片已清完，后续严格按下方队列依次拉满战斗四件套 → 专业四件套 12/12。',
        tag: '迷宫升级',
        costOrTime: '329 / 440 币',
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
          '符石腰带右一 143.5M（左一 122.5M）、高级符石核心右一 131.5M（基础核心 47.7M），略有反弹横盘；继续攒钱冲 1.5B，等溢价跌稳再入场。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'after-ranged-105',
    stepLabel: '第三步',
    title: '中后期主线：清钥匙本 / 补炼金强化 105 / 攒 1.5B 冲终局防具',
    subtitle: '主力锤子已回归，进入刷钱攒 1.5B + 补齐最后两个百级短板阶段',
    accent: 'amber',
    items: [
      {
        id: 'todo-hammer-farm-and-attack',
        title: '有空时组队清 D3 秘法 / D4 海盗钥匙本（换暴击咖啡 + 吃攒着的战斗/经验卷轴）',
        detail:
          '主力锤子 + 专家攻击护符已就位！日常挂暮光 T3 用幸运咖啡，打 D3/D4 地下城钥匙本时记得换暴击咖啡，并把攒着的经验/战斗卷轴留在这时候开吃。',
        tag: '地下城爆发',
        costOrTime: '随时可打',
      },
      {
        id: 'todo-alchemy-enhancing-105',
        title: '强战斗队优先不主动退；空档按「先炼金 97 → 105，再强化 96 → 105」补齐最后两个百级短板',
        detail:
          '原则：有优质战斗队（如当前暮光 T3 强队）时稳挂战斗不主动跑；挂机期间可顺手挂左一买单收炼金点金料。等队伍散了或有空档时先跑炼金（97.99% 冲 105，0 风险稳赚 3~5M/h，喝现成催化茶 + 生活卷轴）；等护符/强化器回血现钞至 230M+ 后，直接按 1/5 现金法则挑 Enhancelator 正期望底材敲强化 96 → 105。',
        tag: '补短板 + 赚钱',
        costOrTime: '先炼金 → 后强化',
      },
      {
        id: 'todo-belt-auras-trials',
        title: '1~2 周内低价配齐腰带/符石 + 补光环至 50+ + 每周五报名公会试炼',
        detail:
          '等符石腰带与基础核心溢价跌稳后低价填满空槽；中后期有余钱顺手补近战技能书（猛烈光环 44 → 50+、核心主动/Buff 技能 57~62 → 65+，狂暴光环 38 → 50+）；每周五早 8:00 准时报名 CowBeyo 6 项周试炼。',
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
    note: '已于 12-29 点出 ✅（花 440 币，剩 329 币）',
  },
  {
    id: 'lab-tok-dmg-11',
    order: 2,
    phase: 'combat',
    name: '战斗伤害',
    fromTo: '10 → 11',
    cost: 440,
    note: '全战斗通用乘法增伤（当前 329 币，下趟迷宫凑齐 440 币即点）',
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
