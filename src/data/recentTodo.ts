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
  updatedAt: '2026-12-25 01:08',
  phaseTitle: '魔像洞穴 T3 稳队通宵冲魔法 98→105（6 卷轴 10h 全满）→ 今早 08:00 公会试炼',
  summary:
    '迷宫已完美收官（推到第 11 层拿满 4/6 宝箱，+20 火把容量已升至 5/15，当前又攒回 455 代币差 45 币即可升 6/15；宝箱全开、31 碎片与磁石挂卖，现金回血至 366M+）。当前正用新水法在「魔像洞穴 T3」稳队叠满 6 张水法战斗卷轴（10 小时至 12-25 10:39）+ 丛林 T1 兜底，魔法已升至 98 级，且水系技能已补升至冰霜爆裂 45 / 流水冲击 40，全力冲 105。',
  stats: [
    { label: '当前挂机状态', value: '魔像洞穴 T3', sub: '稳队挂机中 · 6 卷轴 10h 全满' },
    { label: '冲级主线', value: '魔法 98 → 105', sub: '冰霜爆裂 45 / 流水冲击 40 · 丛林 T1 兜底' },
    { label: '迷宫与代币', value: '火把 5/15 · 455 币', sub: '差 45 币升 6/15 · 新票约 12-26 中午' },
    { label: '流动资金', value: '366M+ 现金', sub: '碎片/磁石挂单回血中 · 资金充裕' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今日（周五 12-25）必做 + 魔像洞穴 T3 冲魔法 105',
    subtitle: '6 张水法战斗卷轴（经验/伤害/施法/暴击/稀有/掉落）已叠满 10 小时至 10:39，起床顺手补卷轴与报试炼',
    accent: 'indigo',
    items: [
      {
        id: 'todo-friday-trials',
        title: '今日周五早 8:00（北京时间）报名公会每周 6 项试炼',
        detail: '进公会 CowBeyo 把 6 个每周试炼全部报上名，稳拿 11,700+ 公会积分（注意试炼内不吃卷轴）。',
        tag: '今日必做',
        costOrTime: '周五 08:00',
      },
      {
        id: 'todo-magic-105',
        title: '魔像洞穴 T3（或暮光 T2/T3）稳队挂满「魔法」98 → 105 级',
        detail:
          '当前 6 卷轴覆盖到 10:39，白天/睡前按需补叠；兜底队列放「丛林星球 T1」（0 死亡、75.9K/h 经验、+3.11M/天利润）。冰霜爆裂已拉到 45、流水冲击 40，下轮迷宫前记得重算阈值，独眼巨人（原 -17）大概率提前转正！',
        tag: '第一优先',
        costOrTime: '约 2~3 天',
      },
      {
        id: 'todo-ranged-105',
        title: '魔法冲完 105 后，接力挂「远程」95 → 105 级',
        detail:
          '远程三个迷宫房（海妖 +36 / 火蜥蜴 +22 / 树精 +37）已全正数；切换远程挂机时把「施法速度卷轴」换成「攻击速度卷轴」，其余 5 张不变。',
        tag: '第二优先',
        costOrTime: '约 2~3 天',
      },
    ],
  },
  {
    id: 'next-lab',
    stepLabel: '第二步',
    title: '下一轮迷宫（约 12-26 中午新票到账）→ 秒升火把 6/15',
    subtitle: '当前已有 455 迷宫代币，下轮一进图立刻破 500 币，目标稳步推到火把容量 8/15',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-torch-6',
        title: '下轮迷宫一满 500 代币立刻点「+20 火把容量」（5/15 → 6/15）',
        detail:
          '当前 455 币仅差 45 币！1~10 层全自动跑，进 11 层后手动用完剩余斗篷拿满 11 层宝箱再结束（进迷宫别吃卷轴）。',
        tag: '迷宫升级',
        costOrTime: '差 45 代币',
      },
      {
        id: 'todo-sell-runes',
        title: '迷宫开出的「符文 / 精炼碎片 / 磁石 / 罗盘」趁高价直接变现',
        detail:
          '短期不自己搓/精炼迷宫装，开出的材料趁高价直接挂市场换现金；腰带和符石等 1~2 周溢价跌稳再低价入场。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'done-recent',
    stepLabel: '已完成里程碑',
    title: '12-24 晚间收官战果（T95 水法 + 11 层迷宫 + 魔像 T3 稳队）',
    subtitle: '水法迷宫巨蝎暴涨 +120，11 层 4 斗篷精确串拿 3 箱收官，6 卷轴 10h 通宵挂机就位',
    accent: 'amber',
    items: [
      {
        id: 'todo-done-t95-water',
        title: '【已完成】魔法 95 级 + 穿齐 +7 水系 T95 五件套 + 吃水系三书 & 迷宫对齐',
        detail:
          '实测最优技能栏：元素光环(20) + 精准(57) + 冰枪术(41) + 冰霜爆裂(45) + 流水冲击(40 垫底)。迷宫 10 战房原 8 正 2 小负（巨蝎 +16 / 巨螳螂 -15 锤 / 独眼巨人 -17 法），升级魔法至 98 与技能后待下轮迷宫前重算。',
        tag: '已完成',
        costOrTime: '已花 ~585M',
      },
      {
        id: 'todo-done-lab-f11',
        title: '【已完成】第 8~11 层迷宫完美收官 + 火把容量升至 5/15 + 宝箱变现',
        detail:
          '11 层拿下 4/6 宝箱收工，花 500 币升级「+20 火把容量 5/15」后又攒回 455 币；全开宝箱变现 31 碎片/磁石/罗盘，现金回血至 366M+。',
        tag: '已完成',
        costOrTime: '12-24 17:05',
      },
      {
        id: 'todo-done-golem-t3',
        title: '【已完成】进驻魔像洞穴 T3 稳队（交战 #550+）+ 6 水法卷轴叠满 10 小时',
        detail:
          '经验 / 伤害 / 施法速度 / 暴击率 / 稀有发现 / 战斗掉落全满 10h（至 12-25 10:39），兜底队列就位。',
        tag: '已完成',
        costOrTime: '12-25 00:39',
      },
    ],
  },
];

export const SCROLL_CHEATSHEET: ScrollCheatItem[] = [
  {
    scene: '挂战斗冲级 / 地下城（如现在挂魔法/远程）',
    scrolls: '经验 + 战斗伤害 + 攻击速度 + 暴击 + 稀有发现（玩法师再加施法速度）',
    tip: '绑定不可卖，可一次右键叠吃多张直接凑出 5~24 小时超长 Buff，白嫖提速！',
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
    title: '暴饮之囊 +5 → +10：钱够了再换，当前不急',
    note: '+10 约 1,080M，卖旧 +5 回 ~380M，净差 ~700M。魔法套已花 ~567M，现金 171M + 挂单 611M 还不够；+5 现在够用，等迷宫/双冲 105 攒到钱再说。',
  },
  {
    title: '腰带 & 符石（1~2 周后低价入场）',
    note: '等开服溢价跌稳，再花小钱买 1 槽「符石腰带」+ 基础符石填满空槽；暂不碰巨龙星球和 100 级新三采。',
  },
  {
    title: '阴森披风 +8/★ & 剩余杂物清仓',
    note: '阴森披风继续用锁定 +7，等强化 105+ 且白板 ≥ 15 件再冲 +8/+10 并精炼 ★；市场腾出空位后可顺手清掉剩余 14 样小杂物（~130M）。',
  },
];
