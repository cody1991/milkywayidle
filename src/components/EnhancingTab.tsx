import { Hammer, ShieldAlert, Sliders, ListChecks, CheckCircle2, ArrowRight } from 'lucide-react';

const ENHANCING_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '建好独立「强化」预设 + 天文台升满 Lv.6 + 换蓝强化护符 +3',
    target: '已完成',
    detail: '天文台已升至黄金停手点 Lv.6（别升 Lv.7）；强化预设已配齐神圣强化器 +10、附魔手套 +10、高级强化护符 +3、究极强化茶 + 福气茶 + 经验茶。',
  },
  {
    step: 2,
    status: 'done' as const,
    title: '已稳拿「+5 阴森披风」穿身上（正用 +1 副件免费白板蛙跳冲 +6）',
    target: '已完成 +5 保底 ✅',
    detail: '采用「双件轮流蛙跳法」：先设目标 +5 / 保护 +4 / 重复 ∞，7 次 0 保护直通拿下 +5 阴森披风锁死三套近战战力；当前用换下来的 +1 副件 + 剩余 6 件免费 +0 白板与现成精华冲 +6（成了血赚，没成也有 +5 稳稳兜底，绝不再补买精华）。',
  },
  {
    step: 3,
    status: 'next' as const,
    title: '评估暴饮之囊 (+5 → +8/+9) & 三造联动敲正期望装备',
    target: '全局放大茶/咖啡',
    detail: '喝工匠茶自产 T85/T95 热门底材，用 Enhancelator 挑正期望成品敲 +5/+7/+10 挂右一卖，吃「制作 + 强化」双份利润。',
  },
  {
    step: 4,
    status: 'todo' as const,
    title: '三造联动赚双份利润 & +12 神圣强化器合苍穹强化器',
    target: '进入高阶强化盈利区',
    detail: '喝工匠茶自产 T85/T95 热门底材敲 +5/+7/+10 挂右一卖；工具升级别裸敲苍穹，先把 +10 神圣强化器敲到 +12，再以 70% 保留合 +8/+9 苍穹强化器（单项目严守 ≤ 1/5 现金）。',
  },
];

const ENHANCELATOR_PARAMS = [
  { label: '强化等级 (Enhancing)', value: '96+（吃究极强化茶 +8）' },
  { label: '房屋天文台 (Observatory)', value: '✅ Lv.6（已达黄金停手点）' },
  { label: '强化器 (Tool)', value: '神圣强化器 +10' },
  { label: '手套 (Gloves)', value: '附魔手套 +10（只加速度，不加成功率）' },
  { label: '护符 (Charm)', value: '✅ 高级强化护符 +3' },
  { label: '袋子 (Pouch)', value: '暴饮之囊 +5' },
  { label: '饮品 (Teas)', value: '大件用究极强化茶 / 平时超级强化茶 + 福气茶 + 经验茶' },
  { label: '饰品 (Jewelry)', value: '贤者三件套 +7' },
];

export function EnhancingTab() {
  return (
    <div className="space-y-6">
      {/* Step-by-Step Enhancing Roadmap */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">强化傻瓜升级路线（SystemGP 法则 · 按 1-2-3-4 照做）</h2>
          </div>
          <span className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            强化 Lv.96+8 · 天文台 Lv.6 ✅ · +5 阴森披风已穿身上（+6 蛙跳中）
          </span>
        </div>

        <div className="space-y-2.5">
          {ENHANCING_ROADMAP.map((item) => (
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
                <span className="font-semibold text-amber-800">{item.target}</span>
              </div>
              <p className="mt-1.5 pl-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Enhancelator Params & Protection Guide */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Sliders className="h-4 w-4 text-indigo-600" /> Enhancelator 必填的 7 个真实参数
          </div>
          <p className="text-xs text-rose-700 font-medium">
            插件默认按 Lv.125 + 天文台 6 + 苍穹 +10 算成本！不改成你的真实参数一定会算错亏钱：
          </p>
          <div className="divide-y divide-slate-200/70 text-xs">
            {ENHANCELATOR_PARAMS.map((p) => (
              <div key={p.label} className="flex items-center justify-between py-2 gap-2">
                <span className="text-slate-500">{p.label}</span>
                <span className="font-semibold text-slate-900 text-right">{p.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <ListChecks className="h-4 w-4 text-amber-600" /> 保护（Protection）实操规则
          </div>
          <ol className="list-decimal pl-4 space-y-2.5">
            <li>
              <strong>看「Protect From: +X」：</strong>在 Enhancelator 选好物品和目标等级（如 +8 / +10），直接抄最低期望成本的保护起始层 <code>+X</code>。
            </li>
            <li>
              <strong>裸点 + 保护切换：</strong>低于 <code>+X</code> 全部裸点（炸了归零成本低）；达到 <code>+X</code> 后开保护（失败只降 1 级，耗 1 个保护镜或同名底材）。
            </li>
            <li>
              <strong>双件轮流蛙跳法（从 +5 起跳）：</strong>保护槽<strong>只能放 +0 白板</strong>，别把白板全点成 +2/+3！先保底点出 1 件 +5 穿身上，再拿副件（如 +1）冲 +6，成了再拿 +5 冲 +7，永远不归零。
            </li>
            <li>
              <strong>盯紧方差：</strong>过保护线冲 +10/+12 时手动点几下盯进度，不要挂一整晚不管导致连炸抽干现金流。
            </li>
          </ol>
        </div>
      </div>

      {/* Risk Rules */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
        <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-amber-950">强化 3 条保命铁律：</span>
          ① <strong>1/5 现金法则</strong>：单项目总投入绝不超过流动现金的 20%；
          ② <strong>别拿 +7→+10 可交易工具硬敲练级</strong>（成品价被 125 级大佬卷到地板价，练级请敲不可交易阴森披风，或用 Enhancelator 挑接近保本/正收益的便宜底材敲 +5/+7）；
          ③ <code>附魔手套 +10</code> 只加速度不加成功率，大敲尽量蹭社区强化 Buff 时段。
        </div>
      </div>
    </div>
  );
}
