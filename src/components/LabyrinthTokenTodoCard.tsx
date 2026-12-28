import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Coins,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  LABYRINTH_TOKEN_QUEUE,
  LABYRINTH_TOKEN_SKIP_NOTES,
  LabyrinthTokenStep,
} from '../data/recentTodo';

interface LabyrinthTokenTodoCardProps {
  completedIds: string[];
  onToggle: (id: string) => void;
  onReset: () => void;
  currentTokens?: number;
}

export function LabyrinthTokenTodoCard({
  completedIds,
  onToggle,
  onReset,
  currentTokens = 769,
}: LabyrinthTokenTodoCardProps) {
  const mainSteps = LABYRINTH_TOKEN_QUEUE.filter((s) => s.phase !== 'conditional').sort(
    (a, b) => a.order - b.order
  );
  const combatSteps = mainSteps.filter((s) => s.phase === 'combat');
  const skillingSteps = mainSteps.filter((s) => s.phase === 'skilling');
  const conditionalSteps = LABYRINTH_TOKEN_QUEUE.filter((s) => s.phase === 'conditional');

  const nextStep = mainSteps.find((s) => !completedIds.includes(s.id));
  const doneCount = mainSteps.filter((s) => completedIds.includes(s.id)).length;
  const totalCount = mainSteps.length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const remainingCost = mainSteps
    .filter((s) => !completedIds.includes(s.id))
    .reduce((sum, s) => sum + s.cost, 0);

  const renderPhase = (
    title: string,
    subtitle: string,
    steps: LabyrinthTokenStep[],
    badgeClass: string
  ) => {
    const phaseDone = steps.filter((s) => completedIds.includes(s.id)).length;
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${badgeClass}`}>
              {title}
            </span>
            <span className="text-xs text-slate-500">{subtitle}</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {phaseDone} / {steps.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const isDone = completedIds.includes(step.id);
            const isNext = nextStep?.id === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onToggle(step.id)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : isNext
                    ? 'border-indigo-400 bg-indigo-50/60 ring-1 ring-indigo-200 hover:bg-indigo-50'
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50/70'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                  ) : (
                    <Circle
                      className={`h-4.5 w-4.5 ${isNext ? 'text-indigo-500' : 'text-slate-300'}`}
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isDone
                          ? 'text-emerald-600'
                          : isNext
                          ? 'text-indigo-700'
                          : 'text-slate-400'
                      }`}
                    >
                      #{step.order}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isDone ? 'text-slate-400 line-through' : 'text-slate-900'
                      }`}
                    >
                      {step.name}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        isDone
                          ? 'bg-emerald-100/70 text-emerald-700'
                          : isNext
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {step.fromTo}
                    </span>
                    {isNext && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        下一个
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                    <span className={isDone ? 'text-slate-400' : 'text-slate-500'}>
                      {step.note}
                    </span>
                    <span
                      className={`shrink-0 font-mono font-semibold ${
                        isDone ? 'text-slate-400' : 'text-indigo-700'
                      }`}
                    >
                      {step.cost} 币
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Coins className="h-3.5 w-3.5" /> 迷宫代币兑换队列（勾选自动提示下一个）
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              快照余额 {currentTokens.toLocaleString()} 币 · 每 2 天一趟 ≈ +415 币
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            先战斗四件套 12/12，再专业四件套 12/12
          </h3>
          <p className="text-xs text-slate-500">
            11→12 级费用按商店每级 +40 币递推为 480 币（以游戏内实际标价为准）；勾选进度保存在浏览器本地并支持右上角备份/导入。
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[11px] text-slate-500">主队列进度（剩余约 {remainingCost.toLocaleString()} 币）</div>
            <div className="text-base font-bold text-indigo-700">
              {doneCount} / {totalCount}{' '}
              <span className="text-xs font-medium text-slate-500">({progressPct}%)</span>
            </div>
          </div>
          {completedIds.length > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition"
            >
              <RefreshCw className="h-3.5 w-3.5" /> 重置
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Prominent Next Step Banner */}
      {nextStep ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-300 bg-indigo-50/70 p-4">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                <ArrowRight className="h-3 w-3" /> 下一个该点 #{nextStep.order}
              </span>
              <span className="text-sm font-bold text-slate-900">
                {nextStep.name} ({nextStep.fromTo})
              </span>
              <span className="rounded border border-indigo-200 bg-white px-2 py-0.5 font-mono text-xs font-bold text-indigo-700">
                {nextStep.cost} 币
              </span>
            </div>
            <p className="text-xs text-slate-600">{nextStep.note}</p>
          </div>
          <button
            type="button"
            onClick={() => onToggle(nextStep.id)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 transition"
          >
            <CheckCircle2 className="h-4 w-4" /> 标记已点
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm font-semibold text-emerald-800">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          战斗 + 专业八件套已全部 12/12 毕业！后续可开始补「经验 5/12 → 12/12」或攒代币换机缘披风。
        </div>
      )}

      {/* Main Phases */}
      <div className="space-y-4">
        {renderPhase(
          '第一阶段：战斗四件套 12/12',
          '专治 F11 战斗房卡关，物理/远程优先，施法收尾',
          combatSteps,
          'border-rose-200 bg-rose-50 text-rose-700'
        )}
        {renderPhase(
          '第二阶段：专业四件套 12/12',
          '为 F12/F13 高难生活房铺路，成功率优先护强化房',
          skillingSteps,
          'border-emerald-200 bg-emerald-50 text-emerald-700'
        )}
      </div>

      {/* Conditional Interrupt */}
      {conditionalSteps.length > 0 && (
        <div className="space-y-2 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
              条件插队
            </span>
            <span className="text-xs text-slate-500">不阻塞主队列「下一个」提示，满足条件时随时点</span>
          </div>
          {conditionalSteps.map((step) => {
            const isDone = completedIds.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onToggle(step.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-amber-200 bg-amber-50/30 hover:bg-amber-50/60'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 text-amber-400" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-bold ${
                          isDone ? 'text-slate-400 line-through' : 'text-slate-900'
                        }`}
                      >
                        {step.name}
                      </span>
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                        {step.fromTo}
                      </span>
                    </div>
                    <p className={`mt-0.5 text-[11px] ${isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                      {step.note}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-amber-800">
                  {step.cost} 币
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Skip Notes */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-800">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" /> 避坑提醒（暂不兑换项）
        </div>
        <ul className="space-y-1 text-[11px] leading-relaxed text-slate-600">
          {LABYRINTH_TOKEN_SKIP_NOTES.map((note) => (
            <li key={note} className="flex items-start gap-1.5">
              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
