import { FlaskConical, Hammer, AlertTriangle, CheckCircle2, ShieldAlert, TrendingUp } from 'lucide-react';

export function CraftMoneyTab() {
  return (
    <div className="space-y-6">
      {/* Top Side-by-Side Snapshot */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Hammer className="h-5 w-5 text-amber-600" />
              <h2 className="text-base font-bold text-slate-900">你的强化现状（Lv.95+6 · 93.7%）</h2>
            </div>
            <span className="rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-800">
              底子很好，差 2 块拼图
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div><span className="font-semibold text-emerald-700">已有优势：</span>神圣强化器 +10、附魔手套 +10、568 超级强化茶、5,629 福气茶、143 保护碎片、三造全部超 93 级（110/108/102）。</div>
            <div><span className="font-semibold text-rose-700">当前短板：</span>天文台仅 Lv.3（缺成功率）、强化护符仅「基础 +0」、没有独立强化预设。</div>
          </div>
        </div>

        <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-purple-600" />
              <h2 className="text-base font-bold text-slate-900">你的炼金现状（Lv.97+6 · 42.8%）</h2>
            </div>
            <span className="rounded-md bg-purple-50 border border-purple-200 px-2 py-0.5 text-xs font-semibold text-purple-800">
              装上催化茶立刻印钞
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div><span className="font-semibold text-emerald-700">已有优势：</span>实验室 Lv.5、神圣蒸馏器 +8、高级炼金护符 +3、4,840 催化茶、671 超级炼金茶、243 点金催化剂、63 转化催化剂。</div>
            <div><span className="font-semibold text-rose-700">当前短板：</span>「煉金」预设漏装催化茶（还在喝经验茶），且错戴了只加强化的附魔手套 +10。</div>
          </div>
        </div>
      </div>

      {/* PART 1: ENHANCING */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">一、强化（Enhancing）起飞路线 · SystemGP 数学法则</h2>
          </div>
          <span className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-2.5 py-1">
            核心差异：强化每 +1 级 = +0.05% 乘法成功率，等级直接决定盈亏！
          </span>
        </div>

        {/* Enhancing Step 1: Pre-flight */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">开工前必做 4 件事（缺一不可）</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs text-slate-700">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="font-bold text-slate-900 mb-1">1. 先把房屋「天文台」从 Lv.3 升到 Lv.5–6</div>
              <p className="text-slate-600 leading-relaxed">每级天文台提供 <strong>+0.05% 乘法成功率 + 1% 速度</strong>，大敲之前先升天文台是最划算的永久投资。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="font-bold text-slate-900 mb-1">2. 建独立「强化」预设 + 换掉基础护符</div>
              <p className="text-slate-600 leading-relaxed">穿 <strong>神圣强化器 +10 + 附魔手套 +10 + 暴饮之囊 +5 + 贤者三件套 +7</strong>；把「基础强化护符 +0」换成高级/专家强化护符加速冲级。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="font-bold text-slate-900 mb-1">3. 固定喝茶三件套</div>
              <p className="text-slate-600 leading-relaxed"><strong>超级强化茶（568瓶）+ 福气茶（5,629瓶）+ 效率茶</strong>（纯冲级可把效率换经验茶）。优先挑社区「强化/效率 Buff」时段大敲。</p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3.5">
              <div className="font-bold text-rose-900 mb-1">4. Enhancelator 必须填你自己的真实参数！</div>
              <p className="text-slate-600 leading-relaxed">插件默认按「Lv.125 + 天文台 6 + 苍穹 +10」算成本，不改参数直接照抄一定会把负收益项目当成正收益敲亏！</p>
            </div>
          </div>
        </div>

        {/* Enhancing Step 2: Ladder */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">实战进阶三步走（从自用到赚钱）</h3>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-1.5">
              <div className="text-sm font-bold text-indigo-950">第一战：自敲 16 件「阴森披风」</div>
              <p>阴森披风<strong>不可交易 + 吃 5× 倍率</strong>，你包里现成有 16 件 +0。用 Enhancelator 查最低期望保护起手层数（通常裸点到 +4/+5 再开保护），一口气冲到 <strong>+8/+10</strong>，既提战又顺手冲强化等级。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">第二战：三造联动赚双份差价</div>
              <p>你奶酪锻造(110)/制作(108)/缝纫(102)全超 93 级！用<strong>工匠茶</strong>自产 +0 T95 热门底材，挑 Enhancelator 正期望的装备敲到 <strong>+5 / +7 / +10</strong> 挂右一卖，同时吃「制作 + 强化」双份利润。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">第三战：工具升级省钱捷径</div>
              <p>不要直接裸敲苍穹强化器！先把 <strong>+10 神圣强化器</strong> 敲到 <strong>+12</strong>，再以 <strong>70% 保留</strong>合成为 <strong>+8/+9 苍穹强化器</strong>（60%出+8 / 40%出+9），比直敲省巨款。</p>
            </div>
          </div>
        </div>

        {/* Enhancing Risk Rules */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs text-slate-700 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-950">保命风控铁律：</span>
              单次强化项目总预算绝不超过流动现金的 <strong>1/5（20%）</strong>；利润务必按 <code className="font-semibold text-indigo-700">(卖价×0.98 - 总成本)/小时</code> 扣除 2% 税；附魔手套只加速度不加成功率；地图掉落底材比镜子便宜时直接拿底材当保护。
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: ALCHEMY */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-bold text-slate-900">二、炼金（Alchemy）起飞路线 · InabaMeguru 进阶法则</h2>
          </div>
          <span className="text-xs font-medium text-purple-800 bg-purple-50 border border-purple-200 rounded-md px-2.5 py-1">
            核心差异：炼金等级只加效率不加成功率，97 级现在就能稳定赚钱！
          </span>
        </div>

        {/* Alchemy Pre-flight */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs text-slate-600">
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3.5">
            <div className="font-bold text-rose-900 mb-1">1. 立刻修「煉金」预设喝茶</div>
            <p>把经验茶换成你包里的 <strong>4,840 瓶催化茶</strong>！标准赚钱喝茶：<strong>超级炼金茶 + 催化茶 + 效率茶</strong>。顺手拿下无用的附魔手套 +10。</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="font-bold text-slate-900 mb-1">2. 工具已达标，别乱花钱</div>
            <p>你已有 <strong>神圣蒸馏器 +8 + 高级炼金护符 +3 + 实验室 Lv.5</strong>，足够起飞；包里多余的 +7 蒸馏器直接卖掉回血。</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="font-bold text-slate-900 mb-1">3. 必备实时选品工具</div>
            <p>用 <strong>mooket + MWIAlchemyCalc</strong>（或 MWITools 炼金榜）按实时每小时净利润挑项目，不要死记某一个固定物品。</p>
          </div>
        </div>

        {/* Alchemy 3 Routes */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">三大炼金路线怎么选？（按稳定性排序）</h3>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 路线 A：点金（最稳印钞）
              </div>
              <p><strong>第一步：</strong>先把包里 200+ 件市价贴近回收价的 +0 白板装备点金清仓冲等级。</p>
              <p><strong>日常跑法：</strong>用 30 格市场位挂「左一买单」收利润榜前排的高成交装备/箱子，点金直接出金币，零卖单风险、回款最快。</p>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-950">
                <TrendingUp className="h-4 w-4 text-indigo-600" /> 路线 B：多步转化链（省 2% 税）
              </div>
              <p>把单一转化连成多步链（如<strong>宝石转化 → 合成太阳石 → 转化太阳石</strong>），跳过中间 2% 市场税并拉长挂机时间。你包里现成有 2,040 太阳石碎片 + 2,891 月亮石碎片 + 724 星光碎片！</p>
              <p>自转化实际消耗 = <code className="font-semibold text-indigo-700">数量×(1 - 成功率×自返率)</code>。</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">路线 C：分解（联动强化）</div>
              <p>收市场低价强化废装拆解成强化精华，公式：<code className="font-semibold text-indigo-700">(1.05^推荐级×0.1+0.5)×2^(强化+1)</code>。</p>
              <p>拆出的强化精华既能卖差价，也能直接供给你自己敲阴森披风和 T95 装备。</p>
            </div>
          </div>
        </div>

        {/* Alchemy Risk Rules */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-900">炼金赚钱 2 条死规矩：</span>
            ① <strong>必须挂限价单（左一收、右一出）</strong>，1-tick 价差能决定一单是赚是亏；② <strong>按凯利比例控仓</strong>，低成交高单价转化方差很大，日常用「稳健点金」打底 + 小仓位做「高收益转化」。
          </div>
        </div>
      </div>
    </div>
  );
}
