import { useState } from 'react';
import { BookOpen, Compass, ShieldAlert, AlertCircle, Swords, CheckCircle2, ArrowRight } from 'lucide-react';
import { LABYRINTH_ROOMS, LOADOUTS } from '../data/accountData';

const LABYRINTH_ROADMAP = [
  {
    step: 1,
    status: 'done' as const,
    title: '迷宫基础配置 & 全自动拉满（F9 稳通）',
    target: '已完成 · 自动化 10/15 & 火把 4/15',
    detail: '专家茶叶/咖啡/食物箱已配齐；直奔出口 = 6、最多重试 = 2、斗篷 = 卡住时；自动化已升 10/15，开局点 8 个 1 小时有效卷轴即可全自动跑完。',
  },
  {
    step: 2,
    status: 'done' as const,
    title: '买 1 把 +10 石英枪专打「暗影弓手」（58M 一步到位）',
    target: '已完成 · 暗影弓手 -33 → +73！',
    detail: '已花 58M 买入 +10 石英枪，借用原魔法槽建成「枪」预设（配 Lv.40 破甲之刺），暗影弓手阈值从 -33 暴涨到 +73，可打战斗房 3 → 4！',
  },
  {
    step: 3,
    status: 'done' as const,
    title: '拿下 +7 阴森披风 + 加入神龛 #13 强会「CowBeyo」点亮 10/10 神龛',
    target: '已完成 ✅ · F10 全自动 6/6 宝箱',
    detail: '天文台 Lv.6 已满、0 保护三连直通 +7 阴森披风已穿身上（+6 上锁备用）；已无缝加入神龛 #13 强会 CowBeyo（建筑 89 / 全套 10/10 神龛点亮，力量/节奏战斗 Lv.2）；周五早 8:00 记得报名 6 项周试炼。',
  },
  {
    step: 4,
    status: 'next' as const,
    title: '远程冲 105+ & 回款买齐剩余 5 件 T95 远程装（共 737M · ROI 第一质变！）',
    target: '已破 95 级 · 可打战斗房 4 → 7 冲 F11–12',
    detail: '✅ 已破 95 级并在熊熊星球 T3 组队挂机，已装半人马靴 +12 / 箭雨 Lv.41 / 超级远程咖啡 / +7 阴森披风，市场已挂 1,314M。回款后买齐：咒怨之弓 +8 (348M) + 克拉肯衣 +7 (110M) + 克拉肯裤 +7 (96M) + 杂技师兜帽 +7 (87M) + 神射护腕 +7 (96M)，一套打通「海妖 / 火蜥蜴 / 树精」！',
  },
  {
    step: 5,
    status: 'todo' as const,
    title: '补生活房 Lv.5 + 魔法 94→105 + 精炼防具 ★+12',
    target: '补齐最后 3 怪 · 冲击 F12+',
    detail: '把 Lv.3 的生活房拉到 Lv.5；魔法补到 105（自然叉 + 火叉 + 警戒遗物，独眼巨人改火法）；精炼升级牢记「先全身 ★+12 防具，再冲 ★+14 武器」。',
  },
];

export function LabyrinthBucketTab() {
  const [selectedLoadout, setSelectedLoadout] = useState(LOADOUTS[0].id);
  const combatRooms = LABYRINTH_ROOMS.filter((r) => r.type === 'combat');
  const active = LOADOUTS.find((l) => l.id === selectedLoadout) ?? LOADOUTS[0];

  // Only show gear slots that actually have warnings/issues or strategic notes!
  const actionableGear = active.gear.filter((g) => g.status !== 'ok' || Boolean(g.note));

  return (
    <div className="space-y-6">
      {/* Step-by-Step Labyrinth Progression Roadmap */}
      <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">迷宫冲层傻瓜路线（从 F9 稳通 → F11–F12+，按 1-2-3-4-5 照做）</h2>
          </div>
          <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
            当前卡在 F10 的核心原因：7/10 战斗房偏科 0% + 生活房 Lv.3
          </span>
        </div>

        <div className="space-y-2.5">
          {LABYRINTH_ROADMAP.map((item) => (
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
                <span className="font-semibold text-indigo-700">{item.target}</span>
              </div>
              <p className="mt-1.5 pl-7 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Single crisp shop priority bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 leading-relaxed space-y-1">
          <div>
            <span className="font-bold text-slate-900">迷宫商店后续 1-2-3 加点顺序（当前 428 代币，冷却 6/6、斗篷 8/8 已满，自动化 10/15，探照灯 5/10）：</span>
            <span className="font-semibold text-rose-700"> ① 下轮满 500 立刻点 +20 火把容量 (4/15 → 8/15，260 上限，注意是左数第 2 张卡)</span> →{' '}
            <span className="font-semibold text-slate-900"> ② 攻击速度 → 战斗伤害 → 暴击率依次拉到 11/12 再全拉 12/12（440 币/级）</span> →{' '}
            <span className="text-slate-600"> ③ 稳打 F10–11 后再补「+1 层完全自动化 (10→11，330 币)」。</span>
          </div>
          <div className="text-slate-500">
            避坑：千万别现在硬憋 10,000 代币换「机缘披风」（干等 2 个月太拖节奏），也别换消耗品；先滚雪球打深层，中后期代币翻倍后再顺手换机缘披风！
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <span className="font-semibold text-slate-900">先信标再斗篷：</span>手动摸高层箱子时先照探照灯再交斗篷；失败重试<strong>不额外扣火把</strong>（进房才扣）。
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <span className="font-semibold text-slate-900">直奔出口 = 6：</span>1–5 层快速过图不浪费火把，6 层起全扫宝箱拿高掉率紫多拉之盒与代币（F10 收益 ~137M/天）。
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <span className="font-semibold text-slate-900">只开 8 个有效卷轴：</span>外部茶/咖啡迷宫无效，但<strong>效率/行动速度/采集/经验 + 伤害/攻速/施法/暴击</strong>这 8 个卷轴生效！
          </div>
        </div>
      </div>

      {/* 10 Combat Rooms Weakness & Fix Table */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-rose-500" />
            <h2 className="text-base font-bold text-slate-900">10 大迷宫战斗怪弱点 & 你的修复方案（必须对弱点！）</h2>
          </div>
          <span className="text-xs text-slate-500">+15 顶级装也打不过 F6 非弱点螳螂，却能轻松打 F13 弱点弓手</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">怪物</th>
                <th className="px-3.5 py-2.5 font-semibold">弱点</th>
                <th className="px-3.5 py-2.5 font-semibold">当前配置</th>
                <th className="px-3.5 py-2.5 font-semibold">当前阈值</th>
                <th className="px-3.5 py-2.5 font-semibold">具体修复建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {combatRooms.map((room) => {
                const pos = room.skipThreshold >= 0;
                return (
                  <tr key={room.enName} className={pos ? 'bg-white' : 'bg-rose-50/25'}>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{room.name}</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700">
                        {room.weakness}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-700 whitespace-nowrap">{room.loadout}</td>
                    <td className={`px-3.5 py-2.5 font-mono font-bold whitespace-nowrap ${pos ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {pos ? `+${room.skipThreshold}` : room.skipThreshold}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-600">{room.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Actionable Loadout Upgrades */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-slate-900">三系战斗预设后续升级清单（基础 Bug 已全部修完 ✅）</h2>
          <div className="flex flex-wrap gap-1.5">
            {LOADOUTS.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelectedLoadout(l.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  selectedLoadout === l.id
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {l.name.split('（')[0]}
                {l.status === 'critical' && <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />}
                {l.status === 'warn' && <AlertCircle className="h-3.5 w-3.5 text-amber-400" />}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
          <span className="font-semibold text-slate-900">{active.name}：</span>
          {active.summary}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Actionable Gear */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">装备部位修改 / 升级路线</h3>
            {actionableGear.map((g, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-white p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    {g.slot} · {g.item}
                    {g.refined ? ' ★' : ''}
                    {g.enhancement !== undefined ? ` +${g.enhancement}` : ''}
                  </span>
                  {g.status === 'critical' && (
                    <span className="rounded bg-rose-50 border border-rose-200 px-1.5 py-0.5 text-[11px] font-medium text-rose-700">急修</span>
                  )}
                  {g.status === 'warn' && (
                    <span className="rounded bg-amber-50 border border-amber-200 px-1.5 py-0.5 text-[11px] font-medium text-amber-800">可提</span>
                  )}
                </div>
                {g.note && <p className="mt-1 text-slate-600">{g.note}</p>}
              </div>
            ))}
          </div>

          {/* Abilities + Food/Drinks Issues */}
          <div className="space-y-4">
            {active.abilities.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">技能栏 & 触发条件</h3>
                {active.abilities.map((ab, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border p-2.5 text-xs ${
                      ab.status === 'critical'
                        ? 'border-rose-200 bg-rose-50/40'
                        : ab.status === 'warn'
                        ? 'border-amber-200 bg-amber-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-slate-900">
                      <span>{ab.name}</span>
                      <span className="font-mono text-indigo-700">Lv.{ab.level}</span>
                    </div>
                    {ab.trigger && <div className="text-[11px] font-mono text-slate-500 mt-0.5">当前触发：{ab.trigger}</div>}
                    {ab.note && <div className="text-[11px] text-rose-700 mt-0.5 font-medium">{ab.note}</div>}
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">饮品 & 食物检查</h3>
              {active.drinks.map((d, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{d.name}</span>
                    {d.stock !== undefined && <span className="font-mono text-slate-500">库存 {d.stock.toLocaleString()}</span>}
                  </div>
                  {d.note && <div className="mt-0.5 text-[11px] font-medium text-rose-700">{d.note}</div>}
                </div>
              ))}
              {active.food.filter((f) => f.note).map((f, i) => (
                <div key={i} className="rounded-xl border border-amber-200 bg-amber-50/40 p-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{f.name}</span>
                    <span className="font-mono text-slate-500">{f.trigger}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-amber-800">{f.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dungeon & Endgame Summary */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-rose-600" />
            <h2 className="text-base font-bold text-slate-900">地下城 & 终局属性路线（HG 2026.9 + 灵犀）</h2>
          </div>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            属性优先级：攻击 &gt; 远程 &gt; 魔法/防御 &gt; 近战 &gt; 耐力 &gt; 智力
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs text-slate-600 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">地下城打什么？</div>
            <p><strong>跳过 D1</strong>（易亏）；<strong>D2 底材已够</strong>（16件披风+187K币）；主力组队打 <strong>D3 秘法 / D4 海盗 T1 精炼本</strong> 清掉 65 个钥匙碎片。打本必换<strong>暴击咖啡</strong> + 全开战斗卷轴！</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">暮光 T3 组队（100M+/天）</div>
            <p>灵犀实测精炼近战组队暮光 T3 日净收益可达 <strong>100M+/天</strong>；精炼升级顺序牢记：<strong>先全身 ★+12 防具，再冲 ★+14 武器</strong>。</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-sm font-bold text-slate-900">定向补攻击 & 远魔</div>
            <p>切<strong>枪 + 攻击护符</strong>可 100% 灌攻击经验；<strong>远魔 94→105+</strong> 找队友组队带，只要不同时低 ≥20% 且低 ≥10 级就无经验惩罚。</p>
          </div>
        </div>

        {/* Solo Key Farming Cheat Sheet (Based on live simulator CSVs + exact boss key drop rates) */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              四大钥匙图单刷速查表（真实概率：T1 2.2% / T2 7.2% / T3 13% / T4 19.6% / T5 27%）
            </h3>
            <span className="text-[11px] font-medium text-indigo-700">
              精确公式：(战斗次数/10) × 真实概率 × 24h；T2 掉率是 T1 的 3.27 倍，能打 T2 绝不打 T1！
            </span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">地图（钥匙）</th>
                  <th className="px-3.5 py-2 font-semibold">刷钥匙最优</th>
                  <th className="px-3.5 py-2 font-semibold">推荐食物配置</th>
                  <th className="px-3.5 py-2 font-semibold">每日期望钥匙</th>
                  <th className="px-3.5 py-2 font-semibold">死亡/h</th>
                  <th className="px-3.5 py-2 font-semibold">期望日利</th>
                  <th className="px-3.5 py-2 font-semibold">对比说明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="bg-white">
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">图 6 · 眼球星球</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-indigo-700 whitespace-nowrap">T4</td>
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">锤子-吸血（1血2蓝）</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-emerald-700 whitespace-nowrap">43.8 个/天</td>
                  <td className="px-3.5 py-2 font-mono text-emerald-600 whitespace-nowrap">0.13</td>
                  <td className="px-3.5 py-2 whitespace-nowrap">45.5M/天</td>
                  <td className="px-3.5 py-2 text-slate-600">全难度最高（T3 为 38.3 个/天、T5 跌回 32.9 个/天）</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">图 9 · 魔像洞穴</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-indigo-700 whitespace-nowrap">T2</td>
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">锤子-吸血（1血2蓝）</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-emerald-700 whitespace-nowrap">16.6 个/天</td>
                  <td className="px-3.5 py-2 font-mono text-emerald-600 whitespace-nowrap">0.17</td>
                  <td className="px-3.5 py-2 whitespace-nowrap">35.8M/天</td>
                  <td className="px-3.5 py-2 text-slate-600">T1 仅 7.1 个/天（T2 是 T1 的 2.34 倍！），T3 狂死跌至 12.4</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">图 10 · 暮光之地</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-indigo-700 whitespace-nowrap">T2</td>
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">锤子-吸血（1血2蓝）</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-emerald-700 whitespace-nowrap">15.9 个/天</td>
                  <td className="px-3.5 py-2 font-mono text-emerald-600 whitespace-nowrap">0.08</td>
                  <td className="px-3.5 py-2 whitespace-nowrap">40.3M/天</td>
                  <td className="px-3.5 py-2 text-slate-600">T1 仅 6.6 个/天（T2 是 T1 的 2.41 倍！），利润与钥匙双第一</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">图 11 · 地狱深渊</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-indigo-700 whitespace-nowrap">T1（极限钥匙 T2）</td>
                  <td className="px-3.5 py-2 font-semibold text-slate-900 whitespace-nowrap">T1用1血2蓝 / T2用2血1蓝</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-emerald-700 whitespace-nowrap">6.3 / 13.3 个/天</td>
                  <td className="px-3.5 py-2 font-mono text-amber-600 whitespace-nowrap">0.00 / 3.08</td>
                  <td className="px-3.5 py-2 whitespace-nowrap">30.3M/天</td>
                  <td className="px-3.5 py-2 text-slate-600">求 0 死亡挂 T1；想钥匙翻倍切 2血1蓝 挂 T2（利润持平，钥匙 ×2.1！）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
