import { FlaskConical, Hammer, Swords, Home } from 'lucide-react';

export function PlaybookTab() {
  return (
    <div className="space-y-6">
      {/* Section 1: Alchemy Playbook (InabaMeguru) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-purple-600" />
            <h2 className="text-base font-bold text-slate-900">炼金进阶指南（InabaMeguru 法则 · 你的现状：Lv.97+6 · 实验室 Lv.5）</h2>
          </div>
          <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
            先给「煉金」预设装上包里 4,840 瓶催化茶！
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">1. 点金 & 挂单价差（最稳印钞）</div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>用 <strong>mooket + MWIAlchemyCalc</strong> 按实时每小时净利润挑项目，不要死记单一物品。</li>
              <li>用足 <strong>30 格市场挂单</strong>（买单左一收、卖单右一出），1-tick 价差极大影响利润率。</li>
              <li>包里 200+ 件 +0 白板掉落/制作装，市价贴近点金价的直接点金清仓冲等级。</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">2. 多步转化链 & 省 2% 税</div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li><strong>多步链省税：</strong>如「宝石转化 → 合成太阳石 → 转化太阳石」，跳过中间 2% 市场税并拉长挂机队列。</li>
              <li>自转化实际消耗 = <code className="text-indigo-700 font-semibold">数量 × (1 - 成功率 × 自返概率)</code>。</li>
              <li>赚钱炼金必喝：<strong>超级炼金茶 + 催化茶 + 效率茶</strong>（换下经验茶）。</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">3. 凯利仓位 & 分解公式</div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>低成交高单价转化方差极大，按凯利比例控单次投入，资金溢出后切更高增长项目。</li>
              <li>分解强化精华公式：<code className="text-indigo-700 font-semibold">(1.05^推荐级 × 0.1 + 0.5) × 2^(强化+1)</code>，收低价强化废装赚精华差价。</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 2: Enhancing Playbook (SystemGP) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">强化数学指南（SystemGP 法则 · 你的现状：Lv.95+6 · 神圣强化器 +10）</h2>
          </div>
          <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
            大敲前先升天文台 (Lv.3→5+) + 换掉基础强化护符 +0
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">成功率数学 & 强化器最优路线</div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li><strong>等级决定盈亏翻转：</strong>每 +1 强化等级 / 每级天文台各加 <strong>+0.05% 乘法成功率</strong>。</li>
              <li><strong>强化器路线：</strong><code>+10 神圣</code> → <code>+12 神圣</code> → 以 <strong>70% 保留</strong>合 <code>+8/+9 苍穹强化器</code>（比裸敲苍穹省巨款）。</li>
              <li><strong>避坑：</strong><code>附魔手套 +10</code> 与强化上下装<strong>只加速度不加成功率</strong>；Enhancelator 务必填入你自己的真实等级/房屋/工具参数。</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
            <div className="text-sm font-bold text-slate-900">1/5 现金风控 & 三造联动</div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li><strong>1/5 现金法则：</strong>单个强化项目投入绝不超过流动现金的 <strong>20%</strong>，防连炸断现金流。</li>
              <li><strong>必自敲项目：</strong>不可交易且吃 <strong>5× 倍率</strong>的 <code>阴森披风</code>（包里 16 件 +0 + 568 超级强化茶 + 5,629 福气茶）。</li>
              <li><strong>三造联动：</strong>你奶酪锻造(110)/制作(108)/缝纫(102)全超 93 级，可自产 +0 T95 底材吃「制作 + 强化」双份利润。</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section 3: Dungeon & Endgame Stat / House Priorities */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-rose-600" />
            <h2 className="text-base font-bold text-slate-900">地下城、属性与房屋终局路线（HG 2026.9 + 灵犀）</h2>
          </div>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            属性优先级：攻击 &gt; 远程 &gt; 魔法/防御 &gt; 近战 &gt; 耐力 &gt; 智力
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">地下城打什么？</div>
            <p><strong>跳过 D1</strong>（易亏）；<strong>D2 底材已够</strong>（16件披风+187K币）；主力组队打 <strong>D3 秘法 / D4 海盗 T1 精炼本</strong> 清掉 65 个钥匙碎片。打本必换暴击咖啡 + 全开战斗卷轴！</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">暮光 T3 组队刷金</div>
            <p>灵犀实测：锤子低蓝耗 + 智力 125 可下吸血改双血食 + 双黄双红技，组队刷暮光 T3 日净收益可达 <strong>100M+/天</strong>（你目前采摘约 69M/天）。</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">快速补攻击 & 远魔</div>
            <p>你近战 144 vs 攻击 126（偏科 18 级）：切<strong>枪 + 攻击护符</strong>可 100% 灌攻击经验；<strong>远魔 94→105+</strong> 找队友组队带，只要不同时满足低 ≥20% 且低 ≥10 级就无惩罚。</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="flex items-center gap-1 text-sm font-bold text-slate-900">
              <Home className="h-4 w-4 text-amber-600" /> 房屋补齐重点
            </div>
            <p><strong>天文台</strong> (3→6，直接加强化成功率) &gt; <strong>核心战斗房</strong> (道场/健身房/餐厅/图书馆→7，军械库/射箭场→6) &gt; <strong>生活房</strong> (Lv.3→5，抬高迷宫生活房通过率)。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
