export interface SellListItem {
  id: number;
  name: string;
  qty: string;
}

export const SELL_LIST_UPDATED_AT = '2026-12-29 13:05';

// 已核验安全清仓清单（共 96 项）：已排除迷宫在用专家箱（食物/茶叶/咖啡箱）、12 套配装在用食物与茶咖（含杨桃酸奶）、高价值特殊材料（任务水晶）以及当前市场已挂单/已售出条目
export const DEFAULT_SOLD_IDS: number[] = [];
export const SELL_LIST_DEFAULT_VERSION = 6;

export const SELL_LIST_ITEMS: SellListItem[] = [
  // 一、淘汰迷宫补给箱
  { id: 1, name: '基础咖啡箱', qty: '6' },

  // 二、战斗 / 迷宫 / 生活精华（已剔除挂机中持续掉落的眼精华、以及阴森精华挂单）
  { id: 2, name: '迷宫精华', qty: '8,240' },
  { id: 3, name: '魔像精华', qty: '15,316' },
  { id: 4, name: '丛林精华', qty: '15,779' },
  { id: 5, name: '海洋精华', qty: '8,757' },
  { id: 6, name: '熊熊精华', qty: '5,574' },
  { id: 7, name: '法师精华', qty: '3,870' },
  { id: 8, name: '哥布林精华', qty: '3,348' },
  { id: 9, name: '地狱精华', qty: '1,384' },
  { id: 10, name: '烹饪精华', qty: '3,939' },
  { id: 11, name: '奶酪锻造精华', qty: '3,734' },
  { id: 12, name: '冲泡精华', qty: '3,694' },
  { id: 13, name: '制作精华', qty: '3,696' },
  { id: 14, name: '炼金精华', qty: '2,535' },
  { id: 15, name: '伐木精华', qty: '2,416' },
  { id: 16, name: '强化精华', qty: '2,049' },

  // 三、高量冗余材料 / 茶叶 / 碎片 / 宝石（已排除任务水晶 110 个）
  { id: 17, name: '哞龙茶叶', qty: '182K' },
  { id: 18, name: '月亮石碎片', qty: '2,891' },
  { id: 19, name: '星光碎片', qty: '182' },
  { id: 20, name: '琥珀碎片', qty: '285' },
  { id: 21, name: '低级咖啡豆', qty: '5,853' },
  { id: 22, name: '白桦原木', qty: '16,951' },
  { id: 23, name: '原木', qty: '17,074' },
  { id: 24, name: '雪松原木', qty: '3,239' },
  { id: 25, name: '木板', qty: '2,583' },
  { id: 26, name: '红杉原木', qty: '2,199' },
  { id: 27, name: '神秘原木', qty: '1,773' },
  { id: 28, name: '红杉木板', qty: '594' },
  { id: 29, name: '野兽皮', qty: '4,894' },
  { id: 30, name: '爬行动物皮', qty: '734' },
  { id: 31, name: '哥布林皮', qty: '280' },
  { id: 32, name: '亚麻', qty: '6,471' },
  { id: 33, name: '亚麻布料', qty: '822' },
  { id: 34, name: '光辉纤维', qty: '281' },
  { id: 35, name: '蚕茧', qty: '1,369' },
  { id: 36, name: '虚空茶叶', qty: '5,808' },
  { id: 37, name: '红茶叶', qty: '5,448' },
  { id: 38, name: '牛奶', qty: '3,373' },
  { id: 39, name: '神圣牛奶', qty: '964' },
  { id: 40, name: '彩虹牛奶', qty: '620' },
  { id: 41, name: '火星莓', qty: '1,617' },
  { id: 42, name: '月亮石', qty: '26' },
  { id: 43, name: '琥珀', qty: '26' },
  { id: 44, name: '珍珠', qty: '28' },
  { id: 45, name: '翡翠', qty: '25' },
  { id: 46, name: '紫水晶', qty: '17' },
  { id: 47, name: '石榴石', qty: '14' },

  // 四、闲置低级食物 & 饮料（已排除太空莓蛋糕/甜甜圈、杨桃软糖/酸奶、火龙果酸奶及核心战斗/生活茶咖）
  { id: 48, name: '橙子软糖', qty: '3,935' },
  { id: 49, name: '苹果软糖', qty: '3,533' },
  { id: 50, name: '黑莓甜甜圈', qty: '816' },
  { id: 51, name: '蓝莓蛋糕', qty: '801' },
  { id: 52, name: '苹果酸奶', qty: '640' },
  { id: 53, name: '蓝莓甜甜圈', qty: '605' },
  { id: 54, name: '软糖', qty: '352' },
  { id: 55, name: '甜甜圈', qty: '331' },
  { id: 56, name: '酸奶', qty: '316' },
  { id: 57, name: '纸杯蛋糕', qty: '246' },
  { id: 58, name: '智力咖啡', qty: '479' },
  { id: 59, name: '攻击咖啡', qty: '388' },
  { id: 60, name: '防御咖啡', qty: '260' },

  // 五、闲置技能书
  { id: 61, name: '火球', qty: '1' },

  // 六、白板淘汰武器 / 防具 / 工具（不含任何精炼/高强装备、阴森披风及市场已挂单条目）
  { id: 62, name: '木制火法杖', qty: '79' },
  { id: 63, name: '粗糙皮衣', qty: '76' },
  { id: 64, name: '棉袍裙', qty: '73' },
  { id: 65, name: '棉袍服', qty: '65' },
  { id: 66, name: '奶酪腿甲', qty: '39' },
  { id: 67, name: '粗糙兜帽', qty: '32' },
  { id: 68, name: '棉帽', qty: '24' },
  { id: 69, name: '翠绿壶', qty: '20' },
  { id: 70, name: '奶酪圆盾', qty: '19' },
  { id: 71, name: '木盾', qty: '19' },
  { id: 72, name: '翠绿头盔', qty: '18' },
  { id: 73, name: '粗糙皮裤', qty: '15' },
  { id: 74, name: '翠绿护手', qty: '15' },
  { id: 75, name: '奶酪剑', qty: '13' },
  { id: 76, name: '桦木盾', qty: '13' },
  { id: 77, name: '亚麻袍裙', qty: '13' },
  { id: 78, name: '野兽护腕', qty: '12' },
  { id: 79, name: '木制自然法杖', qty: '11' },
  { id: 80, name: '蔚蓝头盔', qty: '10' },
  { id: 81, name: '棉手套', qty: '9' },
  { id: 82, name: '鳄鱼马甲', qty: '7' },
  { id: 83, name: '翠绿长枪', qty: '6' },
  { id: 84, name: '翠绿腿甲', qty: '6' },
  { id: 85, name: '蔚蓝钉头锤', qty: '5' },
  { id: 86, name: '爬行动物兜帽', qty: '5' },
  { id: 87, name: '深紫蒸馏器', qty: '5' },
  { id: 88, name: '哥布林长剑', qty: '4' },
  { id: 89, name: '蔚蓝长枪', qty: '4' },
  { id: 90, name: '哥布林关刀', qty: '3' },
  { id: 91, name: '哥布林弹弓', qty: '3' },
  { id: 92, name: '哥布林火棍', qty: '3' },
  { id: 93, name: '蔚蓝剑', qty: '3' },
  { id: 94, name: '深紫剑', qty: '3' },
  { id: 95, name: '雪松弩', qty: '3' },
  { id: 96, name: '桦木弩', qty: '2' },
];
