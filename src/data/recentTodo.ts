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

export const RECENT_TODO_META = {
  updatedAt: '2026-12-24 10:10',
  phaseTitle: '远程 105 + 全屋 Lv.5 → 开启魔法 10/10',
  summary:
    '今天先把剩下 6 个生活房升到 Lv.5；接下来 3 天安心组队挂远程到 105 级，迷宫代币全点 +20 火把；远程 105 后买牛铃袋和魔法套，把最后 3 个红房全打绿。',
  stats: [
    { label: '当前可用现金', value: '~616M', sub: '+ 120M 市场挂单' },
    { label: '当前挂机主线', value: '远程 95 → 105', sub: '预计 ~3 天完成' },
    { label: '迷宫进度', value: '7/10 战斗房绿', sub: '11 层全自动 · 下步囤火把' },
    { label: '下个大阶段', value: '魔法 94 → 105', sub: '补齐最后 3 个红房' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今天就能点完（一次性操作）',
    subtitle: '花几分钟点完，永久吃到房屋全局经验/稀有发现和 11 层全自动红利',
    accent: 'indigo',
    items: [
      {
        id: 'todo-house-lv5',
        title: '把剩下 6 个 Lv.3 生活房屋全部升到 Lv.5',
        detail:
          '依次点开「奶牛棚 / 花园 / 木棚 / 锻造台 / 工作间 / 缝纫室」→ 点「加入购物清单」一键买齐材料升级。升完后依然留有 400M+ 现金。',
        tag: '房屋升级',
        costOrTime: '约 200M',
      },
      {
        id: 'todo-lab-auto11',
        title: '确认迷宫「完全自动化到层数」已改成 11',
        detail:
          '11/15 自动化已升级完成；下次进迷宫前确认自动层数拉到 11，并提前吃满 8 个 1 小时封印。',
        tag: '迷宫设置',
        costOrTime: '1 分钟',
      },
    ],
  },
  {
    id: 'this-week',
    stepLabel: '第二步',
    title: '这 3 天挂机主线（远程 105 + 囤迷宫火把）',
    subtitle: '安心挂机攒等级和代币，不需要来回换装折腾',
    accent: 'emerald',
    items: [
      {
        id: 'todo-ranged-105',
        title: '组队挂远程 95 → 105 级',
        detail:
          '保持 T95 远程套（5 号技能槽保留「稳定射击」方便迷宫全自动），在 0 死亡、200K~300K/h 的组队图（如魔像洞穴 T1）稳稳挂到 105 级，把海妖 / 树精 / 火蜥蜴推到 +45 / +43 / +30+。',
        tag: '核心冲级',
        costOrTime: '约 3 天',
      },
      {
        id: 'todo-lab-torch',
        title: '迷宫代币全部优先点「+20 火把容量」',
        detail:
          '当前 4/15，目标一口气拉到 8/15（260 上限，下级 500 币，左数第 2 张卡），先把高层探索步数拉满；之后再补攻击速度 / 战斗伤害 / 暴击率。',
        tag: '迷宫代币',
        costOrTime: '持续投入',
      },
      {
        id: 'todo-friday-trials',
        title: '周五早 8:00（北京时间）报名公会每周 6 项试炼',
        detail: '进公会 CowBeyo 把 6 个每周试炼全部报上名，稳拿 11,700+ 公会积分。',
        tag: '每周必做',
        costOrTime: '周五 08:00',
      },
    ],
  },
  {
    id: 'next-magic',
    stepLabel: '第三步',
    title: '远程 105 之后 → 开启魔法（冲刺 10/10 战斗房）',
    subtitle: '解决最后 3 个红房：巨螳螂 (-17)、巨蝎 (-64)、独眼巨人 (-69)',
    accent: 'amber',
    items: [
      {
        id: 'todo-cowbell-bag',
        title: '市场买 1 个「牛铃袋」解锁第 12 个配装栏位',
        detail: '专门给魔法留独立配装槽，不挤压现有生活 / 锤子 / 远程配装。',
        tag: '配装槽位',
        costOrTime: '远程 105 后',
      },
      {
        id: 'todo-magic-gear',
        title: '购置 T95 魔法配装（届时按实时市价出清单）',
        detail:
          '核心方向：自然法杖 + 火法杖 + 月光/皇家系列防具 + 警戒遗物等，等准备买的时候按当时市场价精准配齐。',
        tag: '魔法装备',
        costOrTime: '待询价',
      },
      {
        id: 'todo-magic-105',
        title: '挂魔法 94 → 105 级，达成迷宫 10/10 全绿',
        detail: '魔法成型并升到 105 后，10 个迷宫战斗房全部转绿，冲击 F12+ 毫无短板。',
        tag: '终极补短板',
        costOrTime: '约 3~4 天',
      },
    ],
  },
];

export const DEFERRED_ITEMS: DeferredItem[] = [
  {
    title: '暴饮之囊：卖旧 +5 一步换 +10',
    note: '跳过 +8（无买单且会掏空现金），等后面资金充裕时卖旧 +5（~380M）直接买 +10（~1,080M）。',
  },
  {
    title: '阴森披风：继续用锁定 +7，暂不冲 +8 / 不精炼 ★',
    note: '等强化 105+ 且免费白板攒到 15+ 件后，再用锁定的 +6 备份双件跳蛙冲 +8/+10，最后一次性精炼 ★。',
  },
  {
    title: '单刷攒地下城钥匙口诀：4 · 2 · 2 · 1',
    note: '统一用「锤子-吸血」（1 血 2 蓝）：眼球星球 T4 / 魔像洞穴 T2 / 暮光之地 T2 / 地狱深渊 T1。',
  },
];
