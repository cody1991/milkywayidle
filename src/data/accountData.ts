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
  gold: '20M (+1.55B 市场挂单)',
  cowbells: 1752,
  currentAction: '采摘 - 小行星带 (13.45s/次)',
  tokens: [
    { name: '海盗代币', value: '315K', estValue: '788M' },
    { name: '阴森代币', value: '187K', estValue: '554M' },
    { name: '牛铃', value: '1,752', estValue: '245.7M' },
    { name: '秘法代币', value: '21,688', estValue: '57.1M' },
    { name: '奇幻代币', value: '6,578', estValue: '16.1M' },
    { name: '任务代币', value: '91', estValue: '3.8M (大陨石舱)' },
    { name: '迷宫代币', value: '559', estValue: '3.6M' },
    { name: '公会代币', value: '56,631', estValue: '神龛专用' },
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
  { item: '+2 配装槽位 (9→11)', cost: '600 牛铃 (300×2)', priority: 'P1', reason: '目前 9/9 已满，急需给「强化装」和「高难纯战力装」腾出独立槽位' },
  { item: '+4 迷宫路径长度 (5→9)', cost: '400 牛铃 (100×4)', priority: 'P1', reason: '最便宜的永久升级！adudu 指南推荐迷宫路径至少买到 12' },
  { item: '留存 / 7天哞卡 (250) 或离线时长 (200/h)', cost: '剩余 752 牛铃', priority: 'P2', reason: '按需开启 7 天哞卡，或补 1–2 小时离线上限（当前 18h）' },
];

export const GUILD_DATA = {
  name: 'KangKangNeedNiu',
  type: '休闲公会',
  level: 110,
  members: '37 / 66',
  activeEstimate: '约 15–20 名核心活跃',
  deadAccounts: '11 人离线 33–157 天',
  role: '官员 (168.54 XP/h)',
  guildPointsAvailable: 5033,
  guildTokens: 56631,
  guildCreditsAllZero: false,
  shrineTotalSpent: 3200,
  buildingsSummary: '23 个常规建筑中 20 个为 Lv.0（仅建造者殿堂 Lv.2、金库 Lv.1、公会道场 Lv.1）',
  rareShrineLocked: true,
  trialsSignedUp: ['奶酪锻造 (2/20)', '试炼水母 (19/40)'],
  shrines: [
    { id: 'power_c', name: '力量神龛（战斗）', type: 'combat', current: 1, guildCap: 8, effectPerLv: '伤害 +0.3%/级', tokenCostLv1: 400, creditCostLv1: '2K棕 + 2K白 + 200红' },
    { id: 'rhythm_c', name: '节奏神龛（战斗）', type: 'combat', current: 1, guildCap: 8, effectPerLv: '攻速/施法 +0.4%/级', tokenCostLv1: 400, creditCostLv1: '2K棕 + 2K蓝 + 200红' },
    { id: 'spirit_c', name: '精神神龛（战斗）', type: 'combat', current: 1, guildCap: 4, effectPerLv: '最大HP/MP +1%/级', tokenCostLv1: 400, creditCostLv1: '2K白 + 2K蓝 + 200红' },
    { id: 'scholar_c', name: '学者神龛（战斗）', type: 'combat', current: 1, guildCap: 4, effectPerLv: '战斗经验 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K蓝 + 200红 + 80银' },
    { id: 'rare_c', name: '稀有神龛（战斗）', type: 'combat', current: 0, guildCap: 0, effectPerLv: '当前公会未解锁 (Lv.0)', tokenCostLv1: 0, creditCostLv1: '需公会先升神龛' },
    { id: 'power_l', name: '力量神龛（生活）', type: 'life', current: 1, guildCap: 8, effectPerLv: '生活效率 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K绿 + 2K白 + 200紫' },
    { id: 'rhythm_l', name: '节奏神龛（生活）', type: 'life', current: 1, guildCap: 8, effectPerLv: '行动速度 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K绿 + 2K蓝 + 200紫' },
    { id: 'spirit_l', name: '精神神龛（生活）', type: 'life', current: 1, guildCap: 4, effectPerLv: '精华发现 +3%/级', tokenCostLv1: 400, creditCostLv1: '2K白 + 2K蓝 + 200紫' },
    { id: 'scholar_l', name: '学者神龛（生活）', type: 'life', current: 1, guildCap: 4, effectPerLv: '生活经验 +0.5%/级', tokenCostLv1: 400, creditCostLv1: '2K蓝 + 200紫 + 80银' },
    { id: 'rare_l', name: '稀有神龛（生活）', type: 'life', current: 0, guildCap: 0, effectPerLv: '当前公会未解锁 (Lv.0)', tokenCostLv1: 0, creditCostLv1: '需公会先升神龛' },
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
  { name: '海盗/阴森/秘法 地下城代币（直接换最高金币比物品）', qty: '524K代币', estValue: '~1.39B', action: 'sell', reason: '海盗换神射胸针/克拉肯皮革(788M)、阴森换魔术师织物/杂技师彩带(554M)、秘法换裂空宝石/主教卷轴(57M)，立刻盘活最大现金流！' },
  { name: '闲置淘汰 +7 神圣工具全套 & +9 神圣强化器', qty: '10件', estValue: '~193M', action: 'sell', reason: '你已穿戴全套 +8 神圣工具和 +10 强化器，包里这套 +7/+9 完全重复占用资金。' },
  { name: '杂项 +0 白板掉落/制作装备', qty: '200+件', estValue: '~220M+', action: 'sell', reason: '31x暗影皮衣、10x神圣重盾、各类法杖/工具/皮裤/长袍等，直接挂限价单卖或炼金点金回血。' },
  { name: '基础「近战咖啡」& 20种低级食物', qty: '15,069瓶 + 低级食', estValue: '~57M', action: 'sell', reason: '主力战斗已喝超级/究极近战咖啡与太空莓蛋糕，低阶消耗品卖掉腾资金。' },
  { name: '溢出的中低级牛奶/奶酪/原木/纤维/茶叶 & 过量精华', qty: '大批量', estValue: '~1.1B+', action: 'sell', reason: '采摘精华 446K(192M)、海盗精华 202K(347M)、暗影皮/革(262M)、各类奶酪(166M)等，留足自用后其余挂卖或捐公会换信用点。' },

  { name: '1,708 张全种类卷轴 (Seals)', qty: '1,708张', estValue: '不可交易', action: 'use', reason: '不可交易，放着零收益！刷高难本开伤害/攻速/暴击/掉落卷轴；迷宫生活难房开效率/行动速度/采集卷轴（adudu 实测有效！）。' },
  { name: '56,631 公会代币（配合捐材料换信用点）', qty: '56,631', estValue: '永久神龛', action: 'use', reason: '神龛增益全为 0！拿部分闲置材料换公会信用点，立刻点亮力量/节奏/精神/学者神龛（换公会也会永久保留）。' },
  { name: '1,752 牛铃（优先开配装槽 + 迷宫路径）', qty: '1,752', estValue: '245.7M', action: 'use', reason: '600 牛铃开 2 个配装槽（解决 9/9 满槽无强化预设问题）+ 400 牛铃把迷宫路径从 5 升到 9。' },
  { name: '122 个未开迷宫箱子 & 65 个钥匙碎片', qty: '122箱 + 65碎片', estValue: '109.7M', action: 'use', reason: '专家食物箱/茶叶箱/咖啡箱直接开或卖；钥匙碎片合成后组队清本变现。' },

  { name: '16 件 +0 阴森披风', qty: '16件', estValue: '136.1M', action: 'keep', reason: '不可交易且吃 5× 强化收益！作为你自敲高强阴森披风 (+8/+10) 的绝佳底材。' },
  { name: '催化茶(4,840) / 福气茶(5,629) / 超级炼金&强化茶', qty: '11,700+瓶', estValue: '~40M', action: 'keep', reason: '炼金与自敲强化的核心 Buff 茶（记得立刻把催化茶装进「煉金」预设！）。' },
  { name: '保护碎片(143) / 点金&转化催化剂(306) / 暴击&吟唱咖啡', qty: '高阶耗材', estValue: '~35M', action: 'keep', reason: '强化保护、炼金启动和高难/迷宫攻坚的硬通货，全部保留。' },
  { name: '任务水晶 (110个)', qty: '110个', estValue: '231.4M', action: 'keep', reason: '视近期任务徽章/高阶制作需求决定保留或高位分批套现一半。' },
];

export const SKILLS: SkillItem[] = [
  { id: 'melee', name: '近战', enName: 'Melee', level: 144, progress: 63.97, group: 'combat' },
  { id: 'attack', name: '攻击', enName: 'Attack', level: 126, progress: 78.14, group: 'combat' },
  { id: 'defense', name: '防御', enName: 'Defense', level: 126, progress: 33.33, group: 'combat' },
  { id: 'stamina', name: '耐力', enName: 'Stamina', level: 125, progress: 33.79, group: 'combat' },
  { id: 'intelligence', name: '智力', enName: 'Intelligence', level: 125, progress: 60.39, group: 'combat' },
  { id: 'ranged', name: '远程', enName: 'Ranged', level: 94, progress: 83.45, group: 'combat' },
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
    name: '锤子（主力战斗）',
    role: '近战主力 / 迷宫近战房',
    summary: '发现 3 个实锤配置 Bug：①「粉碎冲击」排在 2 号位（Buff 前面）且无血量/蓝量保护；② 软糖(280)比酸奶(300)先触发；③ 护符空置 + 阴森披风 +1。',
    status: 'critical',
    gear: [
      { slot: '主手', item: '混沌连枷', refined: true, enhancement: 12, status: 'ok', note: '终局顺序：先做全身精炼 ★+12 防具，再做 ★+14 武器！' },
      { slot: '副手', item: '骑士盾', refined: true, enhancement: 10, status: 'ok', note: '打迷宫宝箱怪可切「尖刺防护」(勿单做盾装)' },
      { slot: '头部', item: '掠夺者头盔', refined: true, enhancement: 10, status: 'ok' },
      { slot: '身体', item: '怒涛胸甲', refined: true, enhancement: 10, status: 'ok', note: '冲迷宫 11 层+ 可混搭 1–2 件 ★+10 锚定' },
      { slot: '腿部', item: '怒涛腿甲', refined: true, enhancement: 10, status: 'ok' },
      { slot: '手部', item: '渡渡驼护手', refined: true, enhancement: 10, status: 'ok' },
      { slot: '脚部', item: '开路者靴', refined: true, enhancement: 10, status: 'ok' },
      { slot: '背部', item: '阴森披风', enhancement: 1, status: 'critical', note: '5×强化收益！包里有16件+0，立刻自敲冲+8/+10' },
      { slot: '袋子', item: '暴饮之囊', enhancement: 5, status: 'warn', note: '全局放大咖啡/茶，建议拉高' },
      { slot: '徽章', item: '专家任务徽章', enhancement: 2, status: 'ok' },
      { slot: '饰品', item: '贤者三件套', enhancement: 7, status: 'ok', note: '挂机优秀；高难攻坚可换纯战力饰品或强化至+10' },
      { slot: '护符', item: '（空置）', status: 'critical', note: '护符加「% 经验加成」并定向 70% 经验！别空着白丢经验倍率；当前优先戴「攻击护符」追攻击(126→135+)' },
    ],
    abilities: [
      { name: '1. 猛烈光环（物理光环）', level: 38, trigger: '物理光环未生效', status: 'warn', note: '光环偏低，建议拉到 50+' },
      { name: '2. 粉碎冲击', level: 60, trigger: '存活>=1 且 敌人HP>=1', status: 'critical', note: '严重Bug！排在 Buff 前会打断续杯，且打1血残血怪！立刻移到 5 号位并加敌人HP%与蓝量下限！' },
      { name: '3. 狂暴', level: 62, trigger: '狂暴未生效', status: 'ok', note: '应前移至 2 号位' },
      { name: '4. 狂速', level: 57, trigger: '狂速未生效', status: 'ok', note: '应前移至 3 号位' },
      { name: '5. 精确', level: 57, trigger: '精确未生效', status: 'ok', note: '应前移至 4 号位' },
    ],
    food: [
      { name: '太空莓蛋糕', stock: 49837, trigger: '缺失HP >= 350', status: 'ok' },
      { name: '火龙果酸奶', stock: 6096, trigger: '缺失MP >= 300', status: 'warn', note: '阈值高于软糖(280)，导致软糖永远抢先吃！' },
      { name: '杨桃软糖', stock: 3639, trigger: '缺失MP >= 280', status: 'warn', note: '与酸奶触发顺序倒置，建议调换阈值' },
    ],
    drinks: [
      { name: '究极近战咖啡', stock: 100, status: 'critical', note: '库存仅剩 100 瓶（约8小时），急需补货！' },
      { name: '迅捷咖啡', stock: 4467, status: 'ok' },
      { name: '幸运咖啡', stock: 6589, status: 'warn', note: '打地下城千万别喝幸运咖啡（宝箱不吃），换暴击咖啡！' },
    ],
  },
  {
    id: 'ranged',
    name: '远程（迷宫水桶第一优先级）',
    role: '海妖 / 火蜥蜴 / 树精（1套打3怪！）',
    summary: 'HG 与灵犀攻略一致指出：远程是水桶 ROI 第一名！先将远程 94→95→105+，配 T95 克拉肯+弩（或锚定+弓），修正咖啡与技能，立刻攻克 3 个迷宫怪！',
    status: 'critical',
    gear: [
      { slot: '主手', item: '灵魂猎手弩', enhancement: 5, status: 'warn', note: '目标：+10 诅咒弓 或 +10 涟漪弩+狮蝎盾（+10以下弓优，+12/+14弩反超）' },
      { slot: '防具', item: '目前误穿近战板甲 + 骑士盾', refined: true, enhancement: 10, status: 'critical', note: 'F10中配：+7杂技头 + +7克拉肯身/腿 + +12半人马靴 + +7射手手 + +5箭袋（预算不足可穿锚定+精确）' },
      { slot: '护符', item: '（空置）', status: 'critical', note: '包里有高级远程护符 +0 可立刻戴上' },
    ],
    abilities: [
      { name: '猛烈光环', level: 38, status: 'critical', note: '近战光环，同级光环优先：物理 > 暴击 > 速度' },
      { name: '狂速', level: 57, status: 'ok' },
      { name: '狂暴', level: 62, status: 'critical', note: '近战Buff，换成远程输出技：火焰箭(47) / 箭雨(41) / 沉默射击(43)' },
      { name: '吸血', level: 58, status: 'ok' },
      { name: '致残', level: 59, status: 'critical', note: '近战技能！立刻换下' },
    ],
    food: [
      { name: '火星莓蛋糕', stock: 3647 },
      { name: '杨桃酸奶', stock: 3611 },
      { name: '桃子软糖', stock: 2585 },
    ],
    drinks: [
      { name: '近战咖啡', stock: 15069, status: 'critical', note: '必须换成远程咖啡！' },
      { name: '迅捷咖啡', stock: 4467, status: 'ok' },
      { name: '幸运咖啡', stock: 6589, status: 'warn', note: '换成暴击咖啡' },
    ],
  },
  {
    id: 'magic',
    name: '魔法（迷宫补短板至 8-9 层）',
    role: '巨螳螂 / 巨蝎 / 独眼巨人',
    summary: '三大法系怪全是物理伤害！灵犀建议推到 95–105 级配「自然(绿叉)+火(火叉)」+ 月光/皇家 + 警戒遗物（勿穿锚定），止步 F8–F9 性价比最高。',
    status: 'critical',
    gear: [
      { slot: '主手', item: '鹿角兔之杖', enhancement: 0, status: 'critical', note: '目标：+10 自然法杖(打螳螂/蝎子) + +10 火法杖(打独眼巨人)' },
      { slot: '防具/副手', item: '目前误穿近战板甲 + 骑士盾', refined: true, enhancement: 10, status: 'critical', note: '月光/皇家套 + 警戒遗物（同强优于主教典籍，因三怪全物理伤害；低投入法系别穿锚定）' },
      { slot: '护符', item: '（空置）', status: 'critical', note: '包里有高级魔法护符 +0 可立刻戴上' },
    ],
    abilities: [
      { name: '神秘光环', level: 20, status: 'warn' },
      { name: '快速治疗', level: 36, status: 'ok' },
      { name: '生命汲取', level: 51, status: 'ok', note: '立刻装上已学高阶火系：火球术(50) / 烈焰爆破(50) / 火焰风暴(46)' },
      { name: '狂速', level: 57, status: 'warn' },
      { name: '吸血', level: 58, status: 'warn' },
    ],
    food: [
      { name: '火星莓蛋糕', stock: 3647 },
      { name: '杨桃酸奶', stock: 3611 },
      { name: '桃子软糖', stock: 2585 },
    ],
    drinks: [
      { name: '近战咖啡', stock: 15069, status: 'critical', note: '必须换成魔法咖啡！' },
      { name: '迅捷咖啡', stock: 4467, status: 'warn', note: '换成吟唱咖啡(包里 2,703 瓶)' },
      { name: '幸运咖啡', stock: 6589, status: 'warn', note: '换成暴击咖啡' },
    ],
  },
  {
    id: 'alchemy',
    name: '煉金（发现漏装催化茶！）',
    role: '点金 / 转化 / 分解（Lv.97+6）',
    summary: '包里囤了 4,840 瓶催化茶和 26 瓶究极炼金茶，但「煉金」预设里根本没装催化茶！而且强化连独立预设都没有。',
    status: 'warn',
    gear: [
      { slot: '主工具', item: '神圣蒸馏器', enhancement: 8, status: 'ok', note: '包里多余的 +7 蒸馏器可卖' },
      { slot: '强化工具', item: '神圣强化器', enhancement: 10, status: 'ok', note: '冲 +12 后可 70% 保留合 +8/+9 苍穹强化器' },
      { slot: '护符', item: '高级炼金护符', enhancement: 3, status: 'ok', note: '注意：你采摘时也戴着它忘了换！强化护符目前仅「基础+0」急需升级' },
      { slot: '手部', item: '附魔手套', enhancement: 10, status: 'ok', note: '提示：附魔手套只加强化速度不加成功率' },
      { slot: '袋子/饰品', item: '暴饮之囊 +5 / 贤者三件套 +7', enhancement: 5, status: 'warn', note: '强化红袋同时放大炼金茶与催化茶收益' },
    ],
    abilities: [],
    food: [],
    drinks: [
      { name: '超级炼金茶', stock: 671, status: 'ok' },
      { name: '经验茶', stock: 248, status: 'warn', note: '赚钱点金/转化时请换下经验茶，装上包里 4,840 瓶「催化茶」！' },
      { name: '效率茶', stock: 598, status: 'ok' },
    ],
  },
];

export const LABYRINTH_SUMMARY = {
  tokens: 19,
  score: 58730,
  entries: '0 / 5',
  longestPath: 5,
  fullAutoFloor: 10,
  torches: { stock: 2488, cap: 180 },
  shrouds: { stock: 97, cap: 12 },
  beacons: { stock: 108, cap: 9 },
  essence: '232K',
};

export const LABYRINTH_UPGRADES: LabyrinthUpgrade[] = [
  { id: 'cooldown', name: '-4小时迷宫冷却', current: 6, max: 6 },
  { id: 'shroud_cap', name: '+1 斗篷容量', current: 8, max: 8 },
  { id: 'torch_cap', name: '+20 火把容量', current: 4, max: 15, nextCost: 500, recommended: true, note: '已升至 4/15 (180容量)，下一步攒 500 代币升 5/15' },
  { id: 'beacon_cap', name: '+1 探照灯容量', current: 4, max: 10, nextCost: 300, recommended: false, note: '库存充足，优先火把容量后再补' },
  { id: 'auto_floors', name: '+1层完全自动化', current: 10, max: 15, nextCost: 330, note: '✅ 已升至 10/15！第 10 层已全自动' },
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
  { name: '霜冻狙击手', enName: 'Frost Sniper', type: 'combat', loadout: '锤子', skipThreshold: 65, weakness: '钝击(锤) / 刺击(枪)', note: '近战优势房（NPC怪）' },
  { name: '火焰猎手', enName: 'Pyre Hunter', type: 'combat', loadout: '锤子', skipThreshold: 42, weakness: '挥砍(剑) / 钝击(锤)', note: '高伤火远程，锤子需保证防御' },
  { name: '宝箱怪', enName: 'Mimic', type: 'combat', loadout: '锤子', skipThreshold: 29, weakness: '反伤 / 钝击(锤)', note: '用现有精炼锤+尖刺防护即可，勿单做盾装' },
  { name: '暗影弓手', enName: 'Shadow Archer', type: 'combat', loadout: '锤子→换枪!', skipThreshold: -35, weakness: '刺击(枪) / 挥砍(剑)', note: '最便宜提分点！买1把+5+石英枪或T95枪立刻翻正！' },
  { name: '海妖', enName: 'Siren', type: 'combat', loadout: '远程', skipThreshold: -30, weakness: '远程', note: '温和怪，远程95+换对装/技能/咖啡立刻能打' },
  { name: '火蜥蜴', enName: 'Salamander', type: 'combat', loadout: '远程', skipThreshold: -33, weakness: '远程', note: '烟雾爆发易秒人，需远程+足够防御' },
  { name: '树精', enName: 'Dryad', type: 'combat', loadout: '远程', skipThreshold: -38, weakness: '远程', note: 'NPC怪，远程成型后轻松通关' },
  { name: '独眼巨人', enName: 'Cyclops', type: 'combat', loadout: '锤子→换火法!', skipThreshold: -67, weakness: '火法 / 水法', note: '你配错成锤子了！它是法系弱点(火叉+皇家火)' },
  { name: '巨螳螂', enName: 'Giant Mantis', type: 'combat', loadout: '魔法', skipThreshold: -75, weakness: '自然法 / 火法', note: '高物理伤害，配自然法(绿叉)+月光/皇家+警戒遗物' },
  { name: '巨蝎', enName: 'Giant Scorpion', type: 'combat', loadout: '魔法', skipThreshold: -83, weakness: '水法 / 自然法', note: '高物理伤害，前期用自然法兼顾，大后期分水法' },

  { name: '采摘', enName: 'Foraging', type: 'skilling', loadout: '采集', skipThreshold: 71 },
  { name: '挤奶', enName: 'Milking', type: 'skilling', loadout: '挤奶', skipThreshold: 70 },
  { name: '伐木', enName: 'Woodcutting', type: 'skilling', loadout: '采集', skipThreshold: 67 },
  { name: '奶酪锻造', enName: 'Cheesesmithing', type: 'skilling', loadout: '奶酪锻造', skipThreshold: 64 },
  { name: '烹饪', enName: 'Cooking', type: 'skilling', loadout: '厨师', skipThreshold: 64 },
  { name: '冲泡', enName: 'Brewing', type: 'skilling', loadout: '厨师', skipThreshold: 62 },
  { name: '制作', enName: 'Crafting', type: 'skilling', loadout: '制作', skipThreshold: 60 },
  { name: '缝纫', enName: 'Tailoring', type: 'skilling', loadout: '制作', skipThreshold: 60 },
  { name: '炼金', enName: 'Alchemy', type: 'skilling', loadout: '制作', skipThreshold: 56 },
  { name: '强化', enName: 'Enhancing', type: 'skilling', loadout: '制作', skipThreshold: 46 },
];

export const INITIAL_HOUSES: HouseRoom[] = [
  { id: 'gym', name: '健身房', skill: '近战', group: 'combat', current: 6, target: 7 },
  { id: 'dining', name: '餐厅', skill: '耐力', group: 'combat', current: 5, target: 7 },
  { id: 'library', name: '图书馆', skill: '智力', group: 'combat', current: 5, target: 7 },
  { id: 'dojo', name: '道场', skill: '攻击', group: 'combat', current: 5, target: 7 },
  { id: 'armory', name: '军械库', skill: '防御', group: 'combat', current: 4, target: 6 },
  { id: 'archery', name: '射箭场', skill: '远程', group: 'combat', current: 3, target: 6 },
  { id: 'mystical', name: '神秘研究室', skill: '魔法', group: 'combat', current: 2, target: 5 },

  { id: 'observatory', name: '天文台（强化成功率!）', skill: '强化', group: 'life', current: 4, target: 6 },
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
  { id: 'cape', name: '阴森披风', slot: '背部', currentEnh: 1, targetEnh: 8, multiplierNote: '5× 强化收益，包里已有16件+0，务必自敲！', priority: 'P1' },
  { id: 'pouch', name: '暴饮之囊', slot: '袋子', currentEnh: 5, targetEnh: 9, multiplierNote: '全局放大战斗咖啡、催化茶与强化茶', priority: 'P1' },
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
    title: '天文台 Lv.4 → Lv.6 后自敲「阴森披风」(当前 +1 → +8/+10)',
    detail: '✅ 已升到天文台 Lv.4！等 1.55B 市场卖单回款补升至 Lv.6（黄金停手点）+ 换高阶强化护符，再拿包里 16 件 +0 阴森披风吃满 5× 背部强化倍率。',
    priority: 'P1',
    category: 'enhancing',
    impact: '全身性价比最高的战力提升',
    done: false,
  },
  {
    id: 'buy-spear-for-labyrinth',
    title: '迷宫最便宜白嫖提分：买 1 把枪专打「暗影弓手」',
    detail: '灵犀水桶攻略：+5+ 石英枪或 T95 +7+ 枪即可配合现有精炼近战装轻松吃掉暗影弓手（从 -35 翻正！）；宝箱怪直接锤+尖刺防护，别单做盾装。',
    priority: 'P1',
    category: 'labyrinth',
    impact: '花小钱立刻多通 1 个迷宫战斗房',
    done: false,
  },
  {
    id: 'evaluate-guild-switch',
    title: '评估换高活跃高神龛公会（或催当前公会开稀有神龛）',
    detail: '当前公会 20/23 建筑为 Lv.0、稀有神龛 Lv.0、11 个长期死号；HG 指出公会试炼本质是水桶试炼，高活跃公会加成差异极大。',
    priority: 'P1',
    category: 'guild',
    impact: '解锁稀有神龛 + 吃满公会建筑与试炼奖励',
    done: false,
  },

  // P2: Mid-term Bucket & Playbook Progression
  {
    id: 'ranged-bucket-project',
    title: '水桶第一优先级：远程 94→105+ 并配 T95 远程装（1套通吃3怪）',
    detail: '让队友组队带远程（战斗等级差不超 20% 无惩罚），配 +10 诅咒弓或 +10 涟漪弩+克拉肯套+射手手+箭袋，一口气把海妖/火蜥蜴/树精拉到可打 F10！',
    priority: 'P2',
    category: 'labyrinth',
    impact: 'HG/灵犀公认 ROI 第一的水桶项目',
    done: false,
  },
  {
    id: 'upgrade-guzzling-pouch-and-auras',
    title: '提升暴饮之囊(+5→+9) + 拉高核心光环等级(38/29/25→50+)',
    detail: '红袋放大所有咖啡与炼金/强化茶；光环提升单刷与地下城组队输出（同级优先级：物理 > 暴击 > 速度）。',
    priority: 'P2',
    category: 'gear',
    impact: '全场景乘法增益',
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
    title: '补齐房屋（天文台→6、战斗房→7、生活房→5）',
    detail: '用变现后的资金拉高天文台(直接加强化成功率)、道场/健身房/餐厅/图书馆/军械库和射箭场，永久增幅日常与迷宫。',
    priority: 'P2',
    category: 'house',
    impact: '战斗+强化+迷宫三重永久加成',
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
