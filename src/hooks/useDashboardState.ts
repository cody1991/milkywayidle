import { useEffect, useState } from 'react';
import {
  ChecklistItem,
  INITIAL_CHECKLIST,
  Priority,
  Category,
} from '../data/accountData';
import { DEFAULT_SOLD_IDS, SELL_LIST_DEFAULT_VERSION } from '../data/sellList';

const STORAGE_KEY = 'mwi_optimizer_xavierma_v33';
const CHECKLIST_VERSION = 6;
const DEFAULT_COMPLETED_LABYRINTH_TOKENS = [
  'lab-tok-as-11',
  'lab-tok-dmg-11',
  'lab-tok-crit-11',
  'lab-tok-cast-10',
];

export interface PersistedState {
  checklist: ChecklistItem[];
  checklistVersion?: number;
  completedGuideSteps: string[];
  completedRecentTodos: string[];
  completedLabyrinthTokens: string[];
  soldSellListIds: number[];
  sellListDefaultVersion?: number;
  notes: string;
}

const DEFAULT_STATE: PersistedState = {
  checklist: INITIAL_CHECKLIST,
  checklistVersion: CHECKLIST_VERSION,
  completedGuideSteps: [],
  completedRecentTodos: [],
  completedLabyrinthTokens: DEFAULT_COMPLETED_LABYRINTH_TOKENS,
  soldSellListIds: DEFAULT_SOLD_IDS,
  sellListDefaultVersion: SELL_LIST_DEFAULT_VERSION,
  notes: '',
};

export function useDashboardState() {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const existingSold = Array.isArray(parsed.soldSellListIds)
        ? parsed.soldSellListIds
        : DEFAULT_STATE.soldSellListIds;
      const soldSellListIds =
        parsed.sellListDefaultVersion === SELL_LIST_DEFAULT_VERSION
          ? existingSold
          : DEFAULT_SOLD_IDS;
      const checklist =
        parsed.checklistVersion === CHECKLIST_VERSION && Array.isArray(parsed.checklist)
          ? parsed.checklist
          : DEFAULT_STATE.checklist;
      return {
        checklist,
        checklistVersion: CHECKLIST_VERSION,
        completedGuideSteps: parsed.completedGuideSteps ?? [],
        completedRecentTodos: parsed.completedRecentTodos ?? [],
        completedLabyrinthTokens: Array.from(
          new Set([
            ...DEFAULT_COMPLETED_LABYRINTH_TOKENS,
            ...(Array.isArray(parsed.completedLabyrinthTokens)
              ? parsed.completedLabyrinthTokens
              : []),
          ])
        ),
        soldSellListIds,
        sellListDefaultVersion: SELL_LIST_DEFAULT_VERSION,
        notes: parsed.notes ?? '',
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const toggleChecklist = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  const addChecklistItem = (title: string, detail: string, priority: Priority, category: Category) => {
    const newItem: ChecklistItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      detail: detail.trim() || '自定义优化项',
      priority,
      category,
      impact: '自定义目标',
      done: false,
      custom: true,
    };
    setState((prev) => ({
      ...prev,
      checklist: [newItem, ...prev.checklist],
    }));
  };

  const deleteChecklistItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.id !== id),
    }));
  };

  const toggleGuideStep = (id: string) => {
    setState((prev) => {
      const exists = prev.completedGuideSteps.includes(id);
      return {
        ...prev,
        completedGuideSteps: exists
          ? prev.completedGuideSteps.filter((s) => s !== id)
          : [...prev.completedGuideSteps, id],
      };
    });
  };

  const toggleRecentTodo = (id: string) => {
    setState((prev) => {
      const exists = prev.completedRecentTodos.includes(id);
      return {
        ...prev,
        completedRecentTodos: exists
          ? prev.completedRecentTodos.filter((t) => t !== id)
          : [...prev.completedRecentTodos, id],
      };
    });
  };

  const resetRecentTodos = () => {
    setState((prev) => ({
      ...prev,
      completedRecentTodos: [],
    }));
  };

  const toggleLabyrinthToken = (id: string) => {
    setState((prev) => {
      const exists = prev.completedLabyrinthTokens.includes(id);
      return {
        ...prev,
        completedLabyrinthTokens: exists
          ? prev.completedLabyrinthTokens.filter((t) => t !== id)
          : [...prev.completedLabyrinthTokens, id],
      };
    });
  };

  const resetLabyrinthTokens = () => {
    setState((prev) => ({
      ...prev,
      completedLabyrinthTokens: DEFAULT_COMPLETED_LABYRINTH_TOKENS,
    }));
  };

  const toggleSoldSellItem = (id: number) => {
    setState((prev) => {
      const exists = prev.soldSellListIds.includes(id);
      return {
        ...prev,
        soldSellListIds: exists
          ? prev.soldSellListIds.filter((s) => s !== id)
          : [...prev.soldSellListIds, id],
      };
    });
  };

  const resetSoldSellItems = () => {
    setState((prev) => ({
      ...prev,
      soldSellListIds: DEFAULT_SOLD_IDS,
    }));
  };

  const setNotes = (notes: string) => {
    setState((prev) => ({ ...prev, notes }));
  };

  const exportJson = () => JSON.stringify(state, null, 2);

  const importJson = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as Partial<PersistedState>;
      if (!Array.isArray(parsed.checklist)) return false;
      setState({
        checklist: parsed.checklist,
        completedGuideSteps: parsed.completedGuideSteps ?? [],
        completedRecentTodos: parsed.completedRecentTodos ?? [],
        completedLabyrinthTokens: Array.from(
          new Set([
            ...DEFAULT_COMPLETED_LABYRINTH_TOKENS,
            ...(Array.isArray(parsed.completedLabyrinthTokens)
              ? parsed.completedLabyrinthTokens
              : []),
          ])
        ),
        soldSellListIds: Array.isArray(parsed.soldSellListIds)
          ? parsed.soldSellListIds
          : DEFAULT_STATE.soldSellListIds,
        notes: parsed.notes ?? '',
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetAll = () => setState(DEFAULT_STATE);

  return {
    state,
    toggleChecklist,
    toggleGuideStep,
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
  };
}
