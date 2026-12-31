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
  snapshotDate: '2026-12-31',
  totalLevel: 1934,
  combatLevel: 136.7,
  totalAssets: '17.64B',
  liquidAssets: '13.41B',
  equippedValue: '6.04B',
  tradeableInventory: '7.74B',
  illiquidAssets: '3.81B',
  untradeableTokensValue: '406M',
  dailyProfit7d: '81.4M/天（巨龙星球 3 人队期望净利，实得节奏 72.4M/天）',
  combatGearScore: 10991,
  skillingGearScore: 6233,
  gold: '~189M（出售挂单 114M，20/30 格，0 被压价）',
  cowbells: 156,
  currentAction: '主力锤子（巨龙星球 3 人队）刷钱追攻击 127 → 135+ · 队列 #1 蜗牛(57) → #2 桃子酸奶(531) → #3 地狱深渊 T1',
  tokens: [
    { name: '海盗代币', value: '1,072', estValue: '已兑换回款' },
    { name: '阴森代币', value: '1,078', estValue: '已兑换回款' },
    { name: '牛铃', value: '156', estValue: '已开 11 配装槽' },
    { name: '秘法代币', value: '1,688', estValue: '已兑换回款' },
    { name: '奇幻代币', value: '578', estValue: '积攒中' },
    { name: '任务代币', value: '91', estValue: '小紫牛 46/50' },
    { name: '迷宫代币', value: '79', estValue: '战伤/暴击/攻速均 11/12 ✅，下目标攻速 12（480 币）' },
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
  { item: '神圣强化器 +9', qty: '0 / 1', listedPrice: '61.25M', currentAsk: '61.25M', netValue: '58.8M', age: '24h+', status: '仍是最低价，继续等成交' },
  { item: '专家近战护符', qty: '0 / 1', listedPrice: '37.6M', currentAsk: '37.76M', netValue: '36.09M', age: '新挂', status: '12-31 10:09 改价重挂' },
  { item: '基础防御护符', qty: '0 / 6', listedPrice: '837K', currentAsk: '837K', netValue: '4.82M', age: '2d', status: '2d 未成交，最低价横盘' },
  { item: '基础近战护符', qty: '0 / 3', listedPrice: '837K', currentAsk: '837K', netValue: '2.41M', age: '2d', status: '2d 未成交，最低价横盘' },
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
  { name: '剩余 23 项尾货清仓（见「清仓卖货」页）', qty: '23 项', estValue: '持续回血', action: 'sell', reason: '旧 96 项已基本清完/挂出，市场空出格子（当前 20/30）顺着清掉尾货即可。' },
  { name: '迷宫产出的精炼碎片 / 符文 / 宝箱', qty: '随掉随卖', estValue: '每趟 ~30M+', action: 'sell', reason: '短期不自己搓迷宫装，趁新版本溢价高直接挂卖换现钞。' },

  { name: '剩余 ~51K 公会代币（后期配合捐材料拉 Lv.3+ 神龛）', qty: '~51,000', estValue: '永久神龛', action: 'use', reason: '10 个神龛均已点亮，力量/节奏战斗 Lv.2；中后期资产充裕后再按插件最优推荐补 Lv.3+。' },
  { name: '地下城钥匙碎片 & 保留的战斗卷轴', qty: '钥匙 + 卷轴', estValue: '后期主力锤子', action: 'use', reason: '战斗/经验卷轴（经验仅剩 38 张）留给后期主力锤子打高难或地下城时再吃。' },

  { name: '6 件 +0 阴森披风 + 上锁 +6 副件', qty: '6件+0 / 1件+6', estValue: '强化底材', action: 'keep', reason: '不可交易且吃 5× 强化收益，等后期强化 105+ 且白板 ≥ 15 件再冲 +8/+10。' },
  { name: '催化茶(4,840) / 福气茶 / 超级炼金&强化茶 / 保护碎片 / 催化剂', qty: '核心耗材', estValue: '长期自用', action: 'keep', reason: '炼金、强化保护和主力战斗的硬通货，全部保留。' },
];

export const SKILLS: SkillItem[] = [
  { id: 'melee', name: '近战', enName: 'Melee', level: 144, progress: 70.7, group: 'combat' },
  { id: 'attack', name: '攻击', enName: 'Attack', level: 127, progress: 31.27, group: 'combat' },
  { id: 'defense', name: '防御', enName: 'Defense', level: 126, progress: 33.6, group: 'combat' },
  { id: 'stamina', name: '耐力', enName: 'Stamina', level: 125, progress: 34.09, group: 'combat' },
  { id: 'intelligence', name: '智力', enName: 'Intelligence', level: 125, progress: 60.68, group: 'combat' },
  { id: 'ranged', name: '远程', enName: 'Ranged', level: 105, progress: 13.83, group: 'combat' },
  { id: 'magic', name: '魔法', enName: 'Magic', level: 105, progress: 7.14, group: 'combat' },

  { id: 'cooking', name: '烹饪', enName: 'Cooking', level: 117, progress: 45.16, group: 'life' },
  { id: 'foraging', name: '采摘', enName: 'Foraging', level: 116, progress: 36.02, group: 'life' },
  { id: 'milking', name: '挤奶', enName: 'Milking', level: 113, progress: 24.06, group: 'life' },
  { id: 'brewing', name: '冲泡', enName: 'Brewing', level: 112, progress: 15.57, group: 'life' },
  { id: 'cheesesmithing', name: '奶酪锻造', enName: 'Cheesesmithing', level: 110, progress: 28.52, group: 'life' },
  { id: 'crafting', name: '制作', enName: 'Crafting', level: 108, progress: 88.21, group: 'life' },
  { id: 'woodcutting', name: '伐木', enName: 'Woodcutting', level: 105, progress: 87.27, group: 'life' },
  { id: 'tailoring', name: '缝纫', enName: 'Tailoring', level: 102, progress: 80.89, group: 'life' },
  { id: 'alchemy', name: '炼金', enName: 'Alchemy', level: 98, progress: 25.69, bonus: 6, group: 'life' },
  { id: 'enhancing', name: '强化', enName: 'Enhancing', level: 96, progress: 62.21, bonus: 9, group: 'life' },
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
      { slot: '袋子', item: '暴饮之囊', enhancement: 10, status: 'ok', note: '全局放大咖啡/茶，已升至 +10' },
      { slot: '饰品', item: '贤者三件套', enhancement: 7, status: 'ok', note: '挂机优秀；后期可强化至 +10（5× 部位）' },
      { slot: '护符', item: '专家攻击护符 +0（已换装 ✅）', status: 'ok', note: '✅ 已从近战护符平换为攻击护符，主追攻击 126 → 135+；换下的专家近战护符挂右一 (~39.6M) 回血' },
    ],
    abilities: [
      { name: '1. 猛烈光环（物理光环）', level: 44, trigger: '物理光环未生效', status: 'warn', note: '光环偏低，后续拉到 50+' },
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
    name: '远程（Lv.105 毕业 ✅ · T95 全套 · 迷宫 3 怪全翻绿！）',
    role: '海妖 (+33) / 树精 (+31) / 火蜥蜴 (+19)',
    summary: '✅ 远程 Lv.105 (13.83%) 已毕业并已还原迷宫单挑配置、刷新阈值！迷宫 3 怪全绿（海妖 +32/+38、树精 +30/+41、火蜥蜴 +18/+22），现阶段不再练远程。',
    status: 'ok',
    gear: [
      { slot: '主手', item: '咒怨之弓', enhancement: 8, status: 'ok', note: '✅ 已毕业（双手弓无副手）' },
      { slot: '防具', item: '克拉肯衣/裤 +7 + 杂技师兜帽 +7 + 神射护腕 +7', status: 'ok', note: '✅ 全套 T95 远程皮甲已买齐！' },
      { slot: '脚部 / 背部', item: '半人马靴 +12 ✅ / 阴森披风 +7 ✅', status: 'ok', note: '已毕业；后期攒奇幻代币可换奇美拉箭袋' },
      { slot: '护符', item: '高级远程护符（已装 ✅）', status: 'ok' },
    ],
    abilities: [
      { name: '猛烈光环 Lv.44 + 狂暴 Lv.62 + 精准 Lv.57 + 烈焰箭 Lv.48 + 稳定射击 Lv.47', level: 48, status: 'ok', note: '✅ 已还原迷宫单挑配置并刷新阈值' },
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
    name: '魔法（Lv.105 毕业 ✅ · T95 水法稳吃巨蝎）',
    role: '巨蝎 (+21) / 独眼巨人 (-9) / 巨螳螂 (-14)',
    summary: '✅ 魔法已升至 Lv.105 + T95 水法全套 + 元素光环 Lv.33，巨蝎已 +21 翻绿！独眼 (-9) 与巨螳螂 (-14) 仅小负，全自动 11 层直接斗篷跳过，等后期冲 F12+ 再考虑补火/自然杖。',
    status: 'ok',
    gear: [
      { slot: '主手', item: 'T95 水法杖 + 皇家水系 +7', status: 'ok', note: '已稳吃巨蝎 (+21)；后期冲 F12+ 可再补高强火法杖/自然法杖覆盖独眼与巨螳螂' },
      { slot: '护符', item: '高级魔法护符（已装 ✅）', status: 'ok' },
    ],
    abilities: [
      { name: '水系核心输出 + 元素光环 Lv.33', level: 33, status: 'ok', note: '✅ 迷宫已对齐；后续拉满迷宫施法速度 12/12 与元素光环可顺带把独眼翻正' },
    ],
    food: [
      { name: '太空莓蛋糕 + 甜甜圈 + 火龙果酸奶', status: 'ok' },
    ],
    drinks: [
      { name: '超级魔法咖啡 + 吟唱咖啡 + 暴击咖啡', status: 'ok', note: '✅ 已修正' },
    ],
  },
];

export const LABYRINTH_SUMMARY = {
  tokens: 79,
  score: 63882,
  entries: '0 / 5',
  longestPath: 5,
  fullAutoFloor: 11,
  torches: { stock: 1555, cap: 240 },
  shrouds: { stock: 38, cap: 12 },
  beacons: { stock: 95, cap: 10 },
  essence: '8,240（可挂卖）',
};

export const LABYRINTH_UPGRADES: LabyrinthUpgrade[] = [
  { id: 'cooldown', name: '-4小时迷宫冷却', current: 6, max: 6 },
  { id: 'shroud_cap', name: '+1 斗篷容量', current: 8, max: 8 },
  { id: 'torch_cap', name: '+20 火把容量', current: 7, max: 15, nextCost: 800, recommended: false, note: '已升 7/15 (200 上限) ✅！F11 结束仍剩 81 火把，已溢出，停升；等以后冲 F13+ 真缺火把再补 8/15' },
  { id: 'beacon_cap', name: '+1 探照灯容量', current: 5, max: 10, nextCost: 360, recommended: false, note: '纯全自动不消耗，跳过不升（库存 85 个，想用可在迷宫助手点 + 启用）' },
  { id: 'auto_floors', name: '+1层完全自动化', current: 11, max: 15, nextCost: 360, note: '11/15 已覆盖当前 11 层；等能稳进 12 层再补 12/15' },
  { id: 'skill_speed', name: '+1% 专业速度', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_eff', name: '+1% 专业效率', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_succ', name: '+0.5% 专业成功率', current: 10, max: 12, nextCost: 440 },
  { id: 'skill_double', name: '+1% 专业双倍进度', current: 10, max: 12, nextCost: 440 },
  { id: 'combat_dmg', name: '+1% 战斗伤害', current: 11, max: 12, nextCost: 480, recommended: true },
  { id: 'attack_speed', name: '+1% 攻击速度', current: 11, max: 12, nextCost: 480, recommended: true },
  { id: 'cast_speed', name: '+1% 施法速度', current: 10, max: 12, nextCost: 440 },
  { id: 'crit_rate', name: '+1% 暴击率', current: 11, max: 12, nextCost: 480, recommended: true },
  { id: 'exp', name: '+1% 经验', current: 5, max: 12, nextCost: 480 },
];

export const LABYRINTH_ROOMS: LabyrinthRoom[] = [
  { name: '霜冻狙击手', enName: 'Frost Sniper', type: 'combat', loadout: '锤子', skipThreshold: 75, weakness: '钝击(锤) / 刺击(枪)', note: '✅ 70% 精算阈值 (+75)' },
  { name: '火焰猎手', enName: 'Pyre Hunter', type: 'combat', loadout: '锤子', skipThreshold: 51, weakness: '挥砍(剑) / 钝击(锤)', note: '✅ 70% 精算阈值 (+51)' },
  { name: '宝箱怪', enName: 'Mimic', type: 'combat', loadout: '锤子', skipThreshold: 33, weakness: '反伤 / 钝击(锤)', note: '✅ 锤子稳吃 (+33)' },
  { name: '暗影弓手', enName: 'Shadow Archer', type: 'combat', loadout: '枪 (+10 石英枪 ✅)', skipThreshold: 75, weakness: '刺击(枪) / 挥砍(剑)', note: '✅ +10 石英枪 + 破甲之刺 (+75)' },
  { name: '海妖', enName: 'Siren', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 32, weakness: '远程', note: '✅ 远程 105 (70% +32 / 50% +38)' },
  { name: '树精', enName: 'Dryad', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 30, weakness: '远程', note: '✅ 远程 105 (70% +30 / 50% +41)' },
  { name: '火蜥蜴', enName: 'Salamander', type: 'combat', loadout: '远程 (T95 全套 ✅)', skipThreshold: 18, weakness: '远程', note: '✅ 远程 105 (70% +18 / 50% +22)' },
  { name: '独眼巨人', enName: 'Cyclops', type: 'combat', loadout: '魔法 (T95 水法 ✅)', skipThreshold: -9, weakness: '火法 / 水法', note: '✅ 水法 + 元素光环 33 (-9)' },
  { name: '巨螳螂', enName: 'Giant Mantis', type: 'combat', loadout: '锤子', skipThreshold: -13, weakness: '自然法 / 火法', note: '仅小负 -13，F11 斗篷跳过' },
  { name: '巨蝎', enName: 'Giant Scorpion', type: 'combat', loadout: '魔法 (T95 水法 ✅)', skipThreshold: 21, weakness: '水法 / 自然法', note: '✅ T95 水法 + 元素光环 33 (+21)' },

  { name: '采摘', enName: 'Foraging', type: 'skilling', loadout: '采集', skipThreshold: 102 },
  { name: '挤奶', enName: 'Milking', type: 'skilling', loadout: '挤奶', skipThreshold: 96 },
  { name: '伐木', enName: 'Woodcutting', type: 'skilling', loadout: '采集', skipThreshold: 87 },
  { name: '奶酪锻造', enName: 'Cheesesmithing', type: 'skilling', loadout: '奶酪锻造', skipThreshold: 88 },
  { name: '烹饪', enName: 'Cooking', type: 'skilling', loadout: '厨师', skipThreshold: 88 },
  { name: '冲泡', enName: 'Brewing', type: 'skilling', loadout: '厨师', skipThreshold: 82 },
  { name: '制作', enName: 'Crafting', type: 'skilling', loadout: '制作', skipThreshold: 82 },
  { name: '缝纫', enName: 'Tailoring', type: 'skilling', loadout: '制作', skipThreshold: 82 },
  { name: '炼金', enName: 'Alchemy', type: 'skilling', loadout: '煉金', skipThreshold: 79 },
  { name: '强化', enName: 'Enhancing', type: 'skilling', loadout: '强化', skipThreshold: 65 },
];

export const INITIAL_HOUSES: HouseRoom[] = [
  { id: 'gym', name: '健身房', skill: '近战', group: 'combat', current: 6, target: 7 },
  { id: 'dining', name: '餐厅', skill: '耐力', group: 'combat', current: 5, target: 7 },
  { id: 'library', name: '图书馆', skill: '智力', group: 'combat', current: 5, target: 7 },
  { id: 'dojo', name: '道场', skill: '攻击', group: 'combat', current: 5, target: 7 },
  { id: 'armory', name: '军械库', skill: '防御', group: 'combat', current: 5, target: 6 },
  { id: 'archery', name: '射箭场', skill: '远程', group: 'combat', current: 5, target: 6 },
  { id: 'mystical', name: '神秘研究室', skill: '魔法', group: 'combat', current: 5, target: 5 },

  { id: 'observatory', name: '天文台（强化成功率!）', skill: '强化', group: 'life', current: 6, target: 6 },
  { id: 'lab', name: '实验室', skill: '炼金', group: 'life', current: 5, target: 6 },
  { id: 'kitchen', name: '厨房', skill: '烹饪', group: 'life', current: 5, target: 5 },
  { id: 'brewery', name: '冲泡坊', skill: '冲泡', group: 'life', current: 5, target: 5 },
  { id: 'barn', name: '奶牛棚', skill: '挤奶', group: 'life', current: 5, target: 5 },
  { id: 'garden', name: '花园', skill: '采摘', group: 'life', current: 5, target: 5 },
  { id: 'logshed', name: '木棚', skill: '伐木', group: 'life', current: 5, target: 5 },
  { id: 'forge', name: '锻造台', skill: '奶酪锻造', group: 'life', current: 5, target: 5 },
  { id: 'workshop', name: '工作间', skill: '制作', group: 'life', current: 5, target: 5 },
  { id: 'sewing', name: '缝纫室', skill: '缝纫', group: 'life', current: 5, target: 5 },
];

export const INITIAL_GEAR_TARGETS: GearUpgradeTarget[] = [
  { id: 'cape', name: '阴森披风', slot: '背部', currentEnh: 7, targetEnh: 8, multiplierNote: '✅ 0 保护三连直通 +7！+6 与 6 件 +0 留待后期强化 105+ 再冲 +8', priority: 'P3' },
  { id: 'pouch', name: '暴饮之囊', slot: '袋子', currentEnh: 10, targetEnh: 10, multiplierNote: '✅ 12-25 已无缝一步到位换上 +10 暴饮之囊！', priority: 'P2' },
  { id: 'charm', name: '主力战斗/强化护符', slot: '护符', currentEnh: 0, targetEnh: 6, multiplierNote: '战斗槽全空 + 强化仅基础护符+0！', priority: 'P0' },
  { id: 'enhancer', name: '神圣强化器 (→苍穹)', slot: '工具', currentEnh: 10, targetEnh: 12, multiplierNote: '+12 神圣以 70% 保留合 +8/+9 苍穹强化器最省钱', priority: 'P2' },
  { id: 'armor12', name: '精炼防具全套 ★', slot: '防具', currentEnh: 10, targetEnh: 12, multiplierNote: '灵犀实测：先 ★+12 全套防具，再冲 ★+14 武器', priority: 'P2' },
  { id: 'jewelry', name: '贤者/战斗饰品三件', slot: '饰品', currentEnh: 7, targetEnh: 10, multiplierNote: '5× 强化收益位（下贤兼顾法系迷宫生存）', priority: 'P3' },
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'ranged-to-105',
    title: '✅ 远程 105 毕业 + 还原迷宫配置并切回主力锤子（已换专家攻击护符）',
    detail: '魔法 105 + 远程 105 双副系已毕业，远程迷宫单挑配置已还原并刷新阈值，已切回主力锤子 + 专家攻击护符挂暮光 T3 追攻击 126 → 135+。',
    priority: 'P1',
    category: 'skills',
    impact: '拉高远程 3 个迷宫房（海妖/树精/火蜥蜴）与整体水桶深度',
    done: true,
  },
  {
    id: 'labyrinth-torch-7-8',
    title: '迷宫代币：火把停 7/15，按队列拉满战斗四件套 → 专业四件套 12/12',
    detail: 'F11 已结算且已连点战伤 11 / 暴击 11 / 施法 10（攻速 11），当前剩 79 币（0/5 券，1d 2h 后新券）。下趟迷宫补齐 480 币点攻击速度 11→12，再依次拉满战斗四件套与专业四件套至 12/12；稳进 F12 时插队点完全自动化 11→12（360 币）。',
    priority: 'P1',
    category: 'labyrinth',
    impact: '突破 F11 战斗房瓶颈，多开高层紫宝箱与代币',
    done: false,
  },
  {
    id: 'upgrade-auras',
    title: '拉高核心战斗光环（猛烈光环 38 → 50+ / 狂暴光环 38 → 50+）',
    detail: '暴饮之囊 +10 与元素光环 Lv.33 已到位，后续资金充裕时顺手把近战/远程光环补到 50+。',
    priority: 'P2',
    category: 'skills',
    impact: '全战斗与迷宫场景稳定乘法增伤',
    done: false,
  },
  {
    id: 'belt-and-talismans',
    title: '腰带 & 符石（等 1~2 周新版本溢价跌稳再低价入场）',
    detail: '符石腰带 143.5M（左一 122.5M）、高级核心 131.5M；等跌稳再花小钱买 1 槽符石腰带 + 基础核心填满空槽。',
    priority: 'P2',
    category: 'gear',
    impact: '低成本填满腰带与符石空槽',
    done: false,
  },
  {
    id: 'start-alchemy-profit',
    title: '启动高收益炼金（MWITools 利润榜挂左一买单 + 多步转化链）',
    detail: '用限价单吃 1-tick 价差、多步转化链省 2% 税、按凯利比例控仓，稳定现金流同时冲炼金 105+。',
    priority: 'P2',
    category: 'alchemy',
    impact: '稳定高时薪现金流',
    done: false,
  },
  {
    id: 'dungeon-d3-d4-t1',
    title: '清钥匙碎片 & 组队打 D3 秘法 / D4 海盗 / T1 精炼本（或暮光 T3）',
    detail: '地下城宝箱不吃幸运咖啡，务必换暴击咖啡 + 主力锤子开战斗卷轴。',
    priority: 'P2',
    category: 'dungeon',
    impact: '高价值精炼宝箱 + 日收益跃升至 100M+',
    done: false,
  },
  {
    id: 'refined-armor-12-and-celestial-enh',
    title: '终局冲刺：攒 1.5B+ 先精炼 ★+12 防具（后 ★+14 武器）& +12 神圣合苍穹强化器',
    detail: '灵犀实测全身 ★+12 防具优于 ★+14 武器+10防具且切枪通用；强化器 +10→+12 后以 70% 保留合 +8/+9 苍穹最省钱；单次强化严格控制 ≤ 1/5 现金。',
    priority: 'P3',
    category: 'enhancing',
    impact: '迈入 F12+ 深层迷宫与顶级强化商阶段',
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
