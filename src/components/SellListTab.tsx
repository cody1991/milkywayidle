import { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Circle, Copy, RotateCcw, Search, ShoppingBag } from 'lucide-react';
import {
  SELL_LIST_DEFAULT_VERSION,
  SELL_LIST_ITEMS,
  SELL_LIST_UPDATED_AT,
} from '../data/sellList';

const COPIED_STORAGE_KEY = `mwi_sell_list_copied_v${SELL_LIST_DEFAULT_VERSION}`;

interface SellListTabProps {
  soldIds: number[];
  onToggleSold: (id: number) => void;
  onResetSold: () => void;
}

type FilterMode = 'unsold' | 'all' | 'sold';

export function SellListTab({ soldIds, onToggleSold, onResetSold }: SellListTabProps) {
  const [filter, setFilter] = useState<FilterMode>('unsold');
  const [query, setQuery] = useState('');
  const [copiedIds, setCopiedIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(COPIED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is number => typeof x === 'number') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COPIED_STORAGE_KEY, JSON.stringify(copiedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [copiedIds]);

  const copiedSet = useMemo(() => new Set(copiedIds), [copiedIds]);
  const soldSet = useMemo(() => new Set(soldIds), [soldIds]);
  const totalCount = SELL_LIST_ITEMS.length;
  const soldCount = SELL_LIST_ITEMS.filter((item) => soldSet.has(item.id)).length;
  const unsoldCount = totalCount - soldCount;
  const progressPct = totalCount === 0 ? 100 : Math.round((soldCount / totalCount) * 100);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SELL_LIST_ITEMS.filter((item) => {
      const isSold = soldSet.has(item.id);
      if (filter === 'unsold' && isSold) return false;
      if (filter === 'sold' && !isSold) return false;
      if (!q) return true;
      return item.name.toLowerCase().includes(q) || String(item.id).includes(q);
    });
  }, [filter, query, soldSet]);

  const handleCopy = async (id: number, name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      setCopiedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    } catch {
      // ignore clipboard errors
    }
  };

  const handleResetAll = () => {
    setCopiedIds([]);
    try {
      localStorage.removeItem(COPIED_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    onResetSold();
  };

  return (
    <div className="space-y-5">
      {/* Header & Progress */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">背包清仓售卖表（按价值从高到低）</h2>
              <p className="text-xs text-slate-500">
                全 17 间房已 Lv.5+，表中所有物品均可直接全卖 · 勾选状态自动保存在本地浏览器（localStorage）· 快照 {SELL_LIST_UPDATED_AT}
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
            title="将所有物品重置为待卖出，并清空已复制标记"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重置勾选
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">
              已卖出 <strong className="text-emerald-700">{soldCount}</strong> / {totalCount} 项（还剩{' '}
              <strong className="text-amber-700">{unsoldCount}</strong> 项待挂）
            </span>
            <span className="font-mono font-semibold text-slate-600">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'unsold', label: `待卖出 (${unsoldCount})` },
                { id: 'all', label: `全部 (${totalCount})` },
                { id: 'sold', label: `已卖出 (${soldCount})` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filter === btn.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索序号或物品名..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Sell Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        {filteredItems.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">
            {filter === 'unsold' && !query ? `🎉 全部 ${totalCount} 项清仓物品已卖完！` : '没有匹配的物品'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="w-16 px-4 py-2.5 font-semibold">状态</th>
                  <th className="w-16 px-3 py-2.5 font-semibold">序号</th>
                  <th className="px-3 py-2.5 font-semibold">精确中文名（点击复制）</th>
                  <th className="w-24 px-3 py-2.5 text-right font-semibold">数量</th>
                  <th className="w-32 px-4 py-2.5 text-right font-semibold">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => {
                  const isSold = soldSet.has(item.id);
                  const isCopied = copiedSet.has(item.id);
                  return (
                    <tr
                      key={item.id}
                      className={`transition ${
                        isSold ? 'bg-slate-50/70 text-slate-400' : 'hover:bg-indigo-50/30 text-slate-900'
                      }`}
                    >
                      <td className="px-4 py-2.5">
                        <button
                          onClick={() => onToggleSold(item.id)}
                          className="inline-flex items-center justify-center rounded-full p-0.5 transition hover:scale-105"
                          title={isSold ? '点击取消已卖出' : '点击标记为已卖出'}
                        >
                          {isSold ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-300 hover:text-indigo-500" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-xs text-slate-500">{item.id}</td>
                      <td className="px-3 py-2.5">
                        <button
                          onClick={() => handleCopy(item.id, item.name)}
                          className="group inline-flex items-center gap-2 text-left"
                          title="点击复制物品名，直接粘贴到市场搜索框"
                        >
                          <span className={`font-medium ${isSold ? 'line-through text-slate-400' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                            {item.name}
                          </span>
                          {isCopied ? (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">
                              <Check className="h-3 w-3" /> 已复制
                            </span>
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-slate-300 opacity-0 transition group-hover:opacity-100" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-xs text-slate-600">{item.qty}</td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          onClick={() => onToggleSold(item.id)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                            isSold
                              ? 'border border-slate-200 bg-white text-slate-500 hover:bg-slate-100'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {isSold ? '撤销' : '标记已卖'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
