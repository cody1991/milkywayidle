import {
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  DEFERRED_ITEMS,
  RECENT_TODO_META,
  RECENT_TODO_SECTIONS,
  SCROLL_CHEATSHEET,
} from '../data/recentTodo';
import { LABYRINTH_SUMMARY } from '../data/accountData';
import { LabyrinthTokenTodoCard } from './LabyrinthTokenTodoCard';

interface TodoTabProps {
  completedIds: string[];
  onToggle: (id: string) => void;
  onReset: () => void;
  completedLabyrinthTokens: string[];
  onToggleLabyrinthToken: (id: string) => void;
  onResetLabyrinthTokens: () => void;
}

const ACCENT_STYLES = {
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    tag: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    bar: 'bg-indigo-600',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    tag: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-600',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    tag: 'bg-amber-50 text-amber-800 border-amber-200',
    bar: 'bg-amber-500',
  },
};

export function TodoTab({
  completedIds,
  onToggle,
  onReset,
  completedLabyrinthTokens,
  onToggleLabyrinthToken,
  onResetLabyrinthTokens,
}: TodoTabProps) {
  const allItems = RECENT_TODO_SECTIONS.flatMap((s) => s.items);
  const doneCount = allItems.filter((item) => completedIds.includes(item.id)).length;
  const totalCount = allItems.length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" /> 当前行动板（随时覆盖更新）
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <CalendarClock className="h-3.5 w-3.5" /> 更新于 {RECENT_TODO_META.updatedAt}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {RECENT_TODO_META.phaseTitle}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {RECENT_TODO_META.summary}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-500">本轮完成进度</div>
              <div className="text-lg font-bold text-indigo-700">
                {doneCount} / {totalCount}{' '}
                <span className="text-xs font-medium text-slate-500">({progressPct}%)</span>
              </div>
            </div>
            {doneCount > 0 && (
              <button
                onClick={onReset}
                title="清空本页勾选"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition"
              >
                <RefreshCw className="h-3.5 w-3.5" /> 重置勾选
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Quick Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {RECENT_TODO_META.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3"
            >
              <div className="text-[11px] font-medium text-slate-500">{stat.label}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{stat.value}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-Step Sections */}
      <div className="space-y-4">
        {RECENT_TODO_SECTIONS.map((section) => {
          const style = ACCENT_STYLES[section.accent];
          const sectionDone = section.items.filter((i) => completedIds.includes(i.id)).length;

          return (
            <section
              key={section.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-xs font-bold ${style.badge}`}
                    >
                      {section.stepLabel}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{section.title}</h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{section.subtitle}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {sectionDone} / {section.items.length} 完成
                </span>
              </div>

              <div className="space-y-2.5">
                {section.items.map((item) => {
                  const isDone = completedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggle(item.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-300" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              isDone ? 'text-slate-400 line-through' : 'text-slate-900'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${style.tag}`}
                          >
                            {item.tag}
                          </span>
                          {item.costOrTime && (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                              <Clock className="h-2.5 w-2.5" /> {item.costOrTime}
                            </span>
                          )}
                        </div>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            isDone ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Labyrinth Token Queue */}
      <LabyrinthTokenTodoCard
        completedIds={completedLabyrinthTokens}
        onToggle={onToggleLabyrinthToken}
        onReset={onResetLabyrinthTokens}
        currentTokens={LABYRINTH_SUMMARY.tokens}
      />

      {/* Scroll Cheatsheet */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            卷轴使用速查（绑定不可卖 · 可一次叠吃多张）
          </h3>
          <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
            仅迷宫 & 公会试炼外生效
          </span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SCROLL_CHEATSHEET.map((row) => (
            <div
              key={row.scene}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
            >
              <div className="text-xs font-bold text-slate-900">{row.scene}</div>
              <div className="mt-1 text-xs font-semibold text-indigo-700">{row.scrolls}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{row.tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deferred / Later */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-800">以后再看（先不急）</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {DEFERRED_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
            >
              <div className="text-xs font-bold text-slate-800">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
