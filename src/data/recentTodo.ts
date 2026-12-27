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
  updatedAt: '2026-12-27 12:51',
  phaseTitle: '远程 96 → 105 稳挂中 · 明日中午迷宫升火把 7/15 · 市场剩余 32 项清仓',
  summary:
    '魔法已破 Lv.105、全 17 间房 Lv.5+ 已毕业、迷宫 20 个新阈值已全部对齐。现在没有急事，只剩稳挂远程冲 105、市场空位顺手补挂剩余 32 项清仓货，等明天（周一 12-28 12:00）迷宫新票。',
  stats: [
    { label: '当前挂机状态', value: '魔像洞穴 T3', sub: '远程 96 (25%) 冲 105 · 兜底丛林 T1 · 0 卷轴' },
    { label: '冲级进度', value: '远程 96 → 105', sub: '魔法已 105 ✅ · 总等级 1,923' },
    { label: '迷宫与代币', value: '火把 6/15 · 656 币', sub: '仅差 44 币升 7/15 · 下票 12-28 12:00' },
    { label: '房屋与资金', value: '17/17 房 Lv.5+ ✅', sub: '现钞 23.2M + 30/30 卖单 202.9M' },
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
        title: '魔像洞穴 T3 稳队挂满「远程」96 → 105 级',
        detail:
          '当前 0 阵亡稳刷中，兜底队列保持「丛林星球 T1」；继续不开战斗卷轴（经验卷轴仅剩 38 张，留给后期主力锤子再吃）。',
        tag: '持续主线',
        costOrTime: '约 2~3 天',
      },
      {
        id: 'todo-sell-remaining-32',
        title: '市场空出格子后，按「清仓卖货」表补挂剩余 32 项（61 ~ 92）',
        detail:
          '1 ~ 60 已全部挂出，切到顶部「清仓卖货」标签页从 61 彩虹圆盾开始往下点，点名字一键复制、挂完点「标记已卖」自动保存。',
        tag: '随手变现',
        costOrTime: '剩 32 项',
      },
      {
        id: 'todo-purple-gift-50',
        title: '有空顺手做 2 个快任务，领小紫牛礼物 50/50 宝箱',
        detail:
          '当前 42/50 仅差 8 分：做「奶酪锻造-绛红斧 0/5 (+6)」+「烹饪-软糖 0/83 (+2)」（顺手也可清「翠绿壶 0/11」），不急，有空顺手领即可。',
        tag: '顺手白嫖',
        costOrTime: '约 3 分钟',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '明日迷宫（周一 12-28 12:00 新票到账）→ 秒升火把 7/15',
    subtitle: '20 个新阈值已对齐（采摘 +102 / 挤奶 +96），明天直接开跑！',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-torch-7',
        title: '进图满 700 币立刻升「+20 火把容量」(6/15 → 7/15)',
        detail:
          '当前 656 币仅差 44 币，进图秒升 7/15（240 上限）。后续先拉火把到 7/15~8/15，**跳过探照灯**（纯全自动不消耗，想用库存 95 个可在迷宫助手点 + 启用），直接补战斗四件套 & 专业四件套至 12/12。',
        tag: '迷宫升级',
        costOrTime: '12-28 12:00',
      },
      {
        id: 'todo-lab-auto-hold',
        title: '「完全自动化 11/15 → 12/15」先暂缓，等能稳进 12 层再补',
        detail:
          '目前 11/15 已覆盖 11 层，暂不花 360 币，优先拉火把 7/15~8/15 与战斗/专业科技 12/12。',
        tag: '代币规划',
        costOrTime: '360 代币（后置）',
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
