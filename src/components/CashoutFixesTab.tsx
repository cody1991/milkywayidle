import { useState } from 'react';
import { Coins, Store, Users, Sparkles, TrendingDown, CheckCircle2, Archive, ArrowRight } from 'lucide-react';
import {
  COWBELL_PLAN,
  DUNGEON_TOKEN_PLANS,
  GUILD_DATA,
  INVENTORY_ACTIONS,
} from '../data/accountData';

const CASHOUT_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '修完 4 个账号配置 Bug + 撤压价死单 + 挂出 ~1.55B 卖单',
    detail: '锤子/锤子-吸血/远程/魔法/煉金/强化预设全部修完；4 笔压价死单已重挂；海盗/阴森/秘法商店 ~1.39B 与淘汰 +7 工具/+9 强化器已全部挂卖。',
  },
  {
    step: 2,
    status: 'done' as const,
    title: '无缝换入全服神龛榜 #13 强会「CowBeyo」并点亮全 10 个神龛',
    detail: '已进 CowBeyo（Lv.130 / 建筑 89 / 神龛 30 含稀有 5）；10/10 个人神龛全部点亮，力量(战斗)与节奏(战斗)已升至性价比停手线 Lv.2！',
  },
  {
    step: 3,
    status: 'next' as const,
    title: '按需清仓剩余咖啡 / 低级食物 / 白板装（回血 ~270M+）',
    detail: '手里已有 ~395M 现金 + 750M 待收；有空顺手卖掉 15,069 基础近战咖啡 (~31M)、低级食物 (~26M) 与 200+ 白板装（高于点金价挂卖，贴近点金价留着炼金点金）。',
  },
  {
    step: 4,
    status: 'todo' as const,
    title: '每周五早 8 点准时报名 CowBeyo 公会试炼 & 后期再补 Lv.3+ 神龛',
    detail: '神龛 Lv.3+ 信用点成本陡增，现阶段优先把资金投入 +6 阴森披风与 T95 远程水桶装，等中后期资产翻倍后再慢慢补力量/节奏 Lv.3–6。',
  },
];

export function CashoutFixesTab() {
  const [filter, setFilter] = useState<'all' | 'sell' | 'use' | 'keep'>('all');
  const filtered = INVENTORY_ACTIONS.filter((item) => (filter === 'all' ? true : item.action === filter));

  return (
    <div className="space-y-6">
      {/* Step-by-Step Cashout & Guild Roadmap */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">变现 & 公会神龛傻瓜路线（按 1-2-3-4 照做）</h2>
          </div>
          <span className="text-xs font-medium text-emerald-800">CowBeyo #13 · 全 10 神龛点亮 · 力量/节奏战斗 Lv.2</span>
        </div>
        <div className="space-y-2.5">
          {CASHOUT_ROADMAP.map((item) => (
            <div
              key={item.step}
              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                item.status === 'done'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : item.status === 'next'
                  ? 'border-indigo-300 bg-indigo-50/40 ring-1 ring-indigo-100'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                    item.status === 'done'
                      ? 'bg-emerald-600 text-white'
                      : item.status === 'next'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-white'
                  }`}
                >
                  {item.step}
                </span>
                <span className="text-sm font-bold text-slate-900">{item.title}</span>
                {item.status === 'done' && (
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" /> 已完成
                  </span>
                )}
                {item.status === 'next' && (
                  <span className="inline-flex items-center gap-1 rounded bg-indigo-600 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    <ArrowRight className="h-3 w-3" /> 下一步
                  </span>
                )}
              </div>
              <p className="mt-1.5 pl-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Guild & Shrine Status */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">公会 & 神龛状态（{GUILD_DATA.name} Lv.{GUILD_DATA.level}）</h2>
          </div>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            ✅ 10/10 神龛全点亮（力量/节奏战斗 Lv.2）· 剩余 ~51K 代币
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-semibold text-slate-900">个人神龛现阶段已达性价比停手线</div>
            <p>
              全部 10 项神龛均已点亮（含新解锁的 <strong>稀有神龛 Lv.1</strong>），<strong>力量(战斗) 2/7</strong>、<strong>节奏(战斗) 2/6</strong>。
              Lv.3 起信用点成本暴涨，后续想升时一律看插件「兑换最优推荐」排第一的换，当前优先把钱留给阴森披风与远程水桶！
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-1.5">
            <div className="text-sm font-semibold text-emerald-950">✅ 新公会 CowBeyo（全服神龛榜 #13）</div>
            <p>
              {GUILD_DATA.members} 人，{GUILD_DATA.buildingsSummary}，<strong>6 项每周试炼全员打满（~11,700+ 点/周）</strong>。
              记得下周五早 8 点重置后准时报名参加试炼白领每周公会代币！
            </p>
          </div>
        </div>
      </div>

      {/* Inventory Sell / Use / Keep */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">背包资产「卖 / 用 / 留」清单</h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: '全部' },
              { id: 'sell', label: '建议卖出' },
              { id: 'use', label: '陆续用掉' },
              { id: 'keep', label: '保留自用' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as typeof filter)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  filter === btn.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((item, idx) => {
            const badge =
              item.action === 'sell'
                ? { text: '建议卖出', cls: 'bg-rose-50 text-rose-700 border-rose-200', icon: TrendingDown }
                : item.action === 'use'
                ? { text: '陆续用掉', cls: 'bg-sky-50 text-sky-700 border-sky-200', icon: CheckCircle2 }
                : { text: '保留自用', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: Archive };
            const Icon = badge.icon;

            return (
              <div key={idx} className="py-3 first:pt-1 last:pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${badge.cls}`}>
                      <Icon className="h-3 w-3" />
                      {badge.text}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                    <span className="text-xs text-slate-400">({item.qty})</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-amber-700">{item.estValue}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.reason}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reference: Dungeon Shop Ratios + Cowbell Plan */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">地下城商店最优兑换参考（本期 ~1.39B 已全部兑换挂牌 ✅）</h3>
            </div>
            <span className="text-xs text-rose-600 font-medium">避坑：永远别换精华</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-3 py-2 font-semibold">商店</th>
                  <th className="px-3 py-2 font-semibold">最优兑换物</th>
                  <th className="px-3 py-2 font-semibold">金币/币</th>
                  <th className="px-3 py-2 font-semibold">避坑提示</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DUNGEON_TOKEN_PLANS.map((row) => (
                  <tr key={row.dungeon}>
                    <td className="px-3 py-2 font-semibold text-slate-900 whitespace-nowrap">{row.dungeon}</td>
                    <td className="px-3 py-2 font-semibold text-emerald-700">{row.bestItem}</td>
                    <td className="px-3 py-2 font-mono text-slate-700 whitespace-nowrap">{row.goldPerToken}</td>
                    <td className="px-3 py-2 text-slate-500">{row.avoidNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Coins className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900">牛铃分配记录</h3>
          </div>
          <div className="space-y-2.5">
            {COWBELL_PLAN.map((c, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">{c.item}</span>
                  <span className="font-mono font-semibold text-amber-700">{c.cost}</span>
                </div>
                <p className="mt-1 text-slate-600">{c.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
