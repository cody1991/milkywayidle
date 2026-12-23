import { useState } from 'react';
import { AlertTriangle, Coins, Store, Users, Sparkles, TrendingDown, CheckCircle2, Archive, ArrowRight } from 'lucide-react';
import {
  COWBELL_PLAN,
  DUNGEON_TOKEN_PLANS,
  GUILD_DATA,
  INVENTORY_ACTIONS,
  STALE_MARKET_ORDERS,
} from '../data/accountData';

const CASHOUT_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '修完 4 个账号配置 Bug + 挂出 ~1.55B 地下城代币与淘汰工具',
    detail: '锤子/远程/魔法/煉金/强化预设全部修完；海盗/阴森/秘法商店 ~1.39B 与淘汰 +7 工具/+9 强化器已全部挂卖，坐等回款。',
  },
  {
    step: 2,
    status: 'done' as const,
    title: '兑换 7 色公会信用点，点亮全部 8 个已解锁个人神龛至 Lv.1',
    detail: '力量/节奏/精神/学者（战斗 & 生活共 8 个）已全升 Lv.1，永久绑定你的角色（换公会也不会掉）。',
  },
  {
    step: 3,
    status: 'next' as const,
    title: '卖单回款后拉高个人神龛 + 清仓剩余咖啡/低级食物/白板装',
    detail: '优先按插件「兑换最优推荐」补信用点，把「力量神龛(8) → 节奏神龛(8)」往 Lv.4–8 拉；顺手卖掉 15,069 基础近战咖啡 (~31M)、低级食物 (~26M) 与白板装。',
  },
  {
    step: 4,
    status: 'todo' as const,
    title: '评估换高活跃、已开「稀有神龛」的一线公会',
    detail: '当前公会 20/23 建筑 Lv.0 且稀有神龛未解锁；若不是熟人养老，换强公会可立刻解锁稀有神龛并吃满高阶建筑与试炼奖励。',
  },
];

const ACCOUNT_BUGS = [
  {
    title: '「锤子」技能顺序错误 + 无血量/蓝量保护',
    detail: '「粉碎冲击」排在 2 号位（「狂暴」「狂速」「精确」之前），且条件为「敌人HP>=1」，会抢先放技能卡掉 Buff 续杯并打 1 血残血怪 → 立刻移到 5 号位并加血量%/蓝量下限。',
  },
  {
    title: '单刷高压图食物配置不合理（1 血 2 蓝易猝死）+ 究极近战咖啡仅剩 100 瓶',
    detail: '5 Buff 吸血锤子蓝耗极低，地狱 2 暴毙缺的是瞬回血而非 2 瓶蓝食 → 立刻改成「太空莓蛋糕(>=350) + 太空莓甜甜圈(>=600) + 火龙果酸奶(>=300)」，并补足究极近战咖啡。',
  },
  {
    title: '「煉金」预设漏装 4,840 瓶催化茶',
    detail: '背包囤了 4,840 瓶催化茶 + 26 瓶究极炼金茶，但煉金预设里喝的是经验茶；且目前挂采摘时仍戴着高级炼金护符 +3。',
  },
  {
    title: '三个战斗预设护符槽全空（白丢经验倍率 & 经验分流低效）',
    detail: '护符不加直接攻防，但提供高额「% 经验加成」并把 70% 经验定向给对应技能。空着既亏总经验，又把大量经验均分给优先级最低的耐力/智力——想水桶应轮流戴对应护符（当前最优先攻击护符）。',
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
          <span className="text-xs font-medium text-emerald-800">市场挂单 ~1.55B · 8 个神龛已 Lv.1</span>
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

      {/* Section 1: Immediate Account Bugs */}
      <div className="rounded-2xl border border-rose-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="h-5 w-5 text-rose-500" />
          <h2 className="text-base font-bold text-slate-900">4 个实锤配置 Bug（5 分钟零成本修完）</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ACCOUNT_BUGS.map((b, i) => (
            <div key={i} className="rounded-xl border border-rose-100 bg-rose-50/40 p-3.5">
              <div className="text-sm font-semibold text-rose-950">{b.title}</div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{b.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Guild & Shrine Diagnosis (Concise, no useless trackers!) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">公会 & 神龛诊断（{GUILD_DATA.name} Lv.{GUILD_DATA.level}）</h2>
          </div>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            ✅ 8 项已解锁神龛均 Lv.1 · 剩余 ~53K 代币待继续拉满
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-semibold text-slate-900">第一步：立刻点亮个人神龛（永久绑定角色，换公会不丢！）</div>
            <p>
              路径：<strong>公会 → 商店 → 公会信用点</strong>（点开色块直接看插件「兑换最优推荐」）。
              🟢 绿捐<code>虚空茶叶</code>、⚪ 白捐<code>福气/催化茶</code>、🔵 蓝捐<code>魔像/地狱精华</code>、⚪ 银捐<code>太阳石碎片</code>；
              卖单收款后再买 🟤 <code>探路者磁石</code>、🔴 <code>高级护符+0</code>、🟣 <code>红厨师帽+0</code>，优先拉满
              <span className="font-semibold text-indigo-700"> 力量(8) → 节奏(8)</span> → 精神(4) / 学者(4)。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-semibold text-slate-900">第二步：评估是否换公会</div>
            <p>
              现状：{GUILD_DATA.members} 人（{GUILD_DATA.deadAccounts}），{GUILD_DATA.buildingsSummary}，<strong>稀有神龛 Lv.0 未开</strong>。
              且你是官员无法花掉公会现有的 5,033 点数。如果不是熟人养老，建议换去高活跃、神龛上限高（含稀有神龛）且建筑齐全的一线公会。
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Dungeon Token Cashout Table */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">地下城 & 任务商店精准变现表（立刻套现 ~1.39B）</h2>
          </div>
          <span className="text-xs font-medium text-rose-600">避坑：千万别换精华（血亏 30%–80%）</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">商店</th>
                <th className="px-3.5 py-2.5 font-semibold">持有代币</th>
                <th className="px-3.5 py-2.5 font-semibold">最高金币比兑换物</th>
                <th className="px-3.5 py-2.5 font-semibold">金币/币</th>
                <th className="px-3.5 py-2.5 font-semibold">预计变现</th>
                <th className="px-3.5 py-2.5 font-semibold">避坑提示</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DUNGEON_TOKEN_PLANS.map((row) => (
                <tr key={row.dungeon} className="hover:bg-slate-50/70">
                  <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{row.dungeon}</td>
                  <td className="px-3.5 py-2.5 font-mono text-indigo-700 whitespace-nowrap">{row.tokens}</td>
                  <td className="px-3.5 py-2.5 font-semibold text-emerald-700">{row.bestItem}</td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-700 whitespace-nowrap">{row.goldPerToken}</td>
                  <td className="px-3.5 py-2.5 font-mono font-bold text-amber-700 whitespace-nowrap">{row.estValue}</td>
                  <td className="px-3.5 py-2.5 text-slate-500">{row.avoidNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 4: Cowbells + Stale Orders */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Coins className="h-4 w-4 text-amber-500" />
            <h3 className="text-base font-bold text-slate-900">1,752 牛铃最优分配方案</h3>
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

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-slate-900">市场 5 笔压价死单（建议撤单重挂）</h3>
            <span className="text-xs text-slate-500">挂单格 5/30</span>
          </div>
          <div className="divide-y divide-slate-100">
            {STALE_MARKET_ORDERS.map((o) => (
              <div key={o.item} className="flex items-center justify-between py-2 text-xs">
                <div>
                  <span className="font-semibold text-slate-900">{o.item}</span>
                  <span className="ml-1.5 text-slate-400">({o.qty}, {o.age})</span>
                  <div className="text-[11px] text-slate-500">挂 {o.listedPrice} · 现右一 {o.currentAsk}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-slate-900">{o.netValue}</div>
                  <div className="text-[11px] font-medium text-rose-600">{o.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 5: Inventory Sell / Use / Keep */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">背包资产「卖 / 用 / 留」清单（释放 2B+ 现金）</h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: '全部' },
              { id: 'sell', label: '建议卖出' },
              { id: 'use', label: '立刻用掉' },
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
                ? { text: '立刻用掉', cls: 'bg-sky-50 text-sky-700 border-sky-200', icon: CheckCircle2 }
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
    </div>
  );
}
