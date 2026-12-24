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
  updatedAt: '2026-12-24 12:07',
  phaseTitle: '迷宫冲 F11/12 + 叠卷轴冲远程 105 → 开启魔法 10/10',
  summary:
    '全屋升级已圆满收工（7 战斗屋 Lv.5+ / 10 生活屋 Lv.4+），迷宫 20 房阈值与远程 1 血 2 蓝均已调好。本轮迷宫打完立刻升 +20 火把、卖掉高价符文，随后叠吃战斗卷轴稳挂 3 天远程冲 105，等现金回到 650M+ 直接开启魔法！',
  stats: [
    { label: '当前可用现金', value: '349M', sub: '+ 113M 市场挂单' },
    { label: '房屋里程碑', value: '战5+ / 生4+', sub: '17 座全部达标收工' },
    { label: '当前迷宫', value: '自动冲 F11', sub: '7/10 绿 · 裸进不吃卷轴' },
    { label: '下个大阶段', value: '远程105 → 魔法', sub: '预计 3 天后启动魔法套' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'now',
    stepLabel: '第一步',
    title: '这局迷宫打完立刻做',
    subtitle: '12/24 新版迷宫出口代币暴涨 2.5 倍，8 层以上直接掉高价符文',
    accent: 'indigo',
    items: [
      {
        id: 'todo-lab-torch',
        title: '11 层自动停下后视火把摸 12 层 → 够 500 币点「+20 火把容量」',
        detail:
          '当前火把 4/15（下级 500 币，左数第 2 张卡），目标一路拉到 8/15；暂不买 1,500 币探索家罗盘。「自动开始下一次探索」保持「否」。',
        tag: '迷宫升级',
        costOrTime: '500 代币',
      },
      {
        id: 'todo-sell-runes',
        title: '8 层以上掉的新材料「符文」直接挂市场趁高价卖掉',
        detail:
          '开服前 1~2 周符文溢价极高，趁土豪抢洗符石先变现；不买高价腰带/灵珠，等 1~2 周跌稳再低价入场。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
      {
        id: 'todo-resume-ranged',
        title: '切回组队挂远程，顺手叠吃战斗卷轴白嫖 12 小时加速',
        detail:
          '迷宫打完切回 0 死亡组队图（如魔像洞穴 T1），把「经验 / 战斗伤害 / 攻击速度 / 暴击 / 稀有发现」卷轴各一次吃 24 张，白嫖加速冲 105。',
        tag: '白嫖提速',
        costOrTime: '1 分钟',
      },
    ],
  },
  {
    id: 'this-week',
    stepLabel: '第二步',
    title: '这 3 天挂机主线（远程 95 → 105）',
    subtitle: '1 血 2 蓝零空蓝挂机，攒等级 + 攒回 650M+ 魔法套启动资金',
    accent: 'emerald',
    items: [
      {
        id: 'todo-ranged-105',
        title: '稳稳挂远程从 95 级冲到 105 级',
        detail:
          '保持 T95 远程毕业套 + 1 血 2 蓝（太空莓蛋糕 + 火龙果酸奶 + 杨桃软糖）+ 5 号槽稳定射击，约 3 天达成 105 级。',
        tag: '核心冲级',
        costOrTime: '约 3 天',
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
    subtitle: '神秘研究室已提前升到 Lv.5！解决最后 3 个红房：巨螳螂 (-15)、巨蝎 (-62)、独眼巨人 (-67)',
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
        title: '购置 T95 魔法配装（届时按实时市价出精确采购单）',
        detail:
          '核心方向：自然法杖 + 火法杖 + 月光/皇家系列防具 + 警戒遗物等，3 天后预计手里有 650M+ 现金可直接配齐。',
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
