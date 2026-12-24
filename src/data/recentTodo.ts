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
  updatedAt: '2026-12-24 11:02（12/24 大更新后）',
  phaseTitle: '全屋 Lv.5 + 远程 105 → 开启魔法 10/10（不追高新版本）',
  summary:
    '12/24 大更新全面加强了你的远程套（弓攻速+克拉肯）和锤子套（连枷+怒涛），迷宫代币暴涨 2.5 倍！迷宫 20 房阈值与远程 1 血 2 蓝已全部调好；今天把剩下 6 个房屋升 Lv.5，接下来安心挂 3 天远程冲 105，迷宫 8+ 层掉的符文趁高价卖掉。',
  stats: [
    { label: '当前可用现金', value: '~616M', sub: '+ 120M 市场挂单' },
    { label: '当前挂机主线', value: '远程 95 → 105', sub: '1 血 2 蓝已稳 · 约 3 天' },
    { label: '迷宫进度', value: '7/10 绿 · 11层自动', sub: '海妖/树精+36 · 宝箱怪+31' },
    { label: '12/24 新版本策略', value: '卖符文 · 不追高', sub: '等 1~2 周降价再买腰带' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今天点完（一次性操作）',
    subtitle: '迷宫阈值与远程 1 血 2 蓝均已搞定，今天只剩升完 6 个生活房屋',
    accent: 'indigo',
    items: [
      {
        id: 'todo-house-lv5',
        title: '把剩下 6 个 Lv.3 生活房屋全部升到 Lv.5',
        detail:
          '依次点开「奶牛棚 / 花园 / 木棚 / 锻造台 / 工作间 / 缝纫室」→ 点「加入购物清单」一键买齐材料升级。升完后依然留有 400M+ 现金，永久吃到全局经验与稀有发现加成。',
        tag: '房屋升级',
        costOrTime: '约 200M',
      },
    ],
  },
  {
    id: 'this-week',
    stepLabel: '第二步',
    title: '这 3 天挂机主线（远程 105 + 迷宫火把 + 卖符文）',
    subtitle: '安心挂机吃版本加强红利，100 级新三采已跳水不用切',
    accent: 'emerald',
    items: [
      {
        id: 'todo-ranged-105',
        title: '组队挂远程 95 → 105 级',
        detail:
          '远程配装已改为 1 血 2 蓝（太空莓蛋糕 + 火龙果酸奶 + 杨桃软糖，默认缺失 MP 触发）且 5 号槽保留「稳定射击」，在 0 死亡组队图（如魔像洞穴 T1）稳稳挂到 105 级。',
        tag: '核心冲级',
        costOrTime: '约 3 天',
      },
      {
        id: 'todo-lab-torch',
        title: '迷宫代币全点「+20 火把容量」（暂不买 1,500 币罗盘）',
        detail:
          '更新后 10 层出口代币暴涨至 125 币（2.5 倍）！代币优先把火把从 4/15 拉到 8/15（下级 500 币）；「自动开始下一次探索」保持「否」方便手动冲 12 层。注意：卷轴在迷宫内不生效，进迷宫直接裸进即可！',
        tag: '迷宫代币',
        costOrTime: '持续投入',
      },
      {
        id: 'todo-sell-runes',
        title: '迷宫 8 层以上打到的「符文」趁高价直接挂市场卖掉',
        detail:
          '新版本前 1~2 周符文溢价极高，趁大佬抢洗符石先变现；等后面价格跌稳再低价买回，先不买腰带/灵珠。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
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
    subtitle: '解决最后 3 个红房：巨螳螂 (-15)、巨蝎 (-62)、独眼巨人 (-67)',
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

export const SCROLL_CHEATSHEET: ScrollCheatItem[] = [
  {
    scene: '挂战斗冲级 / 地下城（如现在挂远程 105）',
    scrolls: '经验 + 战斗伤害 + 攻击速度 + 暴击 + 稀有发现（玩法师再加施法速度）',
    tip: '绑定不可卖，可一次右键叠吃 24~48 张直接凑出 12~24 小时超长 Buff，白嫖提速！',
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
    title: '腰带 & 符石（1~2 周后入场）',
    note: '等开服溢价跌稳，再花小钱买 1 槽「符石腰带」+ 基础符石填满空槽；暂不碰巨龙星球和 100 级新三采。',
  },
  {
    title: '暴饮之囊 +10 & 阴森披风 +8/★',
    note: '暴饮跳过 +8，以后卖旧 +5 一步换 +10；阴森披风继续用锁定 +7，等强化 105+ 且白板 ≥ 15 件再冲 +8/+10 并精炼 ★。',
  },
  {
    title: '单刷钥匙口诀（待新版模拟器重测）',
    note: '12/24 更新上调了高难怪物血量与掉率，后续要单刷攒钥匙时用新版模拟器（layu.love）重跑一遍最优难度。',
  },
];
