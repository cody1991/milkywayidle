import { FlaskConical, Hammer, AlertTriangle, CheckCircle2, ShieldAlert, TrendingUp, Sliders, ListChecks, ArrowRight } from 'lucide-react';

const CRAFT_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '配齐独立「强化」与「煉金」预设 + 天文台升至 Lv.4',
    detail: '强化预设已配好神圣强化器 +10 / 附魔手套 +10 / 超级强化茶 + 福气茶 + 经验茶；煉金预设已装上 4,840 瓶催化茶；天文台已从 Lv.3 升到 Lv.4。',
  },
  {
    step: 2,
    status: 'next' as const,
    title: '等市场回款，把天文台补升到 Lv.6 + 换高阶强化护符',
    detail: '市场卖单回款后点「加入购物清单」直接买材料秒升 Lv.5 (25M) → Lv.6 (50M，黄金停手线，别升 Lv.7)，同时把「基础强化护符 +0」换成高级/专家强化护符。',
  },
  {
    step: 3,
    status: 'todo' as const,
    title: '自敲 16 件「阴森披风」冲 +8/+10 + 启动日常点金现金流',
    detail: '用 Enhancelator 填真实参数（Lv.95+ / 天文台 6 / 神圣 +10）看保护起始层，拿包里 16 件免费 +0 阴森披风自敲；炼金日常用 30 格挂左一单做稳健点金冲 Lv.105+。',
  },
  {
    step: 4,
    status: 'todo' as const,
    title: '三造联动敲正期望装备赚钱 & +12 神圣合苍穹强化器',
    detail: '喝工匠茶自产热门底材敲 +5/+7/+10 挂右一卖；后续先把 +10 神圣强化器敲到 +12，再以 70% 保留合 +8/+9 苍穹强化器（单项目严守 ≤ 1/5 现金）。',
  },
];

const ENHANCELATOR_PARAMS = [
  { label: '强化等级 (Enhancing)', value: '95（93.7%，马上 96）' },
  { label: '房屋天文台 (Observatory)', value: '当前 4 → 务必先补到 6' },
  { label: '强化器 (Tool)', value: '神圣强化器 +10' },
  { label: '手套 (Gloves)', value: '附魔手套 +10（只加速度）' },
  { label: '袋子 (Pouch)', value: '暴饮之囊 +5' },
  { label: '饮品 (Teas)', value: '超级强化茶 + 福气茶 + 经验茶（强化不喝效率茶）' },
  { label: '饰品 (Jewelry)', value: '贤者三件套 +7' },
];

const READY_ALCHEMY_MATS = [
  { name: '200+ 件 +0 白板装备', qty: '暗影皮衣31 / 重盾10 / 彩虹壶17 / 法杖等', use: '优先点金清仓（先查市价，贴近点金价直接点金冲经验）' },
  { name: '三色高阶碎片', qty: '太阳石 2,040 / 月亮石 2,891 / 星光 724', use: '多步转化链核心原料（配合 63 个转化催化剂）' },
  { name: '宝石库存', qty: '珍珠167 / 紫水晶116 / 翡翠111 / 琥珀60 / 石榴石51', use: '做「宝石转化 → 合成太阳石 → 转化太阳石」省 2% 税链' },
  { name: '炼金耗材与茶', qty: '催化茶 4,840 / 超级炼金茶 671 / 点金催化剂 243', use: '完全够直接开工，不用额外花钱买茶' },
];

export function CraftMoneyTab() {
  return (
    <div className="space-y-6">
      {/* Step-by-Step Enhancing & Alchemy Roadmap */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">强化 & 炼金傻瓜提升路线（按 1-2-3-4 照做）</h2>
          </div>
          <span className="text-xs font-medium text-amber-800">强化 Lv.95 · 炼金 Lv.97 · 天文台 Lv.4</span>
        </div>
        <div className="space-y-2.5">
          {CRAFT_ROADMAP.map((item) => (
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

      {/* Top Side-by-Side Snapshot */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Hammer className="h-5 w-5 text-amber-600" />
              <h2 className="text-base font-bold text-slate-900">你的强化现状（Lv.95+6 · 93.7%）</h2>
            </div>
            <span className="rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-800">
              天文台 Lv.4 → 补到 Lv.6 再敲
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div><span className="font-semibold text-emerald-700">已有优势：</span>独立强化预设已建好、神圣强化器 +10、附魔手套 +10、568 超级强化茶、5,629 福气茶、143 保护碎片、16 件 +0 阴森披风、三造全超 93 级。</div>
            <div><span className="font-semibold text-rose-700">当前待补：</span>天文台还差 Lv.5→6 两级（每级 +0.05% 乘法成功率）、强化护符仍是「基础 +0」。</div>
          </div>
        </div>

        <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-purple-600" />
              <h2 className="text-base font-bold text-slate-900">你的炼金现状（Lv.97+6 · 42.8%）</h2>
            </div>
            <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-semibold text-emerald-800">
              ✅ 催化茶已装好，随时开工
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div><span className="font-semibold text-emerald-700">已有优势：</span>实验室 Lv.5、神圣蒸馏器 +8、高级炼金护符 +3、4,840 催化茶（已入预设）、671 超级炼金茶、243 点金催化剂、63 转化催化剂。</div>
            <div><span className="font-semibold text-indigo-700">下一步：</span>用 30 格挂左一买单跑「点金打底 + 碎片/宝石多步转化链」，稳赚现金顺便冲炼金 Lv.105+。</div>
          </div>
        </div>
      </div>

      {/* PART 1: ENHANCING */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">一、强化（Enhancing）手把手实操指南 · SystemGP 法则</h2>
          </div>
          <span className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-2.5 py-1">
            核心：每 +1 强化级 / 每级天文台 = +0.05% 乘法成功率，等级决定盈亏！
          </span>
        </div>

        {/* Exact Enhancelator Parameter Table */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <Sliders className="h-4 w-4 text-indigo-600" /> 1. 打开 Enhancelator，直接照填你这 7 个真实参数
            </div>
            <p className="text-xs text-rose-700 font-medium">
              插件默认按 Lv.125 + 天文台 6 + 苍穹 +10 算成本！不改成下面你的真实数据一定会算错亏钱：
            </p>
            <div className="divide-y divide-slate-200/70 text-xs">
              {ENHANCELATOR_PARAMS.map((p) => (
                <div key={p.label} className="flex items-center justify-between py-1.5 gap-2">
                  <span className="text-slate-500">{p.label}</span>
                  <span className="font-semibold text-slate-900 text-right">{p.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <ListChecks className="h-4 w-4 text-amber-600" /> 2. 保护（Protection）到底怎么设？
            </div>
            <ol className="list-decimal pl-4 space-y-2">
              <li>
                <strong>看「Protect From: +X」：</strong>在 Enhancelator 里选定物品与目标强化等级（如 +8 / +10），工具会自动算出最低期望成本的保护起始层数 <code>+X</code>。
              </li>
              <li>
                <strong>执行规则：</strong>低于 <code>+X</code> 全部<strong>裸点</strong>（炸了归零成本低）；达到 <code>+X</code> 后开启保护（失败只降 1 级，消耗 1 个保护石或同名底材）。
              </li>
              <li>
                <strong>保护用镜子还是同名底材？</strong>谁便宜用谁！你包里 <strong>16 件 +0 阴森披风</strong> 不可交易、来源免费，直接拿同名底材当保护，完全不用花钱买保护镜！
              </li>
              <li>
                <strong>高阶防暴毙习惯：</strong>过保护线冲 +10/+12 时尽量手动点几下盯方差，不要挂一整晚不管导致现金流被连炸抽干。
              </li>
            </ol>
          </div>
        </div>

        {/* Enhancing 3-Stage Ladder */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">3. 具体敲什么？（三阶段实操路线）</h3>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-1.5">
              <div className="text-sm font-bold text-indigo-950">阶段 1（立刻自用 + 冲级）</div>
              <p>先花钱把<strong>天文台 Lv.3 → Lv.5/6</strong>，换掉「基础强化护符 +0」买个高级/专家强化护符。</p>
              <p>然后拿包里 <strong>16 件 +0 阴森披风</strong>（裸点到 +4/+5 再开保护）自敲冲 <strong>+8 / +10</strong>，再对比市集决定自敲或直买 <strong>暴饮之囊 +8/+9</strong>。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">阶段 2（95→105+ 三造联动赚钱）</div>
              <p>你奶酪锻造(110)/制作(108)/缝纫(102)全超 93 级！喝<strong>工匠茶</strong>自产 +0 T85/T95 热门底材（如渡渡驼护手、掠夺者头盔、克拉肯、锚定/怒涛等）。</p>
              <p>在 Enhancelator 挑正期望成品敲到 <strong>+5 / +7 / +10</strong> 挂右一卖，吃「制作 + 强化」双份利润。</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">阶段 3（升级苍穹强化器）</div>
              <p>别直接裸敲苍穹！先把 <strong>+10 神圣强化器</strong> 敲到 <strong>+12</strong>，再以 <strong>70% 保留</strong>合成为 <strong>+8/+9 苍穹强化器</strong>（60%出+8 / 40%出+9），省巨款。</p>
              <p>配合天文台 Lv.6 + 苍穹强化器，即可稳定进入高阶 +10/+12 利润区间。</p>
            </div>
          </div>
        </div>

        {/* Enhancing Risk Rules */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs text-slate-700 flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-950">强化 3 条保命铁律：</span>
            ① <strong>1/5 现金法则</strong>：单项目总投入绝不超过流动现金的 20%；
            ② <strong>别拿 +7→+10 可交易工具硬敲练级</strong>（成品价被 125 级大佬卷到地板价，练级请敲不可交易阴森披风，或用 Enhancelator 选接近保本/正收益的便宜底材敲 +5/+7）；
            ③ <code>附魔手套 +10</code> 只加速度不加成功率，尽量等社区强化 Buff 时段大敲。
          </div>
        </div>
      </div>

      {/* PART 2: ALCHEMY */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-bold text-slate-900">二、炼金（Alchemy）手把手实操指南 · InabaMeguru 法则</h2>
          </div>
          <span className="text-xs font-medium text-purple-800 bg-purple-50 border border-purple-200 rounded-md px-2.5 py-1">
            核心：炼金等级只加效率不加成功率，97 级装上催化茶现在就能稳赚！
          </span>
        </div>

        {/* 5-Step Daily Workflow */}
        <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-2.5 text-xs text-slate-700 leading-relaxed">
          <div className="text-sm font-bold text-purple-950">每天 5 分钟炼金印钞标准流程（直接照做）</div>
          <ol className="list-decimal pl-4 space-y-1.5">
            <li><strong>改好预设：</strong>打开「煉金」预设，拿下无用的附魔手套 +10，<strong>立刻把经验茶换成包里的 4,840 瓶「催化茶」</strong> → 固定喝 <strong>超级炼金茶 + 催化茶 + 效率茶</strong>（工具神圣蒸馏器 +8、高级炼金护符 +3、实验室 Lv.5 已达标，先不用花大钱买炼金衣）。</li>
            <li><strong>打开选品榜：</strong>打开 <strong>MWITools 炼金利润榜</strong>（或 <code>mooket + MWIAlchemyCalc</code>），确认已加载你的真实装备和茶 Buff，按「每小时净利润」从高到低排序。</li>
            <li><strong>筛选原则（避开假高利润）：</strong>优先选 <strong>每小时净赚 3M–5M+</strong> 且 <strong>日成交量高</strong> 的装备/箱子/碎片，跳过那种一天只成交 2 个的虚高冷门货。</li>
            <li><strong>挂满 30 格左一买单：</strong>千万别直接扫右一！选 5–10 个高利润品种，用<strong>左一价（或左一 +1 tick）</strong>分批挂买单，吃满 1-tick 价差。</li>
            <li><strong>收货批量炼金：</strong>点金直接出金币（零卖单风险）；转化/分解产物按<strong>右一价</strong>分批挂回市场，循环复利。</li>
          </ol>
        </div>

        {/* 3 Routes */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 路线 A：点金（主力底仓，最稳）
            </div>
            <p>把市场价低于 NPC 回收价的装备/箱子直接点成金币，回款最快、不受市场砸盘影响，最适合你现在先跑现金流顺带冲炼金 105+。</p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-950">
              <TrendingUp className="h-4 w-4 text-indigo-600" /> 路线 B：多步转化链（省 2% 税）
            </div>
            <p>如「<strong>宝石转化 → 合成太阳石 → 转化太阳石</strong>」，跳过中间 2% 市场税并拉长队列。自转化实际消耗 = <code className="font-semibold text-indigo-700">数量×(1 - 成功率×自返率)</code>。</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">路线 C：分解（联动你的强化）</div>
            <p>收低价强化废装拆强化精华，公式：<code className="font-semibold text-indigo-700">(1.05^推荐级×0.1+0.5)×2^(强化+1)</code>。产出的精华可直接拿去敲你的阴森披风。</p>
          </div>
        </div>

        {/* Ready Inventory Table for Alchemy */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2">你背包里现在就能直接用于炼金的现成家底</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">库存项</th>
                  <th className="px-3.5 py-2 font-semibold">你现有数量</th>
                  <th className="px-3.5 py-2 font-semibold">怎么用最值</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {READY_ALCHEMY_MATS.map((m) => (
                  <tr key={m.name}>
                    <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">{m.name}</td>
                    <td className="px-3.5 py-2 text-indigo-700 font-medium">{m.qty}</td>
                    <td className="px-3.5 py-2 text-slate-600">{m.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alchemy Risk Rules */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-900">炼金 2 条防亏铁律：</span>
            ① <strong>绝不市价秒扫原料</strong>（1-tick 价差定生死，必须用 30 格挂左一单）；
            ② <strong>高单价低成交转化别梭哈</strong>，按凯利比例分仓：日常用「稳健点金」打底 + 小仓位做「高利润多步转化」。
          </div>
        </div>
      </div>
    </div>
  );
}
