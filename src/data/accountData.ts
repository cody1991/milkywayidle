export type Severity = 'ok' | 'warn' | 'critical';
export type Priority = 'P0' | 'P1' | 'P2' | 'P3';
export type Category = 'guild' | 'inventory' | 'gear' | 'labyrinth' | 'alchemy' | 'enhancing' | 'dungeon' | 'skills' | 'house';

export interface SkillItem {
  id: string;
  name: string;
  enName: string;
  level: number;
  progress: number;
  bonus?: number;
  group: 'combat' | 'life';
}

export interface GearSlot {
  slot: string;
  item: string;
  refined?: boolean;
  enhancement?: number;
  status: Severity;
  note?: string;
}

export interface Loadout {
  id: string;
  name: string;
  role: string;
  summary: string;
  status: Severity;
  gear: GearSlot[];
  abilities: { name: string; level: number; trigger?: string; status?: Severity; note?: string }[];
  food: { name: string; stock?: number; trigger?: string; status?: Severity; note?: string }[];
  drinks: { name: string; stock?: number; status?: Severity; note?: string }[];
}

export interface LabyrinthUpgrade {
  id: string;
  name: string;
  current: number;
  max: number;
  nextCost?: number;
  recommended?: boolean;
  note?: string;
}

export interface LabyrinthRoom {
  name: string;
  enName: string;
  type: 'combat' | 'skilling';
  loadout: string;
  skipThreshold: number;
  weakness?: string;
  note?: string;
}

export interface HouseRoom {
  id: string;
  name: string;
  skill: string;
  group: 'combat' | 'life';
  current: number;
  target: number;
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  priority: Priority;
  category: Category;
  impact: string;
  done: boolean;
  custom?: boolean;
}

export interface GearUpgradeTarget {
  id: string;
  name: string;
  slot: string;
  currentEnh: number;
  targetEnh: number;
  multiplierNote: string;
  priority: Priority;
}

export interface ShrineBuff {
  id: string;
  name: string;
  type: 'combat' | 'life';
  current: number;
  guildCap: number;
  effectPerLv: string;
  tokenCostLv1: number;
  creditCostLv1: string;
}

export interface InventoryActionItem {
  name: string;
  qty: string;
  estValue: string;
  action: 'sell' | 'use' | 'keep';
  reason: string;
}

export interface DungeonTokenPlan {
  dungeon: string;
  tokens: string;
  bestItem: string;
  tokenCost: number;
  goldPerToken: string;
  estValue: string;
  avoidNote: string;
}

export interface StaleOrder {
  item: string;
  qty: string;
  listedPrice: string;
  currentAsk: string;
  netValue: string;
  age: string;
  status: string;
}

export const ACCOUNT_PROFILE = {
  name: 'xavierma',
  characterId: '334613',
  profileUrl: 'https://www.milkywayidle.com/game?characterId=334613',
  mode: 'Standard',
  snapshotDate: '2026-12-23',
  totalLevel: 1907,
  combatLevel: 136.98,
  totalAssets: '18.57B',
  liquidAssets: '14.69B',
  equippedValue: '7.64B',
  tradeableInventory: '7.04B',
  illiquidAssets: '3.89B',
  untradeableTokensValue: '1.95B',
  dailyProfit7d: '68.94M/天',
  combatGearScore: 8448,
  skillingGearScore: 5600,
  gold: '616M (+120M 市场待收)',
  cowbells: 161,
  currentAction: '全套 T95 远程毕业 & 迷宫 7/10 战斗房翻绿 ✅',
  tokens: [
    { name: '海盗代币', value: '已兑换挂牌', estValue: '回款中' },
    { name: '阴森代币', value: '已兑换挂牌', estValue: '回款中' },
    { name: '牛铃', value: '161', estValue: '已开 11 配装槽' },
    { name: '秘法代币', value: '已兑换挂牌', estValue: '回款中' },
    { name: '奇幻代币', value: '6,578', estValue: '16.1M' },
    { name: '任务代币', value: '91', estValue: '3.8M (大陨石舱)' },
    { name: '迷宫代币', value: '428', estValue: '下轮满 500 升火把' },
    { name: '公会代币', value: '51,031', estValue: '神龛 10/10 全亮' },
  ],
};

export const DUNGEON_TOKEN_PLANS: DungeonTokenPlan[] = [
  {
    dungeon: '海盗商店 (Pirate)',
    tokens: '315K',
    bestItem: '神射胸针 / 克拉肯皮革 (或克拉肯之牙)',
    tokenCost: 2000,
    goldPerToken: '2,510 / 2,500',
    estValue: '~788M',
    avoidNote: '千万别换怒涛甲片(1,740)或海盗精华(1,722)，直接亏 30%+',
  },
  {
    dungeon: '阴森商店 (Sinister)',
    tokens: '187K',
    bestItem: '魔术师织物 / 杂技师彩带',
    tokenCost: 2000,
    goldPerToken: '2,980 / 2,960',
    estValue: '~554M',
    avoidNote: '千万别换阴森精华(618)，血亏 80%！披风底材包里已有 16 件 +0',
  },
  {
    dungeon: '秘法商店 (Enchanted)',
    tokens: '21.7K',
    bestItem: '裂空宝石 (3,000) / 主教卷轴 (2,000)',
    tokenCost: 3000,
    goldPerToken: '2,720 / 2,710',
    estValue: '~57.1M',
    avoidNote: '避开骑士之锭(2,032)与秘法精华(1,350)',
  },
  {
    dungeon: '任务商店 (Task)',
    tokens: '91 币',
    bestItem: '大陨石舱 (30币) 或攒到100开 +1屏蔽槽',
    tokenCost: 30,
    goldPerToken: '42.2K / 币',
    estValue: '~3.8M',
    avoidNote: '大陨石舱(42.2K/币) 远超大工匠匣(24.2K)与大宝箱(12.6K)',
  },
];

export const STALE_MARKET_ORDERS: StaleOrder[] = [
  { item: '灵魂碎片', qty: '0 / 1', listedPrice: '420.8K', currentAsk: '387.2K', netValue: '404K', age: '2天', status: '被压价 -8.0%' },
  { item: '地狱余烬', qty: '0 / 2', listedPrice: '388.8K', currentAsk: '385.6K', netValue: '746K', age: '2天', status: '被压价 -0.8%' },
  { item: '恶魔核心', qty: '0 / 1', listedPrice: '598.0K', currentAsk: '582.0K', netValue: '574K', age: '4天', status: '被压价 -2.7%' },
  { item: '亡者之魂', qty: '0 / 7', listedPrice: '657.5K', currentAsk: '645.0K', netValue: '4.42M', age: '4天', status: '被压价 -1.9%' },
  { item: '基础远程护符', qty: '0 / 3', listedPrice: '837.0K', currentAsk: '837.0K', netValue: '2.41M', age: '5天', status: '5天滞销(0成交)' },
];

export const COWBELL_PLAN = [
  { item: '✅ +2 配装槽位 (9→11)', cost: '已完成', priority: 'P1', reason: '已开到 11 格（4 战斗 + 7 生活）；当前剩余 161 牛铃' },
  { item: '💡 枪预设暂借「魔法」槽位（0 牛铃）', cost: '0 牛铃', priority: 'P1', reason: '魔法 94 级短期迷宫用不上，先借用放「枪」打暗影弓手；以后有钱可市场买牛铃袋开第 12 格' },
  { item: '⏭️ 迷宫路径长度（已跳过）', cost: '省下 400 牛铃', priority: 'P3', reason: '已升级纯全自动迷宫（自动化 10/15），无需手动拉长路径' },
];

export const GUILD_DATA = {
  name: 'CowBeyo',
  type: '标准公会（神龛榜 #13）',
  level: 130,
  members: '110 / 113',
  activeEstimate: '全员活跃 · 6 项周试炼全打满 (~11,700+ 点/周)',
  deadAccounts: '无压力活跃繁中公会',
  role: '正式成员',
  guildPointsAvailable: 251775,
  guildTokens: 51031,
  guildCreditsAllZero: false,
  shrineTotalSpent: 5600,
  buildingsSummary: '建筑总级 89（公会大厅 8 / 建造者殿堂 10 / 金库 8 / 营地 4&3 / 全套技能与战斗房 Lv.2–5）',
  rareShrineLocked: false,
  trialsSignedUp: ['下周五早 8 点重置后即可参与全 6 项试炼'],
  shrines: [
    { id: 'power_c', name: '力量神龛（战斗）', type: 'combat', current: 2, guildCap: 7, effectPerLv: '伤害 +0.3%/级', tokenCostLv1: 400, creditCostLv1: '2K棕 + 2K白 + 200红' },
    { id: 'rhythm_c', name: '节奏神龛（战斗）', type: 'combat', current: 2, guildCap: 6, effectPerLv: '攻速/施法 +0.4%/级', tokenCostLv1: 400, creditCostLv1: '2K棕 + 2K蓝 + 200红' },
    { id: 'spirit_c', name: '精神神龛（战斗）', type: 'combat', current: 1, guildCap: 6, effectPerLv: '最大HP/MP +1%/级', tokenCostLv1: 400, creditCostLv1: '2K白 + 2K蓝 + 200红' },
    { id: 'scholar_c', name: '学者神龛（战斗）', type: 'combat', current: 1, guildCap: 6, effectPerLv: '战斗经验 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K蓝 + 200红 + 80银' },
    { id: 'rare_c', name: '稀有神龛（战斗）', type: 'combat', current: 1, guildCap: 5, effectPerLv: '战斗稀有发现 +1.5%/级', tokenCostLv1: 400, creditCostLv1: '2K棕 + 2K白 + 80银' },
    { id: 'power_l', name: '力量神龛（生活）', type: 'life', current: 1, guildCap: 7, effectPerLv: '生活效率 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K绿 + 2K白 + 200紫' },
    { id: 'rhythm_l', name: '节奏神龛（生活）', type: 'life', current: 1, guildCap: 6, effectPerLv: '行动速度 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K绿 + 2K蓝 + 200紫' },
    { id: 'spirit_l', name: '精神神龛（生活）', type: 'life', current: 1, guildCap: 6, effectPerLv: '精华发现 +3%/级', tokenCostLv1: 400, creditCostLv1: '2K白 + 2K蓝 + 200紫' },
    { id: 'scholar_l', name: '学者神龛（生活）', type: 'life', current: 1, guildCap: 6, effectPerLv: '生活经验 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K蓝 + 200紫 + 80银' },
    { id: 'rare_l', name: '稀有神龛（生活）', type: 'life', current: 1, guildCap: 5, effectPerLv: '生活稀有发现 +1.5%/级', tokenCostLv1: 400, creditCostLv1: '2K绿 + 2K白 + 80银' },
  ] as ShrineBuff[],
};

export const INVENTORY_CATEGORIES = [
  { name: '装备（含换装+白板）', value: '4.08B', stacks: 171, note: '3.25B 为日常切换装，约 500M+ 为闲置/淘汰/白板装备' },
  { name: '资源与材料', value: '2.29B', stacks: 110, note: '精华超 1B、暗影皮/革 262M、任务水晶 231M、大量奶酪与原材料' },
  { name: '货币与代币', value: '1.97B', stacks: 9, note: '现金仅 20M！1.39B 死睡在三大地下城代币，246M 在牛铃' },
  { name: '食物', value: '275.8M', stacks: 28, note: '太空莓蛋糕 156M + 甜甜圈 36M + 20余种低级食物 26M' },
  { name: '饮料', value: '195.4M', stacks: 38, note: '基础近战咖啡 1.5 万瓶 (31M) 过量，催化/福气/强化茶充足' },
  { name: '迷宫物资', value: '88.2M', stacks: 6, note: '2,488 火把溢出 + 122 个未开迷宫箱子 (22.4M)' },
  { name: '地下城钥匙', value: '87.3M', stacks: 5, note: '65 个钥匙碎片 + 4 把海盗宝箱钥匙' },
  { name: '卷轴 (Seals)', value: '不可交易 (~171M等效)', stacks: 12, note: '1,708 张全种类卷轴一张没用！' },
];

export const INVENTORY_ACTIONS: InventoryActionItem[] = [
  { name: '基础「近战咖啡」& 20种低级食物（待清）', qty: '15,069瓶 + 低级食', estValue: '~57M', action: 'sell', reason: '主力战斗已喝超级/究极近战咖啡与太空莓蛋糕，低阶消耗品随时可卖回血。' },
  { name: '杂项 +0 白板掉落/制作装备（待清）', qty: '200+件', estValue: '~220M+', action: 'sell', reason: '31x暗影皮衣、10x神圣重盾、各类法杖/工具/皮裤/长袍等，高于点金价挂卖，贴近点金价留着炼金点金。' },
  { name: '溢出的中低级牛奶/奶酪/原木/纤维/茶叶 & 过量精华', qty: '大批量', estValue: '~1.1B+', action: 'sell', reason: '采摘精华 446K(192M)、海盗精华 202K(347M)、暗影皮/革(262M)等，留足自用后可按需挂卖或捐公会换信用点。' },
  { name: '✅ 地下城代币(~1.39B) & 淘汰 +7 工具/+9 强化器', qty: '已全部挂牌', estValue: '~1.55B 回款中', action: 'sell', reason: '已在市场挂出（出售可获金 ~1.55B），陆续收款后即可把天文台从 Lv.4 补升到 Lv.6 并拉满神龛。' },

  { name: '剩余 ~53K 公会代币（配合捐材料继续拉神龛）', qty: '~53,400', estValue: '永久神龛', action: 'use', reason: '8 个已解锁神龛均已 Lv.1！回款后优先拉满力量神龛(8)与节奏神龛(8)，换公会永久保留。' },
  { name: '65 个地下城钥匙碎片 & 剩余卷轴', qty: '65碎片 + 卷轴', estValue: '~100M+', action: 'use', reason: '迷宫开 8 个有效卷轴；钥匙碎片合成后组队打 D3 秘法 / D4 海盗 T1 精炼本变现。' },

  { name: '16 件 +0 阴森披风', qty: '16件', estValue: '136.1M', action: 'keep', reason: '不可交易且吃 5× 强化收益！等天文台 Lv.6 后拿它们直接当保护底材自敲 +8/+10。' },
  { name: '催化茶(4,840) / 福气茶(5,629) / 超级炼金&强化茶', qty: '11,700+瓶', estValue: '~40M', action: 'keep', reason: '炼金与自敲强化的核心 Buff 茶（催化茶已装入「煉金」预设）。' },
  { name: '保护碎片(143) / 点金&转化催化剂(306) / 暴击&吟唱咖啡', qty: '高阶耗材', estValue: '~35M', action: 'keep', reason: '强化保护、炼金启动和高难/迷宫攻坚的硬通货，全部保留。' },
  { name: '任务水晶 (110个)', qty: '110个', estValue: '231.4M', action: 'keep', reason: '视近期任务徽章/高阶制作需求决定保留或高位分批套现一半。' },
];

export const SKILLS: SkillItem[] = [
  { id: 'melee', name: '近战', enName: 'Melee', level: 144, progress: 63.97, group: 'combat' },
  { id: 'attack', name: '攻击', enName: 'Attack', level: 126, progress: 78.14, group: 'combat' },
  { id: 'defense', name: '防御', enName: 'Defense', level: 126, progress: 33.33, group: 'combat' },
  { id: 'stamina', name: '耐力', enName: 'Stamina', level: 125, progress: 33.79, group: 'combat' },
  { id: 'intelligence', name: '智力', enName: 'Intelligence', level: 125, progress: 60.39, group: 'combat' },
  { id: 'ranged', name: '远程', enName: 'Ranged', level: 95, progress: 5.0, group: 'combat' },
  { id: 'magic', name: '魔法', enName: 'Magic', level: 94, progress: 47.49, group: 'combat' },

  { id: 'cooking', name: '烹饪', enName: 'Cooking', level: 117, progress: 30.3, group: 'life' },
  { id: 'foraging', name: '采摘', enName: 'Foraging', level: 115, progress: 95.22, group: 'life' },
  { id: 'milking', name: '挤奶', enName: 'Milking', level: 113, progress: 6.75, group: 'life' },
  { id: 'brewing', name: '冲泡', enName: 'Brewing', level: 111, progress: 92.84, group: 'life' },
  { id: 'cheesesmithing', name: '奶酪锻造', enName: 'Cheesesmithing', level: 110, progress: 0.42, group: 'life' },
  { id: 'crafting', name: '制作', enName: 'Crafting', level: 108, progress: 62.34, group: 'life' },
  { id: 'woodcutting', name: '伐木', enName: 'Woodcutting', level: 105, progress: 50.74, group: 'life' },
  { id: 'tailoring', name: '缝纫', enName: 'Tailoring', level: 102, progress: 51.38, group: 'life' },
  { id: 'alchemy', name: '炼金', enName: 'Alchemy', level: 97, progress: 42.8, bonus: 6, group: 'life' },
  { id: 'enhancing', name: '强化', enName: 'Enhancing', level: 95, progress: 93.72, bonus: 6, group: 'life' },
];

export const LOADOUTS: Loadout[] = [
  {
    id: 'hammer',
    name: '锤子（主力输出 & 锤子-吸血）',
    role: '近战主力 / 迷宫近战房 / 地下城',
    summary: '✅ 基础配置 Bug 已全部修完（2 血 1 蓝、粉碎冲击 5 号位、独立「锤子-吸血」预设、暴击咖啡、专家护符）。后续只剩核心部位升级！',
    status: 'ok',
    gear: [
      { slot: '主手', item: '混沌连枷', refined: true, enhancement: 12, status: 'ok', note: '终局顺序：先做全身精炼 ★+12 防具，再做 ★+14 武器！' },
      { slot: '副手', item: '骑士盾', refined: true, enhancement: 10, status: 'ok', note: '打迷宫宝箱怪可切「尖刺防护」(勿单做盾装)' },
      { slot: '身体', item: '怒涛胸甲', refined: true, enhancement: 10, status: 'ok', note: '单刷高压地狱 2 若仍扛不住，可额外买 1 件锚定胸甲混搭' },
      { slot: '背部', item: '阴森披风', enhancement: 7, status: 'ok', note: '✅ 0 保护消耗三连直通 +5 → +6 → +7！当前已穿上 +7（+6 上锁备用 + 6 件 +0 零损耗）' },
      { slot: '袋子', item: '暴饮之囊', enhancement: 5, status: 'warn', note: '全局放大咖啡/茶，后续拉到 +8/+9' },
      { slot: '饰品', item: '贤者三件套', enhancement: 7, status: 'ok', note: '挂机优秀；后期可强化至 +10（5× 部位）' },
      { slot: '护符', item: '专家近战护符（已装 ✅）', status: 'ok', note: '水桶轮流换护符：优先攻击护符追攻击(126→135+)' },
    ],
    abilities: [
      { name: '1. 猛烈光环（物理光环）', level: 38, trigger: '物理光环未生效', status: 'warn', note: '光环偏低，后续拉到 50+' },
      { name: '2–4. 狂暴 / 狂速 / 精确', level: 62, trigger: '未生效时释放', status: 'ok' },
      { name: '5. 粉碎冲击（输出预设） / 吸血（单刷预设）', level: 60, trigger: '存活>=1 & 目标HP>=200 & 我的MP>=300', status: 'ok', note: '✅ 已拆分为两套独立预设' },
    ],
    food: [
      { name: '组队锤子：2 血 1 蓝 / 单刷锤子-吸血：1 血 2 蓝（蛋糕+酸奶+杨桃软糖）', stock: 49837, trigger: '缺失HP>=350 / 缺失MP>=300 & >=280', status: 'ok', note: '✅ 吸血单刷改 1 血 2 蓝后彻底消除 30.9% 空蓝，全图日利+2M' },
    ],
    drinks: [
      { name: '超级/究极近战咖啡 + 迅捷咖啡 + 暴击/幸运咖啡', status: 'ok', note: '✅ 迷宫/地下城用暴击咖啡，挂机用幸运咖啡' },
    ],
  },
  {
    id: 'ranged',
    name: '远程（T95 全套已毕业 ✅ · 迷宫 3 怪全翻绿！）',
    role: '海妖 (+33) / 树精 (+31) / 火蜥蜴 (+19)',
    summary: '✅ T95 远程全套毕业 + 射箭场 Lv.5 + 火焰箭 Lv.48 / 稳定射击 Lv.46！迷宫 3 怪全部暴涨翻绿（+52 ~ +68 级），接下来挂机把远程从 95 冲到 105+ 还能再涨一截！',
    status: 'ok',
    gear: [
      { slot: '主手', item: '咒怨之弓', enhancement: 8, status: 'ok', note: '✅ 已毕业（双手弓无副手）' },
      { slot: '防具', item: '克拉肯衣/裤 +7 + 杂技师兜帽 +7 + 神射护腕 +7', status: 'ok', note: '✅ 全套 T95 远程皮甲已买齐！' },
      { slot: '脚部 / 背部', item: '半人马靴 +12 ✅ / 阴森披风 +7 ✅', status: 'ok', note: '已毕业；后期攒奇幻代币可换奇美拉箭袋' },
      { slot: '护符', item: '高级远程护符（已装 ✅）', status: 'ok' },
    ],
    abilities: [
      { name: '凶猛光环 Lv.38 + 狂暴 Lv.57 + 精准 Lv.57 + 火焰箭 Lv.48 + 稳定射击 Lv.46', level: 48, status: 'ok', note: '✅ 迷宫单挑已换稳定射击；挂多怪图冲级时可把 5 号位换回箭雨' },
    ],
    food: [
      { name: '太空莓蛋糕 + 甜甜圈 + 火龙果酸奶', status: 'ok' },
    ],
    drinks: [
      { name: '超级远程咖啡 (2,196) + 迅捷咖啡 + 暴击咖啡', status: 'ok', note: '✅ 已补满超级远程咖啡' },
    ],
  },
  {
    id: 'magic',
    name: '魔法（迷宫补短板至 8-9 层）',
    role: '巨螳螂 / 巨蝎 / 独眼巨人',
    summary: '✅ 咖啡、护符与火系技能已修好。远程成型后再补魔法 94→105，配自然叉 + 火叉 + 警戒遗物（勿穿锚定），止步 F8–F9 最划算。',
    status: 'warn',
    gear: [
      { slot: '主手', item: '鹿角兔之杖', enhancement: 0, status: 'warn', note: '后续目标：+10 自然法杖(螳螂/蝎子) + +10 火法杖(独眼巨人)' },
      { slot: '防具/副手', item: '待换月光/皇家 + 警戒遗物', status: 'warn', note: '三怪全物理伤害，警戒遗物优于主教典籍；低投入法系别穿锚定' },
      { slot: '护符', item: '魔法护符（已装 ✅）', status: 'ok' },
    ],
    abilities: [
      { name: '火球术 / 烈焰爆破 / 火焰风暴 + 神秘光环', level: 50, status: 'ok', note: '✅ 已装火系高阶技能；后续把迷宫独眼巨人从锤子改绑魔法预设' },
    ],
    food: [
      { name: '太空莓蛋糕 + 甜甜圈 + 火龙果酸奶', status: 'ok' },
    ],
    drinks: [
      { name: '魔法咖啡 + 吟唱咖啡 + 暴击咖啡', status: 'ok', note: '✅ 已修正' },
    ],
  },
];

export const LABYRINTH_SUMMARY = {
  tokens: 98,
  score: 59972,
  entries: '0 / 5',
  longestPath: 5,
  fullAutoFloor: 11,
  torches: { stock: 2488, cap: 180 },
  shrouds: { stock: 97, cap: 12 },
  beacons: { stock: 108, cap: 10 },
  essence: '35K+ (已卖 200K 回血 118M ✅)',
};

export const LABYRINTH_UPGRADES: LabyrinthUpgrade[] = [
  { id: 'cooldown', name: '-4小时迷宫冷却', current: 6, max: 6 },
  { id: 'shroud_cap', name: '+1 斗篷容量', current: 8, max: 8 },
  { id: 'torch_cap', name: '+20 火把容量', current: 4, max: 15, nextCost: 500, recommended: true, note: '下一优先！接下来所有代币全升火把 4/15 → 8/15 (260 上限)' },
  { id: 'beacon_cap', name: '+1 探照灯容量', current: 5, max: 10, nextCost: 360, recommended: false, note: '已升 5/10，后续先拉火把容量与战斗三件套' },
  { id: 'auto_floors', name: '+1层完全自动化', current: 11, max: 15, nextCost: 360, note: '✅ 已升至 11/15！第 11 层全自动冲 12 层' },
  { id: 'skill_speed', name: '+1% 专业速度', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_eff', name: '+1% 专业效率', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_succ', name: '+0.5% 专业成功率', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_double', name: '+1% 专业双倍进度', current: 10, max: 12, nextCost: 440 },
  { id: 'combat_dmg', name: '+1% 战斗伤害', current: 10, max: 12, nextCost: 440, recommended: true },
  { id: 'attack_speed', name: '+1% 攻击速度', current: 10, max: 12, nextCost: 440, recommended: true },
  { id: 'cast_speed', name: '+1% 施法速度', current: 9, max: 12, nextCost: 400 },
  { id: 'crit_rate', name: '+1% 暴击率', current: 10, max: 12, nextCost: 440, recommended: true },
  { id: 'exp', name: '+1% 经验', current: 5, max: 12, nextCost: 480 },
];

export const LABYRINTH_ROOMS: LabyrinthRoom[] = [
  { name: '霜冻狙击手', enName: 'Frost Sniper', type: 'combat', loadout: '锤子', skipThreshold: 74, weakness: '钝击(锤) / 刺击(枪)', note: '✅ 近战优势房（+65 → +74）' },
  { name: '火焰猎手', enName: 'Pyre Hunter', type: 'combat', loadout: '锤子', skipThreshold: 51, weakness: '挥砍(剑) / 钝击(锤)', note: '✅ +7 阴森披风后 +42 → +51' },
  { name: '宝箱怪', enName: 'Mimic', type: 'combat', loadout: '锤子', skipThreshold: 43, weakness: '反伤 / 钝击(锤)', note: '✅ +7 阴森披风后 +29 → +43' },
  { name: '暗影弓手', enName: 'Shadow Archer', type: 'combat', loadout: '枪 (+10 石英枪 ✅)', skipThreshold: 75, weakness: '刺击(枪) / 挥砍(剑)', note: '✅ +10 石英枪 + 破甲之刺，从 -33 暴涨至 +75！' },
  { name: '海妖', enName: 'Siren', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 33, weakness: '远程', note: '✅ 全套 T95 远程毕业，从 -30 暴涨至 +33（+63 级！）' },
  { name: '树精', enName: 'Dryad', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 31, weakness: '远程', note: '✅ 全套 T95 远程毕业，从 -38 暴涨至 +31（+69 级！）' },
  { name: '火蜥蜴', enName: 'Salamander', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 19, weakness: '远程', note: '✅ 全套 T95 远程毕业，从 -33 暴涨至 +19（+52 级！）' },
  { name: '独眼巨人', enName: 'Cyclops', type: 'combat', loadout: '锤子→后期换火法', skipThreshold: -69, weakness: '火法 / 水法', note: '法系弱点(火叉+皇家火)，后续魔法水桶补齐' },
  { name: '巨螳螂', enName: 'Giant Mantis', type: 'combat', loadout: '锤子→后期换自然法', skipThreshold: -17, weakness: '自然法 / 火法', note: '高物理伤害，后期配自然法(绿叉)+月光/皇家+警戒遗物' },
  { name: '巨蝎', enName: 'Giant Scorpion', type: 'combat', loadout: '锤子→后期换自然/水法', skipThreshold: -64, weakness: '水法 / 自然法', note: '高物理伤害，后期魔法水桶一并补齐' },

  { name: '采摘', enName: 'Foraging', type: 'skilling', loadout: '采集', skipThreshold: 76 },
  { name: '挤奶', enName: 'Milking', type: 'skilling', loadout: '挤奶', skipThreshold: 76 },
  { name: '伐木', enName: 'Woodcutting', type: 'skilling', loadout: '采集', skipThreshold: 73 },
  { name: '奶酪锻造', enName: 'Cheesesmithing', type: 'skilling', loadout: '奶酪锻造', skipThreshold: 72 },
  { name: '烹饪', enName: 'Cooking', type: 'skilling', loadout: '厨师', skipThreshold: 72 },
  { name: '冲泡', enName: 'Brewing', type: 'skilling', loadout: '厨师', skipThreshold: 68 },
  { name: '制作', enName: 'Crafting', type: 'skilling', loadout: '制作', skipThreshold: 68 },
  { name: '缝纫', enName: 'Tailoring', type: 'skilling', loadout: '制作', skipThreshold: 68 },
  { name: '炼金', enName: 'Alchemy', type: 'skilling', loadout: '煉金', skipThreshold: 67 },
  { name: '强化', enName: 'Enhancing', type: 'skilling', loadout: '强化', skipThreshold: 54 },
];

export const INITIAL_HOUSES: HouseRoom[] = [
  { id: 'gym', name: '健身房', skill: '近战', group: 'combat', current: 6, target: 7 },
  { id: 'dining', name: '餐厅', skill: '耐力', group: 'combat', current: 5, target: 7 },
  { id: 'library', name: '图书馆', skill: '智力', group: 'combat', current: 5, target: 7 },
  { id: 'dojo', name: '道场', skill: '攻击', group: 'combat', current: 5, target: 7 },
  { id: 'armory', name: '军械库', skill: '防御', group: 'combat', current: 4, target: 6 },
  { id: 'archery', name: '射箭场', skill: '远程', group: 'combat', current: 5, target: 6 },
  { id: 'mystical', name: '神秘研究室', skill: '魔法', group: 'combat', current: 2, target: 5 },

  { id: 'observatory', name: '天文台（强化成功率!）', skill: '强化', group: 'life', current: 6, target: 6 },
  { id: 'lab', name: '实验室', skill: '炼金', group: 'life', current: 5, target: 6 },
  { id: 'kitchen', name: '厨房', skill: '烹饪', group: 'life', current: 4, target: 5 },
  { id: 'brewery', name: '冲泡坊', skill: '冲泡', group: 'life', current: 4, target: 5 },
  { id: 'barn', name: '奶牛棚', skill: '挤奶', group: 'life', current: 3, target: 5 },
  { id: 'garden', name: '花园', skill: '采摘', group: 'life', current: 3, target: 5 },
  { id: 'logshed', name: '木棚', skill: '伐木', group: 'life', current: 3, target: 5 },
  { id: 'forge', name: '锻造台', skill: '奶酪锻造', group: 'life', current: 3, target: 5 },
  { id: 'workshop', name: '工作间', skill: '制作', group: 'life', current: 3, target: 5 },
  { id: 'sewing', name: '缝纫室', skill: '缝纫', group: 'life', current: 3, target: 5 },
];

export const INITIAL_GEAR_TARGETS: GearUpgradeTarget[] = [
  { id: 'cape', name: '阴森披风', slot: '背部', currentEnh: 7, targetEnh: 8, multiplierNote: '✅ 0 保护三连直通 +7！+6 与 6 件 +0 留待后期强化 105+ 再冲 +8', priority: 'P3' },
  { id: 'pouch', name: '暴饮之囊', slot: '袋子', currentEnh: 5, targetEnh: 10, multiplierNote: '跳过 +8(流动性差)，后续卖旧 +5(~380M) 一步到位买 +10(1,080M) 最保值！', priority: 'P2' },
  { id: 'charm', name: '主力战斗/强化护符', slot: '护符', currentEnh: 0, targetEnh: 6, multiplierNote: '战斗槽全空 + 强化仅基础护符+0！', priority: 'P0' },
  { id: 'enhancer', name: '神圣强化器 (→苍穹)', slot: '工具', currentEnh: 10, targetEnh: 12, multiplierNote: '+12 神圣以 70% 保留合 +8/+9 苍穹强化器最省钱', priority: 'P2' },
  { id: 'armor12', name: '精炼防具全套 ★', slot: '防具', currentEnh: 10, targetEnh: 12, multiplierNote: '灵犀实测：先 ★+12 全套防具，再冲 ★+14 武器', priority: 'P2' },
  { id: 'jewelry', name: '贤者/战斗饰品三件', slot: '饰品', currentEnh: 7, targetEnh: 10, multiplierNote: '5× 强化收益位（下贤兼顾法系迷宫生存）', priority: 'P3' },
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  // P0: Zero-cost / Immediate Bug Fixes
  {
    id: 'fix-hammer-triggers',
    title: '立刻修复「锤子」技能顺序 & 吃蓝食物倒置 Bug',
    detail: '将「粉碎冲击」从 2 号位挪到 5 号位（排在「狂暴」「狂速」「精确」之后），并把「敌人HP>=1」改为合理血量%与蓝量下限；把火龙果酸奶(300)与杨桃软糖(280)触发阈值调顺；补究极近战咖啡(仅剩100瓶)。',
    priority: 'P0',
    category: 'skills',
    impact: '立刻消除断 Buff 与残血空放技能的 DPS 损失',
    done: true,
  },
  {
    id: 'fix-alchemy-tea-and-orders',
    title: '给「煉金」预设装上 4,840 瓶催化茶 & 清理 5 笔压价死单',
    detail: '包里有 4,840 瓶催化茶却没放进煉金预设（目前喝的经验茶）；同时撤掉市场里 0% 成交、被压价 2–5 天的 5 笔卖单(8.55M)。',
    priority: 'P0',
    category: 'alchemy',
    impact: '炼金效率立升 + 腾出市场挂单格',
    done: true,
  },
  {
    id: 'guild-shrines-unlock',
    title: '点亮个人「公会神龛」(当前 10 项全为 Lv.0！)',
    detail: '手握 56,631 公会代币但信用点为 0。拿闲置材料换公会信用点，立刻点满力量/节奏/精神/学者神龛（永久绑定角色，换公会不丢）。',
    priority: 'P0',
    category: 'guild',
    impact: '白嫖永久伤害/攻速/效率/HP/经验加成',
    done: true,
  },
  {
    id: 'equip-charms',
    title: '给三个战斗预设装上护符（别空着白丢经验倍率）',
    detail: '护符只影响「% 经验加成」与 70% 经验定向。空着既亏总经验倍率，又把经验均分给低优先级的耐力/智力；水桶应轮流戴对应护符——当前优先戴「攻击护符」追攻击(126)。',
    priority: 'P0',
    category: 'gear',
    impact: '白拿护符 % 经验加成 + 精准拉高攻击(126)',
    done: true,
  },
  {
    id: 'use-seals',
    title: '开始消耗 1,708 张闲置卷轴 (Seals)',
    detail: '不可交易，放包里零收益！打迷宫只开 8 个有效卷轴（效率/行动速度/采集/经验 + 伤害/攻速/施法/暴击），战斗掉落/稀有发现/加工/美食留到迷宫外。',
    priority: 'P0',
    category: 'inventory',
    impact: '立刻激活价值 ~171M 的免费增益',
    done: true,
  },
  {
    id: 'fix-labyrinth-rush-and-crates',
    title: '迷宫改「直奔出口 9→5」「尝试次数 1→3」并换专家茶叶/咖啡箱',
    detail: '当前直奔出口设到 9 层导致 5–9 层高掉率紫宝箱全跳过，且还在用「基础茶叶箱/基础咖啡箱」。改完重算 70% 胜率阈值，跑 1 局后再用 559 代币点「+20 火把容量」(1/15)。',
    priority: 'P0',
    category: 'labyrinth',
    impact: '榨干每天 1 张入场券的紫多拉之盒与代币收益',
    done: true,
  },

  // P1: High ROI Cashout & Core Power Spikes
  {
    id: 'redeem-dungeon-tokens',
    title: '按最高金币比兑换 1.39B 地下城代币（勿换精华！）',
    detail: '海盗 315K → 神射胸针/克拉肯皮革(2,510金/币≈788M)；阴森 187K → 魔术师织物/杂技师彩带(2,980金/币≈554M)；秘法 21.7K → 裂空宝石/主教卷轴(2,720金/币≈57M)。',
    priority: 'P1',
    category: 'inventory',
    impact: '一口气盘活 ~1.39B 流动资金（当前现金仅20M）',
    done: true,
  },
  {
    id: 'liquidate-dead-inventory',
    title: '清仓重复 +7 工具、200+ 白板装、1.5万基础近战咖啡与溢出材料',
    detail: '挂限价单（用足 30 格市场位）卖掉淘汰的 +7 工具/+9 强化器(193M)、白板装(220M+)、基础近战咖啡(31M)和溢出精华/低级材料。',
    priority: 'P1',
    category: 'inventory',
    impact: '再释放 800M–1.5B+ 流动资金',
    done: true,
  },
  {
    id: 'spend-cowbells-smartly',
    title: '花牛铃开「+2 配装槽 (9→11)」（纯全自动省下 400 牛铃）',
    detail: '✅ 已开到 11 格配装槽，成功建好「锤子-吸血」和「强化」两套独立预设；纯全自动迷宫无需买路径长度，省下 400 牛铃。',
    priority: 'P1',
    category: 'gear',
    impact: '彻底解决满槽痛点',
    done: true,
  },
  {
    id: 'upgrade-sinister-cape',
    title: '天文台 Lv.6 + 蓝护符 +3 + 0 保护三连蛙跳拿下「+7 阴森披风」✅',
    detail: '✅ 天文台已升满 Lv.6、买好蓝强化护符 +3，0 保护消耗一路直通 +5 → +6 → +7 阴森披风！三套主力近战已穿上 +7，包里还完好保留上锁 +6 与 6 件 +0 保护。',
    priority: 'P1',
    category: 'enhancing',
    impact: '三套近战共用，5× 背部倍率直接拉满战力',
    done: true,
  },
  {
    id: 'buy-spear-for-labyrinth',
    title: '迷宫最便宜白嫖提分：买 +10 石英枪打「暗影弓手」(-33→+73)',
    detail: '✅ 已 58M 买入 +10 石英枪，借用魔法槽配破甲之刺 Lv.40，暗影弓手阈值从 -33 暴涨至 +73！',
    priority: 'P1',
    category: 'labyrinth',
    impact: '花小钱立刻多通 1 个迷宫战斗房',
    done: true,
  },
  {
    id: 'evaluate-guild-switch',
    title: '换入全服神龛榜 #13 强会「CowBeyo」（89 建筑 + 稀有神龛 5 级）',
    detail: '✅ 已无缝加入 CowBeyo（Lv.130 / 110 人 / 建筑 89 / 6 项试炼全打满），并点亮全部 10 个个人神龛（力量/节奏战斗 Lv.2，其余全 Lv.1）！',
    priority: 'P1',
    category: 'guild',
    impact: '白嫖 89 级公会建筑 + 稀有神龛解锁 + 周周吃满试炼',
    done: true,
  },

  // P2: Mid-term Bucket & Playbook Progression
  {
    id: 'ranged-bucket-project',
    title: '✅ 水桶第一优先级：T95 远程全套已买齐（海妖 +33 / 树精 +31 / 火蜥蜴 +19）',
    detail: '✅ 已买齐咒怨之弓 +8 + 克拉肯衣/裤 +7 + 杂技师兜帽 +7 + 神射护腕 +7 + 半人马靴 +12 + 射箭场 Lv.5，迷宫可打战斗房从 4 → 7！后续挂机把远程 95 冲到 105+ 继续拔高！',
    priority: 'P2',
    category: 'labyrinth',
    impact: 'HG/灵犀公认 ROI 第一的水桶项目，已全线翻绿冲 F11–12',
    done: true,
  },
  {
    id: 'upgrade-guzzling-pouch-and-auras',
    title: '暴饮之囊跳过 +8 一步到位换 +10（1,080M）+ 拉高核心光环(38→50+)',
    detail: '暴饮之囊 +8 (612.5M) 流动性差，先保留现金把 6 间 Lv.3 生活房升满 Lv.5；等后续资金充裕后卖旧 +5 (~380M) 直接买 +10 (1,080M，买一 1,040M 最保值)！',
    priority: 'P2',
    category: 'gear',
    impact: '全场景乘法增益 + 避免二次置换扣税',
    done: false,
  },
  {
    id: 'start-alchemy-profit',
    title: '启动高收益炼金（mooket/MWIAlchemyCalc 挂单+多步链）',
    detail: '遵循 InabaMeguru 法则：用限价单吃 1-tick 价差、多步转化链省税、按凯利比例控仓，顺手把包里低价白板装点金清仓冲炼金 105+。',
    priority: 'P2',
    category: 'alchemy',
    impact: '稳定高时薪现金流',
    done: false,
  },
  {
    id: 'dungeon-d3-d4-t1',
    title: '清钥匙碎片 & 组队打 D3 秘法 / D4 海盗 / T1 精炼本（或暮光 T3）',
    detail: '地下城宝箱不吃幸运咖啡，务必换暴击咖啡 + 全开战斗卷轴；灵犀实测精炼近战组队刷暮光 T3 日净收益可达 100M+/天。',
    priority: 'P2',
    category: 'dungeon',
    impact: '高价值精炼宝箱 + 日收益跃升至 100M+',
    done: false,
  },
  {
    id: 'upgrade-houses',
    title: '先花 ~200M 把 6 间 Lv.3 生活房全升至 Lv.5（兜里仍留 400M+）',
    detail: '奶牛棚 / 花园 / 木棚 / 锻造台 / 工作间 / 缝纫室全点「加入购物清单」升 Lv.5，永久拉高迷宫 10 个生活房胜率 + 全行动经验与稀有发现！（天文台 Lv.6、射箭场 Lv.5 已完成 ✅）',
    priority: 'P1',
    category: 'house',
    impact: '迷宫冲 12 层 + 全行动经验/稀有发现永久加成',
    done: false,
  },

  // P3: Long-term Endgame
  {
    id: 'magic-bucket-f8-f9',
    title: '魔法 94→105 补齐迷宫 F8–F9（自然+火法 + 警戒遗物）',
    detail: '把独眼巨人从锤子改配火法；+10 自然叉(螳螂/蝎子) + +10 火叉(独眼巨人) + 月光/皇家 + 警戒遗物（三怪全物理伤害，低投入别穿锚定），止步 F8-F9 最划算。',
    priority: 'P3',
    category: 'labyrinth',
    impact: '彻底补齐最后 3 个迷宫短板房',
    done: false,
  },
  {
    id: 'refined-armor-12-and-celestial-enh',
    title: '终局冲刺：先精炼 ★+12 防具（后 ★+14 武器）& +12神圣合苍穹强化器',
    detail: '灵犀实测全身 ★+12 防具优于 ★+14 武器+10防具且切枪通用；强化器 +10→+12 后以 70% 保留合 +8/+9 苍穹最省钱；单次强化严格控制 ≤ 1/5 现金！',
    priority: 'P3',
    category: 'enhancing',
    impact: '迈入 F11+ 深层迷宫与顶级强化商阶段',
    done: false,
  },
];

export const GUIDE_LINKS = [
  { title: '我的角色页 (xavierma)', url: 'https://www.milkywayidle.com/game?characterId=334613', tag: '游戏账号' },
  { title: '迷宫版战斗全阶段规划（HG版 2026.9）', url: 'https://ycnke5rbqhbn.feishu.cn/wiki/YyzWwXFv2iygMXkJxzBcU8L6nKg', tag: '新版终局' },
  { title: 'adudu 的迷宫指南（公式/弱点/冲层）', url: 'https://tcnoh7u3kfuz.feishu.cn/wiki/HJSnwOB5hiHZNbk2CpRcpANJn0b', tag: '迷宫圣经' },
  { title: '乐队‘毕业’——近战水桶之路（灵犀）', url: 'https://my.feishu.cn/wiki/Qi9CwLwvfihyXZkvucac55AxnMb', tag: '锤子水桶' },
  { title: '银河奶牛炼金进阶攻略（InabaMeguru）', url: 'https://pcnkrnnxi0fv.feishu.cn/wiki/MAu3wfM6IiBS7dkuylHcFWcDnUb', tag: '炼金进阶' },
  { title: '银河奶牛强化入门攻略（SystemGP）', url: 'https://ncn25k4l7k72.feishu.cn/wiki/I8x3w1sywiJFlAkj17GclRAAnBg', tag: '强化数学' },
  { title: '银河奶牛放置牛牛手册（总目录）', url: 'https://test-ctmd6jnzo6t9.feishu.cn/docx/KG9ddER6Eo2uPoxJFkicsvbEnCe', tag: '总目录' },
  { title: '常见问题解答手册（机制百科）', url: 'https://tcnfbnt9w9qn.feishu.cn/wiki/CaMdww091ioVvBkvtnJcNNRVn7e', tag: '机制FAQ' },
];
