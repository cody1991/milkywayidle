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
  updatedAt: '2026-12-24 16:02',
  phaseTitle: 'T95 水法已穿齐调优 → 推完 F8 换 500 币火把 → 魔法 95→105 → 远程 95→105',
  summary:
    '魔法已达 95 级并穿齐 +7 水系 T95 套装，水系三书已吃到冰枪 41 / 冰霜爆裂 25 / 流水冲击 29，实测最优技能栏为「元素光环 + 精准 + 冰枪术 + 冰霜爆裂 + 流水冲击(垫底)」。迷宫 10 个战斗房已 8 个正数（巨蝎暴涨至 +16），仅剩巨螳螂(-15 锤子) / 独眼巨人(-17 魔法) 两个小负数且阈值已对齐。迷宫暂停在 8 层（61 火把 / 12 斗篷 / 10 探照灯 / 490 代币，差 10 币满 500）。',
  stats: [
    { label: '迷宫战斗房状态', value: '8 正 / 2 小负', sub: '巨蝎 +16 · 巨螳螂 -15(锤) · 巨人 -17(法)' },
    { label: '当前挂机目标', value: '魔法 95 → 105', sub: '暮光 T2 组队 · 冲完再挂远程 95→105' },
    { label: '迷宫暂存状态', value: '第 8 层 · 490 币', sub: '61 火把 / 12 斗篷 · 差 10 币换火把上限' },
    { label: '水法配装技能', value: '已全部到位', sub: '元素光环 + 精准 + 冰枪41/爆裂25/流水29' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'resume-lab',
    stepLabel: '第一步',
    title: '继续推完第 8 层迷宫 → 满 500 代币立刻换火把容量',
    subtitle: '61 根火把 + 12 斗篷 + 10 探照灯 + 490 代币（差 10 币满 500！），进迷宫不吃卷轴',
    accent: 'emerald',
    items: [
      {
        id: 'todo-lab-finish',
        title: '继续打完暂停的第 8 层迷宫 → 冲 11~12 层出口',
        detail:
          '8 个正数房稳打（含巨蝎 +16），巨螳螂(-15 锤) / 独眼巨人(-17 法) 已对齐阈值遇高层自动绕开；11 层停下后视剩余火把手动摸 12 层出口（进迷宫别吃卷轴）。',
        tag: '现在就做',
        costOrTime: '约 30 分钟',
      },
      {
        id: 'todo-lab-torch',
        title: '代币一过 500 立刻点「+20 火把容量」（4/15 → 5/15）',
        detail:
          '当前 490 币，再打一两格就破 500！中期目标拉到 8/15（260 根火把），暂不买 1,500 币探索家罗盘。',
        tag: '迷宫升级',
        costOrTime: '500 代币',
      },
      {
        id: 'todo-check-runes',
        title: '查背包 / 迷宫奖励有没有掉「符文」，有就趁高价直接卖',
        detail:
          '符文第 8 层起随机掉落、结算后发；开服前 1~2 周溢价极高，趁高价直接挂市场变现，先不追高买腰带/灵珠。',
        tag: '版本套利',
        costOrTime: '随掉随卖',
      },
    ],
  },
  {
    id: 'this-week',
    stepLabel: '第二步',
    title: '中期主线：先魔法 95 → 105，再远程 95 → 105',
    subtitle: '两套 T95 毕业装全在手，找 T2~T3 稳队叠战斗卷轴飞速冲级兼赚钱',
    accent: 'indigo',
    items: [
      {
        id: 'todo-magic-105',
        title: '优先挂「魔法」95 → 105 级（点一下配装栏「装备配装」用新水法）',
        detail:
          '在暮光之地 T2/T3 组队叠满战斗卷轴挂机；魔法冲到 100~105 后，独眼巨人（-17）不花一分钱也会自然转正，迷宫变 9/10 正数！',
        tag: '第一优先',
        costOrTime: '约 2~3 天',
      },
      {
        id: 'todo-ranged-105',
        title: '魔法冲完后，再挂「远程」95 → 105 级',
        detail:
          '远程三个迷宫房（海妖 +36 / 火蜥蜴 +22 / 树精 +37）已全正数，不急，等魔法 105 后再接力挂到 105。',
        tag: '第二优先',
        costOrTime: '约 2~3 天',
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
    id: 'done-today',
    stepLabel: '今日已完成',
    title: 'T95 水法毕业换装 + 迷宫自动化调优',
    subtitle: '实测元素光环 + 精准比暴击光环 + 吸血高出 10+ 级，巨蝎单房暴涨 +120',
    accent: 'amber',
    items: [
      {
        id: 'todo-done-t95-water',
        title: '【已完成】魔法到 95 级 + 穿齐 +7 水系 T95 五件套 + 吃水系三书',
        detail:
          '涟漪三叉戟 / 警戒遗物 / 魔术师帽 / 皇家水系袍服 / 皇家水系袍裙全 +7（~567M）；冰枪术 Lv.41 / 冰霜爆裂 Lv.25 / 流水冲击 Lv.29（~18M）。',
        tag: '已完成',
        costOrTime: '已花 ~585M',
      },
      {
        id: 'todo-done-lab-tune',
        title: '【已完成】迷宫 3 房绑定与阈值对齐',
        detail:
          '巨蝎：魔法 ≥ 16（+16，原 -104）；巨螳螂：改回锤子 ≥ -15（-15）；独眼巨人：魔法 ≥ -17（-17，原 -60）。',
        tag: '已完成',
        costOrTime: '已对齐',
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
