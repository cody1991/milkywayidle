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
  updatedAt: '2026-12-26 20:58',
  phaseTitle: '生活房 6/8 升 Lv.5 & 火把 6/15 ✅ → 暮光 T2 挂魔法 103→105（留卷轴给锤子）→ 周一中午迷宫升火把 7/15',
  summary:
    '周六进度拉满：魔法已升 Lv.103 (35%+)、远程 Lv.96 (21%+)、总等级 1,921；12-26 迷宫 11 层收官怒赚 716 代币，已升「+20 火把容量 6/15」(220 上限，余 656 币仅差 44 币升 7/15)；第一批清仓变现顺手把 6 间生活房（厨房/花园/缝纫室/奶牛棚/木棚/锻造台）全升至 Lv.5，目前 15/17 间房 Lv.5+，市场尚有 29 笔卖单共 258.7M 回血中，成交后即可补齐最后 2 间（冲泡坊 + 工作间）并继续按 27~92 清仓表滚雪球。',
  stats: [
    { label: '当前挂机状态', value: '暮光之地 T2', sub: '组队挂魔法 · 兜底丛林 T1 · 留卷轴给锤子' },
    { label: '冲级主线', value: '魔法 103 → 105', sub: '魔法 103 (35%+) · 远程 96 · 总等级 1,921' },
    { label: '迷宫与代币', value: '火把 6/15 · 656 币', sub: '仅差 44 币升 7/15 · 下票 12-28 12:00' },
    { label: '房屋与资金', value: '15/17 房 Lv.5+', sub: '仅剩冲泡坊/工作间 Lv.4 · 258.7M 卖单回血中' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今日（周六 12-26）进展 + 补齐最后 2 间 Lv.5 房 & 冲魔法 105',
    subtitle: '仅剩冲泡坊 & 工作间 2 间 Lv.4（共需 ~1.33 亿），当前 258.7M 在挂卖单成交一半多即可全满！',
    accent: 'indigo',
    items: [
      {
        id: 'todo-done-lab-1226',
        title: '【已完成】12-26 迷宫 11 层收官（+716 币）+ 升级火把容量 6/15',
        detail:
          '20 个迷宫阈值已全部刷新（巨蝎 +23 / 独眼巨人 -8 / 暗影弓手 +82 / 霜冻 +78）；花 600 币将火把容量升至 6/15（220 上限），剩余 656 代币留给周一秒升 7/15；迷宫精炼碎片×22 等产出已挂牌变现。',
        tag: '已完成',
        costOrTime: '12-26 20:24',
      },
      {
        id: 'todo-done-houses-6',
        title: '【已完成】清仓回血 + 6 间 Lv.4 生活房一口气升至 Lv.5',
        detail:
          '厨房、花园、缝纫室、奶牛棚、木棚、锻造台全部升至 Lv.5（全账号 15/17 间房已达 Lv.5+，健身房/天文台 Lv.6）；快任务也已顺手做到小紫牛礼物 42/50。',
        tag: '已完成',
        costOrTime: '12-26 20:56',
      },
      {
        id: 'todo-finish-last-2-houses',
        title: '按清仓表 27~92 继续补挂 → 回款后升满「冲泡坊 + 工作间」Lv.5',
        detail:
          '现钞 4.1M + 29 笔卖单 258.7M（另有绛红壶×15 买单）。冲泡坊(~55M) + 工作间(~77.6M) 合计约 1.33 亿，挂单卖出一半多即可收官全 17 间房 Lv.5+；清仓时仅留「31 紫茶叶×4,800」和「88 深紫壶」给冲泡坊，其余全卖。',
        tag: '第一优先',
        costOrTime: '约 1.33 亿',
      },
      {
        id: 'todo-magic-ranged-105',
        title: '暮光之地 T2 稳队挂「魔法」103 → 105，完成后接力「远程」96 → 105',
        detail:
          '兜底队列保持「丛林星球 T1」；按个人节奏**不开战斗卷轴**（经验卷轴仅剩 38 张，全部留给后期主力锤子再吃）。',
        tag: '持续主线',
        costOrTime: '不吃卷轴稳挂',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '下一轮迷宫（周一 12-28 12:00 新票到账）→ 秒升火把 7/15',
    subtitle: '当前已有 656 迷宫代币，距 7/15（700 币）仅差 44 币；目标先拉到火把 8/15 再补自动化 12/15',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-torch-7',
        title: '周一进迷宫一满 700 代币立刻点「+20 火把容量」（6/15 → 7/15）',
        detail:
          '当前 656 币仅差 44 币！预计下轮打完还能剩 ~650 币，周三（12-30）即可连升 8/15（800 币）。',
        tag: '迷宫升级',
        costOrTime: '差 44 代币',
      },
      {
        id: 'todo-lab-auto-hold',
        title: '「完全自动化 11/15 → 12/15」先暂缓，等能稳进 12 层再补',
        detail:
          '目前 11/15 已覆盖到 11 层（今天正卡在 11 层结束），先花 360 币会拖慢火把 7/15 → 8/15 节奏；等火把 7/15~8/15 稳定进 12 层时再补 12/15 无缝衔接。',
        tag: '代币规划',
        costOrTime: '360 代币（后置）',
      },
      {
        id: 'todo-sell-runes',
        title: '迷宫产出的精炼碎片 / 符文 / 宝箱继续趁高价变现，腰带先观望',
        detail:
          '当前符石腰带 149M + 基础符石核心 50.8M 仍有新版本溢价，先按兵不动攒钱冲 1.5B（等 1~2 周跌稳再低价配腰带/符石）。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'done-recent',
    stepLabel: '已完成里程碑',
    title: '12-25 战果（+10 暴饮之囊 + 元素光环 Lv.33 + 周五公会试炼）',
    subtitle: '主力大件与光环一步到位，周五 6 项公会试炼全部报满',
    accent: 'amber',
    items: [
      {
        id: 'todo-done-pouch-10',
        title: '【已完成】无缝拿下「+10 暴饮之囊」+ 元素光环 Lv.33 + 12 套配装补满',
        detail:
          '换上 +10 暴饮之囊（最大 HP/MP 1,697→1,740），元素光环从 Lv.20 拉至 Lv.33；补满专家茶叶箱/咖啡箱（各 27）及各类主力茶/咖啡。',
        tag: '已完成',
        costOrTime: '12-25 14:47',
      },
      {
        id: 'todo-friday-trials',
        title: '【已完成】周五公会 CowBeyo 6 项每周试炼全部报名',
        detail: '稳拿 11,700+ 公会积分（试炼内不吃卷轴）。',
        tag: '已完成',
        costOrTime: '12-25 09:24',
      },
      {
        id: 'todo-done-t95-water',
        title: '【已完成】穿齐 +7 水系 T95 五件套 + 魔法破 100 级',
        detail:
          '技能栏：元素光环(33) + 精准(57) + 冰枪术(41) + 冰霜爆裂(45) + 流水冲击(40)，迷宫巨蝎从 -64 翻正至 +23。',
        tag: '已完成',
        costOrTime: '12-24 ~ 12-25',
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
