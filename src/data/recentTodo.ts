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
  updatedAt: '2026-12-24 14:25',
  phaseTitle: 'T95 魔法套已买齐 → 等魔法 95 换装 → 刷新迷宫看 3 红房 → 冲 F9~12',
  summary:
    'T95 魔法套已全部买齐（水杖 250M / 警戒遗物 17.1M / 魔术师帽 96M / 水系袍服 112M / 水系袍裙 92M，合计 ~567M，均为 +7，放背包等 95 级穿）。迷宫巨螳螂 / 巨蝎 / 独眼巨人 3 房已改绑「魔法」配装。魔法 94 级约 75%，暮光 T2 蹭队中，约 1 小时内升 95。迷宫暂停在第 8 层（61 火把 / 12 斗篷 / 10 探照灯）。',
  stats: [
    { label: '当前流动资金', value: '171M + 611M', sub: '金币 + 挂单可获金 · 装备已买齐' },
    { label: '当前进行中', value: '魔法 94 ~75% → 95', sub: '暮光 T2 蹭队 · 约 1 小时内到 95' },
    { label: '迷宫暂存状态', value: '第 8 层已暂停', sub: '61 火把 / 12 斗篷 / 463 代币' },
    { label: '房屋里程碑', value: '战5+ / 生4+', sub: '17 座全部达标收工' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'now',
    stepLabel: '第一步',
    title: '魔法冲到 95 级 → 立刻秒齐 T95 魔法毕业套（今天完成！）',
    subtitle: '正在暮光 T2 抱大腿 + 暴击光环/治疗辅助 + 沼泽 T0 队列兜底，预计 1~2 小时叮咚 95',
    accent: 'indigo',
    items: [
      {
        id: 'todo-magic-95',
        title: '挂满魔法最后半级（94.5 → 95 级）',
        detail:
          '已叠 5 小时「施法+15% / 暴击+10% / 经验+20%」卷轴，全队三大光环零重叠，挂着别动即可。',
        tag: '进行中',
        costOrTime: '约 1 小时内',
      },
      {
        id: 'todo-buy-magic-t95',
        title: '【已买齐】T95 魔法套 +7 放背包 → 95 级后换进第 12 槽「魔法」',
        detail:
          '已买：涟漪三叉戟(水杖)+7 / 警戒遗物+7 / 魔术师帽+7 / 皇家水系袍服+7 / 皇家水系袍裙+7，合计 ~567M。手套继续用 ★110（双子手套全服断货），靴子用半人马靴。95 级后全部换上。',
        tag: '已完成',
        costOrTime: '已花 ~567M',
      },
      {
        id: 'todo-lab-10-of-10',
        title: '95 级换装（水杖 / 警戒遗物 / 魔术师帽 / 水系袍服 / 水系袍裙）→ 刷新迷宫推荐等级，看 3 个红房能否翻绿',
        detail:
          '巨螳螂 / 巨蝎 / 独眼巨人已绑「魔法」。换装前差距：蝎 -125(需 ≥-62) / 螳螂 -108(需 ≥-15) / 巨人 -109(需 ≥-67)。水杖克蝎和巨人；螳螂怕自然/火，若仍红再决定是否加买火/自然杖，或直接跳过该房。备选：螳螂红了就让它自动跳过，不影响其余 9 房。',
        tag: '迷宫质变',
        costOrTime: '1 分钟',
      },
    ],
  },
  {
    id: 'resume-lab',
    stepLabel: '第二步',
    title: '回到第 8 层迷宫，用 10/10 全绿战神冲穿 F9~12！',
    subtitle: '61 根火把 + 12 斗篷 + 10 探照灯 + 463 代币全在，新版代币暴涨 2.5 倍',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-finish',
        title: '继续打完暂停的第 8 层迷宫 → 冲 11~12 层出口',
        detail:
          '10/10 全绿后碰上魔法房直接秒过不绕路；11 层全自动停下后视剩余火把顺手手动摸 12 层出口（进迷宫不吃卷轴）。',
        tag: '迷宫收割',
        costOrTime: '约 30 分钟',
      },
      {
        id: 'todo-lab-torch',
        title: '迷宫出来够 500 币立刻点「+20 火把容量」（4/15 → 5/15）',
        detail:
          '当前 463 币，进 9 层立刻破 500+ 币；目标先拉到 8/15（260 根火把），暂不买 1,500 币探索家罗盘。',
        tag: '迷宫升级',
        costOrTime: '500 代币',
      },
      {
        id: 'todo-check-runes',
        title: '查一下背包 / 迷宫奖励里有没有「符文」（打到 8 层还没看到）',
        detail: '符文第 8 层起随机掉落、爆率低；迷宫奖励要结算后才发。搜背包「符文」或看迷宫页奖励列表。',
        tag: '待确认',
        costOrTime: '1 分钟',
      },
      {
        id: 'todo-sell-runes',
        title: '8 层以上打到的新材料「符文」趁高价直接挂市场卖掉',
        detail:
          '开服前 1~2 周符文溢价极高，趁土豪抢洗符石先变现；不追高买腰带/灵珠，等 1~2 周跌稳再低价入场。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'this-week',
    stepLabel: '第三步',
    title: '接下来几天主线：远程 & 魔法双冲 105 + 每周公会试炼',
    subtitle: '两套 T95 毕业装全在手，找 T2~T3 稳队叠战斗卷轴飞速冲级兼赚钱',
    accent: 'amber',
    items: [
      {
        id: 'todo-dual-105',
        title: '远程（95 → 105）与魔法（95 → 105）依次挂到 105 级',
        detail:
          '两套均为 1 血 2 蓝（太空莓蛋糕 + 火龙果/杨桃酸奶 + 杨桃软糖，软糖已补至 8,082 颗），进 T2~T3 稳队叠战斗卷轴挂机即可。',
        tag: '双系冲级',
        costOrTime: '各约 2~3 天',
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
