// ==UserScript==
// @name         寻队助手 (MWI Party Score)
// @namespace    https://www.milkywayidle.com/
// @version      1.7.1
// @description  在「寻找队伍」顶部放 1 个「🔍 查本页分数」按钮，串行逐个查询当前页面所有未缓存队员的战斗等级、战斗着装评分、主武器与三件饰品图标（零额外请求，24h 本地缓存，资料弹窗置顶分数）。
// @author       cody
// @match        https://www.milkywayidle.com/*
// @match        https://test.milkywayidle.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  const CACHE_KEY = 'mwi_party_score_cache_v2';
  const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 缓存 24 小时
  const INSPECT_TIMEOUT_MS = 3500;          // 单人查分最长等待时间
  const GEAR_SCORE_GRACE_MS = 1000;         // 看到战斗等级后，最多再等插件算出着装评分的时间
  const BETWEEN_MEMBERS_MS = 800;           // 串行逐个查分的温和间隔（> 内置 600ms 冷却）

  // 分数等级分档（绿色最醒目 = 可直接加入；阈值可按自己常打的图随时改）
  const SCORE_TIERS = [
    {
      min: 9000,
      tag: '★大佬',
      bg: 'rgba(16, 185, 129, 0.92)',
      border: '#fcd34d',
      text: '#ffffff',
      shadow: '0 0 8px rgba(16, 185, 129, 0.55)',
    },
    {
      min: 6000,
      tag: '✓可进',
      bg: 'rgba(22, 163, 74, 0.88)',
      border: '#4ade80',
      text: '#ffffff',
      shadow: '0 0 6px rgba(74, 222, 128, 0.4)',
    },
    {
      min: 3500,
      tag: '一般',
      bg: 'rgba(30, 64, 175, 0.45)',
      border: '#60a5fa',
      text: '#dbeafe',
      shadow: 'none',
    },
    {
      min: 0,
      tag: '偏低',
      bg: 'rgba(127, 29, 29, 0.42)',
      border: 'rgba(248, 113, 113, 0.55)',
      text: '#fecaca',
      shadow: 'none',
    },
  ];

  // ---------------- 样式注入 ----------------
  const style = document.createElement('style');
  style.textContent = `
    .mwi-ps-wrap {
      display: flex;
      align-items: center;
      margin-top: 4px;
      flex-shrink: 0;
    }
    .mwi-ps-badge {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 7px;
      font-size: 12px;
      line-height: 16px;
      font-weight: 600;
      border-radius: 5px;
      border: 1px solid rgba(148, 163, 184, 0.45);
      background: rgba(30, 41, 59, 0.88);
      color: #e2e8f0;
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
      width: fit-content;
      flex: 0 0 auto;
      transition: filter 0.15s ease, transform 0.1s ease;
    }
    .mwi-ps-badge:hover {
      filter: brightness(1.18);
    }
    .mwi-ps-gear-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px dashed rgba(148, 163, 184, 0.25);
    }
    .mwi-ps-gear-sep {
      width: 1px;
      height: 26px;
      background: rgba(148, 163, 184, 0.35);
      margin: 0 3px;
    }
    .mwi-ps-item {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 6px;
      border: 1px solid rgba(148, 163, 184, 0.4);
      background: rgba(15, 23, 42, 0.78);
      flex-shrink: 0;
    }
    .mwi-ps-item.is-weapon {
      width: 40px;
      height: 40px;
      border-color: rgba(129, 140, 248, 0.7);
      background: rgba(30, 27, 75, 0.7);
    }
    .mwi-ps-item.is-empty {
      opacity: 0.38;
      font-size: 12px;
      color: #94a3b8;
    }
    .mwi-ps-item svg {
      width: 30px;
      height: 30px;
    }
    .mwi-ps-item.is-weapon svg {
      width: 34px;
      height: 34px;
    }
    .mwi-ps-enh {
      position: absolute;
      top: 0px;
      left: 2px;
      font-size: 11px;
      line-height: 12px;
      font-weight: 700;
      color: #fcd34d;
      text-shadow: 0 1px 2px #000, 0 0 3px #000;
      pointer-events: none;
    }
    .mwi-ps-global-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-left: 8px;
      padding: 6px 12px;
      font-size: 13px;
      line-height: 18px;
      font-weight: 600;
      border-radius: 6px;
      border: 1px solid rgba(99, 102, 241, 0.75);
      background: rgba(67, 56, 202, 0.75);
      color: #eef2ff;
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
      flex: 0 0 auto;
      transition: filter 0.15s ease, transform 0.1s ease;
    }
    .mwi-ps-global-btn:hover {
      filter: brightness(1.15);
    }
    .mwi-ps-global-btn[data-running="1"] {
      border-color: rgba(244, 63, 94, 0.8);
      background: rgba(190, 18, 60, 0.8);
      color: #fff1f2;
    }
    .mwi-ps-top-banner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 6px 0 8px;
      padding: 6px 12px;
      border-radius: 8px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(148, 163, 184, 0.35);
      font-size: 13px;
      font-weight: 600;
      color: #f8fafc;
    }
    /* 静默查分期间临时隐藏弹窗和浮窗，避免闪屏（不禁用 pointer-events） */
    body.mwi-ps-silent-inspect [class*="SharableProfile_modalContainer__"],
    body.mwi-ps-silent-inspect [class*="SharableProfile_background__"],
    body.mwi-ps-silent-inspect .MuiTooltip-popper {
      opacity: 0 !important;
      transition: none !important;
    }
  `;
  document.head.appendChild(style);

  // ---------------- 缓存读写 ----------------
  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      const now = Date.now();
      let dirty = false;
      for (const k of Object.keys(parsed)) {
        if (!parsed[k] || now - parsed[k].updatedAt > CACHE_TTL_MS) {
          delete parsed[k];
          dirty = true;
        }
      }
      if (dirty) localStorage.setItem(CACHE_KEY, JSON.stringify(parsed));
      return parsed;
    } catch {
      return {};
    }
  }

  let scoreCache = loadCache();

  function savePlayerScore(name, data) {
    const clean = (name || '').trim();
    if (!clean) return;
    const prev = scoreCache[clean] || {};
    scoreCache[clean] = {
      combatLevel: data.combatLevel ?? prev.combatLevel ?? null,
      gearScore: data.gearScore ?? prev.gearScore ?? null,
      gear: data.gear ?? prev.gear ?? null,
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(scoreCache));
    } catch {
      // ignore quota error
    }
  }

  function getTierStyle(gearScore) {
    const num = typeof gearScore === 'number' ? gearScore : -1;
    for (const t of SCORE_TIERS) {
      if (num >= t.min) return t;
    }
    return SCORE_TIERS[SCORE_TIERS.length - 1];
  }

  function formatNumber(n) {
    if (typeof n !== 'number' || Number.isNaN(n)) return '?';
    return n.toLocaleString('en-US');
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // ---------------- 资料弹窗解析（概览 + 装备） ----------------
  function findProfileModal() {
    return document.querySelector('[class*="SharableProfile_modalContainer__"]');
  }

  function parseProfileOverview(modal) {
    if (!modal) return null;

    const nameEl = modal.querySelector('[class*="SharableProfile_header__"] [data-name]');
    const name = (nameEl?.getAttribute('data-name') || nameEl?.textContent || '').trim();

    let combatLevel = null;
    const statRows = modal.querySelectorAll('[class*="SharableProfile_statRow__"]');
    for (const row of statRows) {
      const label = (row.querySelector('[class*="SharableProfile_statLabel__"]')?.textContent || '').trim();
      if (label === '战斗等级' || label === 'Combat Level') {
        const val = (row.querySelector('[class*="SharableProfile_statValue__"]')?.textContent || '').replace(/,/g, '').trim();
        if (val) combatLevel = Math.floor(parseFloat(val));
        break;
      }
    }

    let gearScore = null;
    const scoreRow = modal.querySelector('#toggleScores_profile');
    const scoreSourceText = scoreRow ? scoreRow.textContent || '' : modal.textContent || '';
    const gearMatch = scoreSourceText.match(
      /(?:战斗着装评分|战斗评分|Combat\s*Gear\s*Score|Combat\s*Score)\s*[:：]?\s*([\d,]+)/i
    );
    if (gearMatch) {
      gearScore = parseInt(gearMatch[1].replace(/,/g, ''), 10);
    }

    return { name, combatLevel, gearScore };
  }

  function parseEquipmentSlot(slotEl) {
    if (!slotEl || slotEl.className.includes('SharableProfile_empty__')) return null;
    const svg = slotEl.querySelector('svg[role="img"]');
    const use = slotEl.querySelector('svg use');
    const href = use?.getAttribute('href') || use?.getAttribute('xlink:href') || '';
    if (!href) return null;
    const label = (svg?.getAttribute('aria-label') || '').trim();
    const enh = (slotEl.querySelector('[class*="Item_enhancementLevel__"]')?.textContent || '').trim();
    return { label, href, enh };
  }

  function parseProfileEquipment(modal) {
    if (!modal) return null;
    const slots = modal.querySelectorAll('[class*="SharableProfile_equipmentSlot__"]');
    if (!slots.length) return null;

    // 按固定网格坐标定位：主武器(row2,col1)、项链(row1,col5)、耳环(row2,col5)、戒指(row3,col5)
    let weapon = null;
    let neck = null;
    let earrings = null;
    let ring = null;

    for (const s of slots) {
      const r = s.style.gridRowStart;
      const c = s.style.gridColumnStart;
      if (r === '2' && c === '1') weapon = parseEquipmentSlot(s);
      else if (r === '1' && c === '5') neck = parseEquipmentSlot(s);
      else if (r === '2' && c === '5') earrings = parseEquipmentSlot(s);
      else if (r === '3' && c === '5') ring = parseEquipmentSlot(s);
    }

    return { weapon, neck, earrings, ring };
  }

  async function readEquipmentFromOpenModal(modal) {
    if (!modal) return null;
    // 如果已经在装备页，直接读
    let gear = parseProfileEquipment(modal);
    if (gear) return gear;

    // 切到「装备 / Equipment」标签（纯前端切换，零额外请求）
    const equipTab = Array.from(modal.querySelectorAll('[role="tablist"] button[role="tab"]')).find((b) =>
      /装备|Equipment/i.test((b.textContent || '').trim())
    );
    if (!equipTab) return null;
    equipTab.click();

    for (let i = 0; i < 10; i++) {
      await sleep(40);
      gear = parseProfileEquipment(modal);
      if (gear) return gear;
    }
    return null;
  }

  function injectProfileTopBanner(modal, parsed) {
    if (!modal || !parsed || (parsed.combatLevel == null && parsed.gearScore == null)) return;
    if (document.body.classList.contains('mwi-ps-silent-inspect')) return;

    let banner = modal.querySelector('.mwi-ps-top-banner');
    const scoreText = parsed.gearScore != null ? formatNumber(parsed.gearScore) : '计算中...';
    const levelText = parsed.combatLevel != null ? `Lv.${parsed.combatLevel}` : '-';
    const html = `<span>战斗等级: <strong>${levelText}</strong></span><span>·</span><span>战斗着装评分: <strong style="color:#fcd34d">${scoreText}</strong></span>`;

    if (banner) {
      if (banner.innerHTML !== html) banner.innerHTML = html;
      return;
    }

    banner = document.createElement('div');
    banner.className = 'mwi-ps-top-banner';
    banner.innerHTML = html;

    const header = modal.querySelector('[class*="SharableProfile_header__"]');
    if (header && header.parentElement) {
      header.insertAdjacentElement('afterend', banner);
    } else {
      const content = modal.querySelector('[class*="SharableProfile_modalContent__"]') || modal;
      content.prepend(banner);
    }
  }

  function closeProfileModal() {
    const closeBtn = document.querySelector('[class*="SharableProfile_closeButton__"]');
    if (closeBtn) {
      closeBtn.click();
      return true;
    }
    return false;
  }

  function dismissAnyTooltip() {
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window }));
    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window }));
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
  }

  function triggerProfileButtonReactClick(expectedPlayerName) {
    const menus = document.querySelectorAll('[class*="FindParty_partySlotMenu__"]');
    for (const menu of menus) {
      const menuNameEl = menu.querySelector('[data-name]');
      const menuName = (menuNameEl?.getAttribute('data-name') || '').trim();
      if (expectedPlayerName && menuName && menuName !== expectedPlayerName) {
        continue;
      }
      const btn = menu.querySelector('[class*="FindParty_actionButtons__"] button');
      if (!btn) continue;

      const propsKey = Reflect.ownKeys(btn).find(
        (k) => typeof k === 'string' && k.startsWith('__reactProps$')
      );
      if (propsKey && typeof btn[propsKey]?.onClick === 'function') {
        btn[propsKey].onClick({
          preventDefault() {},
          stopPropagation() {},
          target: btn,
          currentTarget: btn,
        });
        return true;
      }
      btn.click();
      return true;
    }
    return false;
  }

  // ---------------- 徽章与装备图标渲染 ----------------
  function getFullPlayerName(charNameEl) {
    const dataNameEl = charNameEl.querySelector('[data-name]');
    const attr = dataNameEl?.getAttribute('data-name');
    if (attr) return attr.trim();
    const clone = charNameEl.cloneNode(true);
    clone.querySelectorAll('.mwi-ps-wrap, svg, img').forEach((el) => el.remove());
    return (clone.textContent || '').trim();
  }

  function createGearIconNode(item, emptyLabel, isWeapon) {
    const box = document.createElement('span');
    box.className = 'mwi-ps-item' + (isWeapon ? ' is-weapon' : '') + (!item ? ' is-empty' : '');

    if (!item || !item.href) {
      box.textContent = emptyLabel;
      box.title = `${emptyLabel}：空`;
      return box;
    }

    const titleParts = [item.label || emptyLabel];
    if (item.enh) titleParts.push(item.enh);
    box.title = titleParts.join(' ');

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', item.label || emptyLabel);
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', item.href);
    svg.appendChild(use);
    box.appendChild(svg);

    if (item.enh) {
      const enhEl = document.createElement('span');
      enhEl.className = 'mwi-ps-enh';
      enhEl.textContent = item.enh;
      box.appendChild(enhEl);
    }

    return box;
  }

  function renderSlotGearRow(slot, playerName) {
    if (!slot) return;
    const cached = scoreCache[playerName];
    const gear = cached?.gear;
    let row = slot.querySelector('.mwi-ps-gear-row');

    if (!gear || (!gear.weapon && !gear.neck && !gear.earrings && !gear.ring)) {
      if (row) row.remove();
      return;
    }

    const sig = JSON.stringify(gear);
    if (row && row.dataset.sig === sig) return;

    if (!row) {
      row = document.createElement('div');
      row.className = 'mwi-ps-gear-row';
      row.addEventListener('click', (e) => e.stopPropagation());
      slot.appendChild(row);
    }

    row.dataset.sig = sig;
    row.innerHTML = '';
    row.appendChild(createGearIconNode(gear.weapon, '武', true));

    const sep = document.createElement('span');
    sep.className = 'mwi-ps-gear-sep';
    row.appendChild(sep);

    row.appendChild(createGearIconNode(gear.neck, '链', false));
    row.appendChild(createGearIconNode(gear.earrings, '耳', false));
    row.appendChild(createGearIconNode(gear.ring, '戒', false));
  }

  function updateBadgeDisplay(badge, playerName) {
    const cached = scoreCache[playerName];
    badge.dataset.loading = '0';
    const wrap = badge.parentElement;
    if (cached && (cached.gearScore != null || cached.combatLevel != null)) {
      const tier = getTierStyle(cached.gearScore);
      const lv = cached.combatLevel != null ? `Lv.${cached.combatLevel}` : '';
      const gs = cached.gearScore != null ? formatNumber(cached.gearScore) : '无评分';
      const label = cached.gearScore != null ? `${tier.tag} · ${[lv, gs].filter(Boolean).join(' · ')}` : lv;
      badge.textContent = label;
      badge.style.display = 'inline-flex';
      if (wrap && wrap.classList.contains('mwi-ps-wrap')) wrap.style.display = 'flex';
      badge.style.background = tier.bg;
      badge.style.borderColor = tier.border;
      badge.style.color = tier.text;
      badge.style.boxShadow = tier.shadow || 'none';
      const minsAgo = Math.max(0, Math.round((Date.now() - cached.updatedAt) / 60000));
      badge.title = `${playerName}（${tier.tag}）\n战斗等级: ${cached.combatLevel ?? '-'}\n战斗着装评分: ${gs}\n缓存于 ${minsAgo} 分钟前（点击可单独刷新）`;
    } else {
      badge.style.display = 'none';
      if (wrap && wrap.classList.contains('mwi-ps-wrap')) wrap.style.display = 'none';
      badge.textContent = '';
      badge.style.boxShadow = 'none';
    }
    const slot = badge.closest('[class*="FindParty_partySlot__"]');
    renderSlotGearRow(slot, playerName);
  }

  let isRunning = false;
  let stopRequested = false;

  function findLiveMemberElements(playerName) {
    const findParty = document.querySelector('[class*="FindParty_findParty__"]');
    if (!findParty) return null;
    const slots = findParty.querySelectorAll(
      '[class*="FindParty_partySlot__"]:not([class*="FindParty_empty__"])'
    );
    for (const slot of slots) {
      const charNameEl = slot.querySelector('[class*="CharacterName_characterName__"]');
      if (!charNameEl) continue;
      if (getFullPlayerName(charNameEl) === playerName) {
        const badge = slot.querySelector('.mwi-ps-badge') || null;
        return { charNameEl, badge };
      }
    }
    return null;
  }

  async function inspectSingleMember(playerName, charNameEl, badge) {
    if (!document.contains(charNameEl)) {
      const live = findLiveMemberElements(playerName);
      if (!live) return false;
      charNameEl = live.charNameEl;
      badge = live.badge || badge;
    }

    if (badge) {
      badge.dataset.loading = '1';
      badge.style.display = 'inline-flex';
      if (badge.parentElement?.classList.contains('mwi-ps-wrap')) {
        badge.parentElement.style.display = 'flex';
      }
      badge.style.background = 'rgba(30, 41, 59, 0.88)';
      badge.style.borderColor = 'rgba(148, 163, 184, 0.45)';
      badge.style.color = '#e2e8f0';
      badge.textContent = '查询中...';
    }

    const startTime = Date.now();
    let clickedProfile = false;
    let retriedNameClick = false;
    let combatSeenAt = null;
    let bestData = null;

    if (findProfileModal()) {
      closeProfileModal();
      await sleep(120);
    }
    if (document.querySelector('[class*="FindParty_partySlotMenu__"]')) {
      dismissAnyTooltip();
      await sleep(120);
    }

    charNameEl.click();
    // 必须等 MUI Tooltip 浮窗完成挂载与初始化（实测 220ms 100% 稳开）
    await sleep(220);

    while (Date.now() - startTime < INSPECT_TIMEOUT_MS) {
      if (stopRequested) break;

      if (!clickedProfile) {
        if (triggerProfileButtonReactClick(playerName)) {
          clickedProfile = true;
          await sleep(70);
          continue;
        }
        if (!retriedNameClick && Date.now() - startTime >= 500) {
          retriedNameClick = true;
          charNameEl.click();
          await sleep(220);
          continue;
        }
      }

      await sleep(70);

      const modal = findProfileModal();
      if (modal) {
        const parsed = parseProfileOverview(modal);
        if (parsed && (!parsed.name || parsed.name === playerName)) {
          bestData = parsed;
          const ready =
            parsed.gearScore != null ||
            (parsed.combatLevel != null && combatSeenAt && Date.now() - combatSeenAt >= GEAR_SCORE_GRACE_MS);

          if (parsed.combatLevel != null && !combatSeenAt) {
            combatSeenAt = Date.now();
          }

          if (ready) {
            // 关弹窗前顺手切「装备」标签读主武器 + 三件饰品（纯本地切换，无额外请求）
            const gear = await readEquipmentFromOpenModal(modal);
            savePlayerScore(playerName, { ...parsed, gear });
            closeProfileModal();
            dismissAnyTooltip();
            await sleep(180);
            return true;
          }
        }
      }
    }

    if (bestData && (bestData.combatLevel != null || bestData.gearScore != null)) {
      const modal = findProfileModal();
      const gear = modal ? await readEquipmentFromOpenModal(modal) : null;
      savePlayerScore(playerName, { ...bestData, gear });
    }
    closeProfileModal();
    dismissAnyTooltip();
    await sleep(180);
    return false;
  }

  async function runSequentialQueue(tasks, globalBtn) {
    if (isRunning || !tasks.length) return;
    isRunning = true;
    stopRequested = false;

    if (globalBtn) {
      globalBtn.dataset.running = '1';
      globalBtn.textContent = `⏹ 停止 (0/${tasks.length})`;
    }
    document.body.classList.add('mwi-ps-silent-inspect');

    try {
      for (let i = 0; i < tasks.length; i++) {
        if (stopRequested) break;
        const { playerName, charNameEl, badge } = tasks[i];
        if (globalBtn) {
          globalBtn.textContent = `⏹ 停止 (${i + 1}/${tasks.length})`;
        }
        await inspectSingleMember(playerName, charNameEl, badge);
        const live = findLiveMemberElements(playerName);
        if (live?.badge) {
          updateBadgeDisplay(live.badge, playerName);
        } else if (badge) {
          updateBadgeDisplay(badge, playerName);
        }
        if (!stopRequested && i < tasks.length - 1) {
          await sleep(BETWEEN_MEMBERS_MS);
        }
      }
    } finally {
      document.body.classList.remove('mwi-ps-silent-inspect');
      isRunning = false;
      stopRequested = false;
      if (globalBtn) {
        globalBtn.dataset.running = '0';
        globalBtn.textContent = '🔍 查本页分数';
      }
      refreshAllBadges();
    }
  }

  function collectPageMembers(findParty) {
    const slots = findParty.querySelectorAll(
      '[class*="FindParty_partySlot__"]:not([class*="FindParty_empty__"])'
    );
    const seen = new Set();
    const list = [];

    for (const slot of slots) {
      const charNameEl = slot.querySelector('[class*="CharacterName_characterName__"]');
      if (!charNameEl) continue;
      const playerName = getFullPlayerName(charNameEl);
      if (!playerName) continue;

      let wrap = slot.querySelector('.mwi-ps-wrap');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'mwi-ps-wrap';

        const badge = document.createElement('button');
        badge.type = 'button';
        badge.className = 'mwi-ps-badge';
        badge.dataset.player = playerName;
        badge.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isRunning) return;
          const gBtn = document.querySelector('.mwi-ps-global-btn');
          runSequentialQueue([{ playerName, charNameEl, badge }], gBtn);
        });

        wrap.appendChild(badge);
        const gearRow = slot.querySelector('.mwi-ps-gear-row');
        if (gearRow) {
          gearRow.insertAdjacentElement('beforebegin', wrap);
        } else {
          slot.appendChild(wrap);
        }
      }

      const badge = wrap.querySelector('.mwi-ps-badge');
      if (badge) {
        badge.dataset.player = playerName;
        if (badge.dataset.loading !== '1') {
          updateBadgeDisplay(badge, playerName);
        }
        if (!seen.has(playerName)) {
          seen.add(playerName);
          const cached = scoreCache[playerName];
          list.push({
            playerName,
            charNameEl,
            badge,
            cached: Boolean(cached && cached.gear),
          });
        }
      }
    }

    return list;
  }

  function ensureGlobalButton(findParty) {
    if (findParty.querySelector('.mwi-ps-global-btn')) return;

    const createBtn = Array.from(findParty.querySelectorAll('button')).find((b) => {
      const t = (b.textContent || '').trim();
      return t === '创建队伍' || t === 'Create Party';
    });
    if (!createBtn) return;

    const globalBtn = document.createElement('button');
    globalBtn.type = 'button';
    globalBtn.className = 'mwi-ps-global-btn';
    globalBtn.textContent = '🔍 查本页分数';
    globalBtn.title = '串行逐个查询当前页面所有未缓存队员的战斗等级、着装评分、主武器与三件饰品（点击可随时停止）';

    globalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (isRunning) {
        stopRequested = true;
        globalBtn.textContent = '正在停止...';
        return;
      }

      const members = collectPageMembers(findParty);
      const uncached = members.filter((m) => !m.cached);
      const queue = uncached.length > 0 ? uncached : members;
      runSequentialQueue(queue, globalBtn);
    });

    createBtn.insertAdjacentElement('afterend', globalBtn);
  }

  function enhanceFindPartyPage() {
    const findParty = document.querySelector('[class*="FindParty_findParty__"]');
    if (!findParty) return;
    ensureGlobalButton(findParty);
    collectPageMembers(findParty);
  }

  function refreshAllBadges() {
    document.querySelectorAll('.mwi-ps-badge').forEach((badge) => {
      const name = badge.dataset.player;
      if (name && badge.dataset.loading !== '1') {
        updateBadgeDisplay(badge, name);
      }
    });
  }

  // ---------------- 统一节流监听 ----------------
  let scanTimer = null;
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;

      // 1. 被动抓取当前打开的资料弹窗（概览 + 装备）
      const modal = findProfileModal();
      if (modal) {
        const parsed = parseProfileOverview(modal);
        const gear = parseProfileEquipment(modal);
        if (parsed && parsed.name && (parsed.combatLevel != null || parsed.gearScore != null || gear)) {
          savePlayerScore(parsed.name, { ...parsed, gear: gear || undefined });
          injectProfileTopBanner(modal, parsed);
          refreshAllBadges();
        }
      }

      // 2. 渲染顶部唯一按钮 + 已有缓存的分数徽章与装备图标
      enhanceFindPartyPage();
    }, 150);
  }

  const observer = new MutationObserver(scheduleScan);
  observer.observe(document.body, { childList: true, subtree: true });
  scheduleScan();
})();
