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
  updatedAt: '2026-12-27 12:21',
  phaseTitle: '全 17 间房 Lv.5+ 毕业 ✅ & 魔法 104(99.5%) 冲线 → 切远程 96→105 → 明日中午迷宫升火把 7/15',
  summary:
    '周日中午里程碑全线达成：最后 2 间生活房（冲泡坊 + 工作间）已全升 Lv.5，全账号 17/17 间房全部达到 Lv.5+（健身房/天文台 Lv.6）；市场 30/30 格满挂 202.88M 且 0 笔压价，现钞稳留 23.22M；魔像洞穴 T3 稳队挂机中，魔法已 Lv.104 (99.51%) 几分钟内破 105 级，随后无缝切远程冲 96→105（留卷轴给锤子）。',
  stats: [
    { label: '当前挂机状态', value: '魔像洞穴 T3', sub: '魔法 104 (99.51%) 几分钟破 105 · 准备切远程' },
    { label: '冲级主线', value: '魔法 105 → 远程 105', sub: '魔法即将 105 · 远程 96 (21%) · 总等级 1,922' },
    { label: '迷宫与代币', value: '火把 6/15 · 656 币', sub: '仅差 44 币升 7/15 · 下票 12-28 12:00' },
    { label: '房屋与资金', value: '17/17 房 Lv.5+ ✅', sub: '现钞 23.2M + 30/30 卖单 202.9M（0 压价）' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今日（周日 12-27）收尾：魔法 105 冲线 → 切远程 96→105',
    subtitle: '全 17 间房 Lv.5+ 与 30/30 满格无压价挂单已就位，今天只剩切远程 + 顺手领 50/50 礼物箱！',
    accent: 'indigo',
    items: [
      {
        id: 'todo-done-all-17-houses',
        title: '【已完成】全 17 间房屋 Lv.5+ 全部毕业 + 30/30 市场满格 0 压价',
        detail:
          '冲泡坊 & 工作间已升 Lv.5（全 17 间房 Lv.5+，健身房/天文台 Lv.6）；市场 30/30 格满挂 202.88M 且 0 笔被压价，现钞稳留 23.22M。',
        tag: '已完成',
        costOrTime: '12-27 12:20',
      },
      {
        id: 'todo-switch-to-ranged',
        title: '魔法破 105 级后（仅差 0.49%），无缝切换「远程」挂 96 → 105',
        detail:
          '切远程预设挂多怪图冲级时，记得检查 5 号技能是否用「箭雨」（迷宫单挑再换回稳定射击），确认饮料为超级远程咖啡(2,176) + 迅捷 + 暴击咖啡，兜底队列保持丛林 T1，继续不开战斗卷轴留给锤子。',
        tag: '第一优先',
        costOrTime: '几分钟后切',
      },
      {
        id: 'todo-purple-gift-50',
        title: '切远程空档顺手做 2 个快任务，领小紫牛礼物 50/50 宝箱',
        detail:
          '当前 42/50 仅差 8 分：做「奶酪锻造-绛红斧 0/5 (+6)」+「烹饪-软糖 0/83 (+2)」（顺手也可清「翠绿壶 0/11」），几分钟就能领 50/50 礼物箱。',
        tag: '顺手白嫖',
        costOrTime: '约 3 分钟',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '明日迷宫（周一 12-28 12:00 新票到账）→ 刷新阈值 + 秒升火把 7/15',
    subtitle: '全 17 房 Lv.5+ 且魔法破 105 后，明天进图前先刷新推荐阈值，进图立刻升火把 7/15！',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-refresh-and-torch-7',
        title: '进迷宫前刷新自动化阈值 → 进图满 700 币立刻升「+20 火把容量」(6/15 → 7/15)',
        detail:
          '全生活房 Lv.5 + 魔法 105 会让生活房与魔法房阈值再涨一截；当前 656 币仅差 44 币，进图秒升 7/15（240 上限）。打完看火把余量决定 7/15 停手转探照灯/战斗科技，还是再升 8/15。',
        tag: '迷宫升级',
        costOrTime: '12-28 12:00',
      },
      {
        id: 'todo-lab-auto-hold',
        title: '「完全自动化 11/15 → 12/15」先暂缓，等能稳进 12 层再补',
        detail:
          '目前 11/15 已覆盖 11 层，暂不花 360 币，优先把火把升到 7/15~8/15 与探照灯/战斗四件套补强。',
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
