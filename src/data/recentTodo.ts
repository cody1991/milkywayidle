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
  updatedAt: '2026-12-28 10:10',
  phaseTitle: '远程 100 → 105 冲刺中 · 今日中午迷宫升火把 7/15 · 第二批清仓清单 122 项已出炉',
  summary:
    '远程已升至 Lv.100 (90%)、物理光环已拉升（现钞 47M + 9/30 挂单 107M）、原 92 项清仓清单已清空并生成第二批 122 项新清单。现在眼球 T3 稳挂冲 105，等今日 12:00 迷宫新票。',
  stats: [
    { label: '当前挂机状态', value: '眼球星球 T3', sub: '远程 100 (90%) 冲 105 · 3 人队' },
    { label: '冲级进度', value: '远程 100 → 105', sub: '魔法已 105 ✅ · 总等级 1,927' },
    { label: '迷宫与代币', value: '火把 6/15 · 656 币', sub: '仅差 44 币升 7/15 · 今日 12:00 新票' },
    { label: '房屋与资金', value: '现钞 47M', sub: '17/17 房 Lv.5+ ✅ · 9/30 卖单 107M' },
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
        title: '魔像洞穴 T3 挂满「远程」99 → 105 级（可叠开伤害/攻速卷轴提速）',
        detail:
          '当前 3 人队 202.6K/h（5 号位已切箭雨 Lv.41，预设保持稳定射击不覆盖）。经验卷轴(42张)继续留给后期主力锤子，但包里伤害(119)/攻速(135)/暴击(58)卷轴很富裕，可直接叠开提速；现钞 145M 也可顺手把凶猛光环(38)拉到 50+。',
        tag: '持续主线',
        costOrTime: '约 1.5~2 天',
      },
      {
        id: 'todo-sell-remaining-32',
        title: '按新版「清仓卖货」清单挂出第二批（122 项），盯住「神圣强化器 +9 (63.75M)」',
        detail:
          '原 92 项已全部清空 ✅，已按实时背包重出第二批 122 项清单（现钞 47M + 9/30 挂单 107M，21 个空槽可用）。优先挂迷宫专家食物/茶/咖啡箱、多余战斗/生活精华与高量材料；同时检查「神圣强化器 +9」盘口是否被压价。',
        tag: '第二批清仓',
        costOrTime: '9/30 挂单中',
      },
      {
        id: 'todo-purple-gift-50',
        title: '小紫牛礼物新一轮 14/50（不急，随手推进）',
        detail:
          '上一轮已跨过 50/50 进度 ✅；当前任务栏 3/20（击败臭鼬 0/63、冲泡效率茶 169/542、制作紫心木板 0/461），后续顺手清即可。',
        tag: '顺手白嫖',
        costOrTime: '新一轮 14/50',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '今日迷宫（周一 12-28 12:00 新票到账）→ 秒升火把 7/15',
    subtitle: '20 个新阈值已对齐（远程三怪已涨至 +35/+36/+20），中午直接开跑！',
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
