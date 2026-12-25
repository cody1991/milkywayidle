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
  updatedAt: '2026-12-25 14:48',
  phaseTitle: '暴饮 +10 & 元素光环 33 毕业 ✅ → 地狱深渊 T1 挂魔法 100→105（6 卷轴至 24:00）→ 明日中午迷宫',
  summary:
    '今日里程碑全线达成：周五 6 项公会试炼已报满、魔法破 100 级（当前 31%+）、无缝拿下「+10 暴饮之囊」（最大 HP/MP 1,697→1,740）、12 套配装全检修复并补满低库存茶/咖啡，顺手把元素光环从 Lv.20 拉到 Lv.33（迷宫巨蝎 +22 / 独眼巨人 -10 / 暗影弓手 +81）。6 张水法卷轴已补齐至今晚 24:00，市场尚有 ~240M 挂单持续回血。',
  stats: [
    { label: '当前挂机状态', value: '地狱深渊 T1', sub: 'NickLau + CGLY 稳队 · 6 卷轴至 24:00' },
    { label: '冲级主线', value: '魔法 100 → 105', sub: '已 100 (31%+) · 元素光环已拉至 Lv.33' },
    { label: '迷宫与代币', value: '火把 5/15 · 455 币', sub: '巨蝎 +22 / 独眼巨人 -10 · 新票 12-26 中午' },
    { label: '大件与资金', value: '暴饮之囊 +10 ✅', sub: '240M 挂单回血中 · 配装与耗材全满' },
  ],
};

export const RECENT_TODO_SECTIONS: RecentTodoSection[] = [
  {
    id: 'today',
    stepLabel: '第一步',
    title: '今日（周五 12-25）进展 + 地狱深渊 T1 冲魔法 105',
    subtitle: '6 张水法战斗卷轴已精准补至今晚 24:00（~00:08 到期），睡前按需补通宵卷轴即可！',
    accent: 'indigo',
    items: [
      {
        id: 'todo-friday-trials',
        title: '【已完成】今日周五公会每周 6 项试炼已全部报名',
        detail: '已进公会 CowBeyo 报满本周 6 项试炼，稳拿 11,700+ 公会积分（试炼内不吃卷轴）。',
        tag: '已完成',
        costOrTime: '12-25 09:24',
      },
      {
        id: 'todo-done-pouch-10',
        title: '【已完成】无缝拿下「+10 暴饮之囊」+ 元素光环 Lv.33 + 12 套配装耗材补满',
        detail: '换上 +10 暴饮之囊（最大 HP/MP 1,697→1,740），元素光环从 Lv.20 升至 Lv.33（迷宫巨蝎 +22 / 独眼巨人 -10 / 暗影弓手 +81）；锤子换暴击咖啡，补满究极强化茶(303) / 采集茶(559) / 究极近战咖啡(378)。',
        tag: '已完成',
        costOrTime: '12-25 14:47',
      },
      {
        id: 'todo-magic-105',
        title: '地狱深渊 T1 稳队挂满「魔法」100 → 105 级（6 卷轴已续至 24:00）',
        detail:
          '当前 1 血 2 蓝（蛋糕 + 杨桃软糖 + 杨桃酸奶）满蓝稳刷，6 张水法卷轴已各补 17 张覆盖至今晚 24:00（~00:08），睡前按需再补通宵（注意明天中午进迷宫前别溢出）；兜底队列放「丛林星球 T1」。',
        tag: '第一优先',
        costOrTime: '约 1.5~2 天',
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
