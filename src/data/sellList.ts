export interface SellListItem {
  id: number;
  name: string;
  qty: string;
}

export const SELL_LIST_UPDATED_AT = '2026-12-31 10:47';

// 已核验剩余尾货清仓清单（共 23 项）：旧 96 项已基本清完/挂出，仅保留实盘背包内待清的尾货与新掉落
export const DEFAULT_SOLD_IDS: number[] = [];
export const SELL_LIST_DEFAULT_VERSION = 7;

export const SELL_LIST_ITEMS: SellListItem[] = [
  // 一、战斗精华（近期挂机/开箱新攒）
  { id: 1, name: '暮光精华', qty: '21,078' },
  { id: 2, name: '眼精华', qty: '6,678' },
  { id: 3, name: '熊熊精华', qty: '2,333' },
  { id: 4, name: '地狱精华', qty: '1,845' },
  { id: 5, name: '法师精华', qty: '1,535' },

  // 二、闲置低级食物 & 饮料
  { id: 6, name: '橙子软糖', qty: '483' },
  { id: 7, name: '火龙果软糖', qty: '382' },
  { id: 8, name: '李子软糖', qty: '355' },
  { id: 9, name: '桃子软糖', qty: '347' },
  { id: 10, name: '苹果软糖', qty: '252' },
  { id: 11, name: '橙子酸奶', qty: '243' },
  { id: 12, name: '挤奶茶', qty: '8' },
  { id: 13, name: '耐力咖啡', qty: '4' },
  { id: 14, name: '伐木茶', qty: '3' },

  // 三、剩余白板 / 低级杂装
  { id: 15, name: '粗糙皮衣', qty: '76' },
  { id: 16, name: '奶酪圆盾', qty: '19' },
  { id: 17, name: '紫心弩', qty: '3' },
  { id: 18, name: '治疗之书', qty: '3' },
  { id: 19, name: '哥布林弹弓', qty: '2' },
  { id: 20, name: '红杉水法杖', qty: '1' },
  { id: 21, name: '翠绿圆盾', qty: '1' },
  { id: 22, name: '鳄鱼马甲 +1', qty: '1' },
  { id: 23, name: '蔚蓝胸甲', qty: '1' },
];
