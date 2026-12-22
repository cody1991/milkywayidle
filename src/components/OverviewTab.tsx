import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Plus,
  Trash2,
  Coins,
  Shield,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import {
  ACCOUNT_PROFILE,
  Category,
  ChecklistItem,
  GUIDE_LINKS,
  Priority,
} from '../data/accountData';

interface OverviewTabProps {
  checklist: ChecklistItem[];
  notes: string;
  onToggle: (id: string) => void;
  onAdd: (title: string, detail: string, priority: Priority, category: Category) => void;
  onDelete: (id: string) => void;
  onNotesChange: (notes: string) => void;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  P0: 'bg-rose-50 text-rose-700 border-rose-200',
  P1: 'bg-amber-50 text-amber-800 border-amber-200',
  P2: 'bg-sky-50 text-sky-700 border-sky-200',
  P3: 'bg-slate-100 text-slate-600 border-slate-200',
};

const PRIORITY_LABELS: Record<Priority, string> = {
  P0: 'P0 零成本立改',
  P1: 'P1 最高性价比',
  P2: 'P2 中期核心',
  P3: 'P3 长期终局',
};

const CATEGORY_LABELS: Record<Category, string> = {
  guild: '公会/神龛',
  inventory: '库存/变现',
  gear: '配装',
  labyrinth: '迷宫',
  alchemy: '炼金',
  enhancing: '强化',
  dungeon: '地下城',
  skills: '技能',
  house: '房屋',
};

export function OverviewTab({
  checklist,
  notes,
  onToggle,
  onAdd,
  onDelete,
  onNotesChange,
}: OverviewTabProps) {
  const [filterPriority, setFilterPriority] = useState<'ALL' | Priority>('ALL');
  const [filterCategory, setFilterCategory] = useState<'ALL' | Category>('ALL');
  const [hideDone, setHideDone] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('P1');
  const [newCategory, setNewCategory] = useState<Category>('gear');

  const completedCount = checklist.filter((c) => c.done).length;
  const pct = checklist.length ? Math.round((completedCount / checklist.length) * 100) : 0;

  const filtered = checklist.filter((item) => {
    if (hideDone && item.done) return false;
    const matchP = filterPriority === 'ALL' ? true : item.priority === filterPriority;
    const matchC = filterCategory === 'ALL' ? true : item.category === filterCategory;
    return matchP && matchC;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAdd(newTitle, newDetail, newPriority, newCategory);
    setNewTitle('');
    setNewDetail('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Compact KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>总资产 / 现金</span>
            <Coins className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-slate-900">{ACCOUNT_PROFILE.totalAssets}</div>
          <div className="mt-1 text-xs text-amber-700">现金仅 {ACCOUNT_PROFILE.gold} · 代币可套现 1.39B</div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>战斗等级 / 装分</span>
            <Shield className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-slate-900">{ACCOUNT_PROFILE.combatLevel}</div>
          <div className="mt-1 text-xs text-slate-500">
            战斗 <span className="font-semibold text-indigo-600">{ACCOUNT_PROFILE.combatGearScore}</span> · 生活 {ACCOUNT_PROFILE.skillingGearScore}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-rose-700 font-medium">
            <span>最大免费红利</span>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-rose-950">神龛 0 级</div>
          <div className="mt-1 text-xs text-rose-700">56,631 公会代币 + 1,708 闲置卷轴</div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>行动清单进度</span>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{pct}%</span>
            <span className="text-xs text-slate-500">{completedCount} / {checklist.length}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Interactive Checklist */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h2 className="text-base font-bold text-slate-900">优先级提战清单（按顺序执行）</h2>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'P0', 'P1', 'P2', 'P3'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setFilterPriority(p)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    filterPriority === p
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {p === 'ALL' ? '全部' : p}
                </button>
              ))}
              <button
                onClick={() => setHideDone((v) => !v)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  hideDone
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {hideDone ? '已隐藏完成' : '隐藏已完成'}
              </button>
              <button
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
              >
                <Plus className="h-3.5 w-3.5" /> 新增
              </button>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {(['ALL', 'guild', 'inventory', 'gear', 'enhancing', 'alchemy', 'dungeon', 'labyrinth', 'skills', 'house'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={`rounded-md px-2 py-0.5 text-[11px] transition ${
                  filterCategory === c
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {c === 'ALL' ? '全分类' : CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>

          {showAddForm && (
            <form onSubmit={handleAdd} className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="目标标题，例如：把阴森披风点到 +8"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none sm:col-span-2"
                />
                <input
                  type="text"
                  placeholder="补充说明（可选）"
                  value={newDetail}
                  onChange={(e) => setNewDetail(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none sm:col-span-2"
                />
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as Priority)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
                >
                  <option value="P0">P0 零成本立改</option>
                  <option value="P1">P1 最高性价比</option>
                  <option value="P2">P2 中期核心</option>
                  <option value="P3">P3 长期终局</option>
                </select>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as Category)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-lg px-3 py-1.5 text-xs text-slate-500 hover:text-slate-900"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
                >
                  添加
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`py-3.5 first:pt-1 last:pb-1 transition ${item.done ? 'opacity-50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => onToggle(item.id)}
                    className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-600"
                    title="切换完成状态"
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          item.done ? 'line-through text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[item.priority]}`}>
                        {PRIORITY_LABELS[item.priority]}
                      </span>
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                    <div className="mt-1 text-[11px] font-medium text-emerald-700">收益：{item.impact}</div>
                  </div>
                  {item.custom && (
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-slate-400 hover:text-rose-600 transition"
                      title="删除自定义项"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Notes + Key Rules + Bookmarks */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-2">随手备忘录（自动保存）</h3>
            <textarea
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              rows={5}
              placeholder="记录你的市场盯盘价、炼金当前最赚项目、迷宫新阈值..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">核心铁律速查</h3>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <li className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                <span className="font-semibold text-slate-900">5× 强化位：</span>披风与饰品强化收益是普通防具的 5 倍。
              </li>
              <li className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                <span className="font-semibold text-slate-900">终局属性顺序：</span>攻击 &gt; 远程 &gt; 魔法/防御 &gt; 近战 &gt; 耐力 &gt; 智力。
              </li>
              <li className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                <span className="font-semibold text-slate-900">地下城宝箱：</span>不吃幸运咖啡与磁力手套，打本必换暴击咖啡。
              </li>
              <li className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                <span className="font-semibold text-slate-900">精炼顺序：</span>先全身 ★+12 防具，再冲 ★+14 武器。
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">攻略原文档 & 游戏入口</h3>
            <div className="space-y-1.5">
              {GUIDE_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition"
                >
                  <span className="truncate pr-2 font-medium">{link.title}</span>
                  <span className="flex shrink-0 items-center gap-1 text-[11px] text-indigo-600">
                    {link.tag}
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
