# AGENTS.md

Milky Way Idle (`xavierma`) personal strategy dashboard and status-check workspace.

## Data sources

- [`src/data/recentTodo.ts`](src/data/recentTodo.ts): current phase, active goals, task triage rules, labyrinth token queue (`LABYRINTH_TOKEN_QUEUE`), and deferred triggers. Read this first before any status check.
- [`src/data/accountData.ts`](src/data/accountData.ts): account snapshot, skill levels, loadouts, stale market orders, guild and house state.
- [`src/data/sellList.ts`](src/data/sellList.ts): verified clearance sell list.

## Browser status check

Triggers: "看看现在什么情况", "查状态", `/browser`.

1. Read `src/data/recentTodo.ts` first to anchor on current goals, thresholds, and conditional triggers.
2. Inspect the live game read-only via the `browser` subagent, checking only these decision-relevant panels:
   - **挂机与队列**：当前地图/队伍质量与产出效率（收益/h、经验/h、稳定性对比目标图）、队列内容、关键技能等级、低库存关键耗材。给出**是否建议继续挂 / 是否需要补货或换图**的明确判断。
   - **任务面板（Tasks）**：读取全部当前任务、进度与代币奖励，按两态输出**建议做**与**建议删**清单。
   - **迷宫面板（Labyrinth）**：检查入场券与倒计时、当前迷宫代币数，对照 `LABYRINTH_TOKEN_QUEUE` 判断**能否进本、够不够点队列下一项**。
   - **市场与资金（Market）**：检查现钞、已成交待领回款、重点挂单与滞销单是否需改价、以及队列点金料/清仓进度。
   - **Todo 条件触发项**：核对 `src/data/recentTodo.ts` 中的时效或价格触发条件（如冲级进度、周五试炼、观望物价等）。
3. Report in Chinese, leading with actionable conclusions grouped by decision area（挂机评估 / 立刻可做 / 任务做删 / 迷宫与市场）. End every checked area with a clear judgment or next action. Focus strictly on decision signals—omit transient telemetry such as real-time HP/MP, enemy HP, unread chat or badge counts, and healthy plugin/console status.

## Dashboard sync

When asked to sync or update the repo data:

1. Update `src/data/recentTodo.ts` (and `src/data/accountData.ts` / `src/data/sellList.ts` when changed).
2. Run `npm run build` to verify TypeScript and Vite build succeed.
