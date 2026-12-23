import { FlaskConical, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';

const ALCHEMY_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '配好「煉金」预设（催化茶 4,840 + 超级炼金茶 + 效率茶）',
    target: '已完成',
    detail: '已换上 4,840 瓶催化茶 + 高级炼金护符 +3 + 神圣蒸馏器 +8 + 实验室 Lv.5，炼金等级只加效率不加成功率，Lv.97 现在就能直接稳赚。',
  },
  {
    step: 2,
    status: 'next' as const,
    title: '打开 MWITools 炼金利润榜，筛选「高成交 + 3M–5M+/h」点金货',
    target: '最稳零砸盘风险',
    detail: '跳过一天只成交几个的冷门虚高货，挑日成交量大、每小时净赚 3M–5M+ 的装备/箱子做点金打底，顺手把包里贴近点金价的 +0 白板装备点金清仓。',
  },
  {
    step: 3,
    status: 'todo' as const,
    title: '用 30 格挂左一买单（吃 1-tick 价差）批量跑点金冲 Lv.105+',
    target: '绝不扫右一原料',
    detail: '选 5–10 个高利润品种，用左一价（或左一 +1 tick）分批挂买单收原料；收满批量点金直接变现金，稳定现金流同时拉高炼金等级。',
  },
  {
    step: 4,
    status: 'todo' as const,
    title: '小仓位切入「多步转化链」与「分解强化精华」复利',
    target: '省 2% 税 + 联动强化',
    detail: '用包里现成的太阳石/月亮石/星光碎片与宝石做「宝石转化 → 合成太阳石 → 转化太阳石」省中间税；或收低价废强装分解强化精华供给自己敲披风。',
  },
];

const READY_ALCHEMY_MATS = [
  { name: '200+ 件 +0 白板装备', qty: '暗影皮衣31 / 重盾10 / 法杖等', use: '先查市价，贴近点金价直接点金清仓冲经验' },
  { name: '三色高阶碎片', qty: '太阳石 2,040 / 月亮石 2,891 / 星光 724', use: '多步转化链核心原料（配合 63 个转化催化剂）' },
  { name: '宝石库存', qty: '珍珠167 / 紫水晶116 / 翡翠111 / 琥珀60 / 石榴石51', use: '做「宝石转化 → 合成太阳石 → 转化太阳石」省 2% 税链' },
  { name: '炼金耗材与茶', qty: '催化茶 4,840 / 超级炼金茶 671 / 点金催化剂 243', use: '完全够直接开工，不用额外花钱买茶' },
];

export function AlchemyTab() {
  return (
    <div className="space-y-6">
      {/* Step-by-Step Alchemy Roadmap */}
      <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-purple-600" />
            <h2 className="text-base font-bold text-slate-900">炼金赚钱傻瓜路线（InabaMeguru 法则 · 按 1-2-3-4 照做）</h2>
          </div>
          <span className="rounded-md bg-purple-50 border border-purple-200 px-2.5 py-0.5 text-xs font-semibold text-purple-800">
            炼金 Lv.97+6 · 实验室 Lv.5 · 4,840 催化茶已就位
          </span>
        </div>

        <div className="space-y-2.5">
          {ALCHEMY_ROADMAP.map((item) => (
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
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
                <span className="font-semibold text-purple-800">{item.target}</span>
              </div>
              <p className="mt-1.5 pl-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Routes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs space-y-1.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 路线 A：点金（主力底仓，最稳）
          </div>
          <p>把市场价低于 NPC 回收价的装备/箱子直接点成金币，回款最快、不受市场砸盘影响，最适合先跑现金流顺带冲炼金 Lv.105+。</p>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs space-y-1.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-950">
            <TrendingUp className="h-4 w-4 text-indigo-600" /> 路线 B：多步转化链（省 2% 税）
          </div>
          <p>如「<strong>宝石转化 → 合成太阳石 → 转化太阳石</strong>」，跳过中间 2% 市场税并拉长队列。自转化实际消耗 = <code className="font-semibold text-indigo-700">数量×(1 - 成功率×自返率)</code>。</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-1.5">
          <div className="text-sm font-bold text-slate-900">路线 C：分解（联动强化）</div>
          <p>收低价强化废装拆强化精华，公式：<code className="font-semibold text-indigo-700">(1.05^推荐级×0.1+0.5)×2^(强化+1)</code>。注意先看插件期望收益，别分解市价远高于精华值的成品（如 +7 彩虹蒸馏器）。</p>
        </div>
      </div>

      {/* Ready Inventory Table */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900">你背包里现成就能用于炼金的家底</h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">库存项</th>
                <th className="px-3.5 py-2.5 font-semibold">你现有数量</th>
                <th className="px-3.5 py-2.5 font-semibold">怎么用最值</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {READY_ALCHEMY_MATS.map((m) => (
                <tr key={m.name}>
                  <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{m.name}</td>
                  <td className="px-3.5 py-2.5 text-indigo-700 font-medium">{m.qty}</td>
                  <td className="px-3.5 py-2.5 text-slate-600">{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alchemy Risk Rules */}
      <div className="rounded-2xl border border-purple-200 bg-purple-50/40 p-4 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
        <AlertTriangle className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-purple-950">炼金 2 条防亏铁律：</span>
          ① <strong>绝不市价秒扫原料</strong>（1-tick 价差定生死，必须用 30 格挂左一单）；
          ② <strong>高单价低成交转化别梭哈</strong>，按凯利比例分仓：日常用「稳健点金」打底 + 小仓位做「高利润多步转化」。
        </div>
      </div>
    </div>
  );
}
