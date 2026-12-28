import { useState } from 'react';
import {
  Coins,
  Compass,
  Download,
  FlaskConical,
  Hammer,
  LayoutDashboard,
  ListTodo,
  RotateCcw,
  ShoppingBag,
  Upload,
  X,
} from 'lucide-react';
import { ACCOUNT_PROFILE } from './data/accountData';
import { SELL_LIST_ITEMS } from './data/sellList';
import { useDashboardState } from './hooks/useDashboardState';
import { TodoTab } from './components/TodoTab';
import { SellListTab } from './components/SellListTab';
import { EnhancingTab } from './components/EnhancingTab';
import { AlchemyTab } from './components/AlchemyTab';
import { OverviewTab } from './components/OverviewTab';
import { CashoutFixesTab } from './components/CashoutFixesTab';
import { LabyrinthBucketTab } from './components/LabyrinthBucketTab';

type TabId = 'todo' | 'sell' | 'labyrinth' | 'enhancing' | 'alchemy' | 'cashout' | 'overview';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('todo');
  const [showDataModal, setShowDataModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const {
    state,
    toggleChecklist,
    toggleRecentTodo,
    resetRecentTodos,
    toggleLabyrinthToken,
    resetLabyrinthTokens,
    toggleSoldSellItem,
    resetSoldSellItems,
    addChecklistItem,
    deleteChecklistItem,
    setNotes,
    exportJson,
    importJson,
    resetAll,
  } = useDashboardState();

  const soldIdSet = new Set(state.soldSellListIds);
  const remainingSellCount = SELL_LIST_ITEMS.filter((item) => !soldIdSet.has(item.id)).length;

  const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard; badge?: string }[] = [
    { id: 'todo', label: '近期 TODO', icon: ListTodo, badge: '最新' },
    {
      id: 'sell',
      label: '清仓卖货',
      icon: ShoppingBag,
      badge: remainingSellCount > 0 ? `剩 ${remainingSellCount}` : '已清空',
    },
    { id: 'labyrinth', label: '迷宫冲层', icon: Compass, badge: '8/10 绿' },
    { id: 'enhancing', label: '强化路线', icon: Hammer },
    { id: 'alchemy', label: '炼金赚钱', icon: FlaskConical },
    { id: 'cashout', label: '变现 & 公会', icon: Coins },
    { id: 'overview', label: '中后期清单', icon: LayoutDashboard },
  ];

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(exportJson());
      setImportMsg('已复制当前进度 JSON 到剪贴板');
    } catch {
      setImportMsg('复制失败，请手动复制');
    }
  };

  const handleImport = () => {
    if (importJson(importText)) {
      setImportMsg('导入成功！');
      setImportText('');
    } else {
      setImportMsg('JSON 格式不正确，请检查后再试。');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Clean Light Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-base text-white shadow-xs">
              🐮
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-900">MWI 提战百科</h1>
                <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                  {ACCOUNT_PROFILE.name} #{ACCOUNT_PROFILE.characterId}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                快照 {ACCOUNT_PROFILE.snapshotDate} · 总资产 {ACCOUNT_PROFILE.totalAssets} · 现金 {ACCOUNT_PROFILE.gold}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setImportMsg(null);
              setShowDataModal(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
          >
            <Download className="h-3.5 w-3.5" /> 备份 / 导入
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto pb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'border-indigo-600 text-indigo-700'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {activeTab === 'todo' && (
          <TodoTab
            completedIds={state.completedRecentTodos}
            onToggle={toggleRecentTodo}
            onReset={resetRecentTodos}
            completedLabyrinthTokens={state.completedLabyrinthTokens}
            onToggleLabyrinthToken={toggleLabyrinthToken}
            onResetLabyrinthTokens={resetLabyrinthTokens}
          />
        )}
        {activeTab === 'sell' && (
          <SellListTab
            soldIds={state.soldSellListIds}
            onToggleSold={toggleSoldSellItem}
            onResetSold={resetSoldSellItems}
          />
        )}
        {activeTab === 'labyrinth' && (
          <LabyrinthBucketTab
            completedLabyrinthTokens={state.completedLabyrinthTokens}
            onToggleLabyrinthToken={toggleLabyrinthToken}
            onResetLabyrinthTokens={resetLabyrinthTokens}
          />
        )}
        {activeTab === 'enhancing' && <EnhancingTab />}
        {activeTab === 'alchemy' && <AlchemyTab />}
        {activeTab === 'cashout' && <CashoutFixesTab />}
        {activeTab === 'overview' && (
          <OverviewTab
            checklist={state.checklist}
            notes={state.notes}
            onToggle={toggleChecklist}
            onAdd={addChecklistItem}
            onDelete={deleteChecklistItem}
            onNotesChange={setNotes}
          />
        )}
      </main>

      {/* Backup / Import Modal */}
      {showDataModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">进度备份 / 导入 / 重置</h3>
              <button onClick={() => setShowDataModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleCopyExport}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 font-medium text-white hover:bg-indigo-700"
                >
                  <Download className="h-3.5 w-3.5" /> 复制当前进度 JSON
                </button>
                <button
                  onClick={() => {
                    resetAll();
                    setImportMsg('已恢复默认快照数据');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 font-medium text-rose-700 hover:bg-rose-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> 恢复初始快照
                </button>
              </div>

              <div>
                <label className="block text-slate-500 mb-1.5">粘贴 JSON 导入：</label>
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  rows={5}
                  placeholder="粘贴之前导出的 JSON..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={handleImport}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700"
                >
                  <Upload className="h-3.5 w-3.5" /> 导入覆盖
                </button>
              </div>

              {importMsg && <div className="font-medium text-indigo-700">{importMsg}</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
