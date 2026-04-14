import { getProgress, markDayVisited, resetProgress, getCompletedCount, DAY_TITLES, UNIT_RANGES, TOTAL_DAYS } from './progress.js';
import { renderDay } from './renderer.js';

let currentDay = null;
let overlay = null;

// --- Unit module loaders ---
const unitLoaders = {
  1: () => import('./days/unit1-prerequisites.js'),
  2: () => import('./days/unit2-vectors.js'),
  3: () => import('./days/unit3-matrices.js'),
  4: () => import('./days/unit4-eigen.js'),
  5: () => import('./days/unit5-rotations.js'),
  6: () => import('./days/unit6-gamemath.js'),
};

function getUnitForDay(day) {
  for (const u of UNIT_RANGES) {
    if (day >= u.start && day <= u.end) {
      return UNIT_RANGES.indexOf(u) + 1;
    }
  }
  return 1;
}

// --- Sidebar ---
function buildSidebar() {
  const list = document.getElementById('day-list');
  const progress = getProgress();
  list.innerHTML = '';

  for (const unit of UNIT_RANGES) {
    const label = document.createElement('div');
    label.className = 'day-group-label';
    label.textContent = unit.name;
    list.appendChild(label);

    for (let d = unit.start; d <= unit.end; d++) {
      const item = document.createElement('div');
      item.className = 'day-item' + (d === currentDay ? ' active' : '');
      item.dataset.day = d;

      const status = document.createElement('span');
      status.className = 'day-status ' + (progress.days[d]?.status || 'not-started');

      const num = document.createElement('span');
      num.className = 'day-number';
      num.textContent = d;

      const name = document.createElement('span');
      name.className = 'day-name';
      name.textContent = DAY_TITLES[d - 1];

      item.append(status, num, name);
      item.addEventListener('click', () => navigateToDay(d));
      list.appendChild(item);
    }
  }
}

function updateProgressSummary() {
  const count = getCompletedCount();
  document.getElementById('progress-summary').textContent = `${count}/${TOTAL_DAYS} 完了`;
}

// --- Navigation ---
async function navigateToDay(day) {
  if (day < 1 || day > TOTAL_DAYS) return;
  currentDay = day;
  window.location.hash = `#day/${day}`;
  await loadDay(day);
}

async function loadDay(day) {
  const welcome = document.getElementById('welcome-screen');
  const content = document.getElementById('day-content');
  welcome.classList.add('hidden');
  content.classList.remove('hidden');

  document.getElementById('day-label').textContent = `Day ${day} / ${TOTAL_DAYS}`;
  document.getElementById('day-title').textContent = DAY_TITLES[day - 1];

  // Nav buttons
  const prevBtn = document.getElementById('prev-day');
  const nextBtn = document.getElementById('next-day');
  prevBtn.disabled = day <= 1;
  nextBtn.disabled = day >= TOTAL_DAYS;
  prevBtn.onclick = () => navigateToDay(day - 1);
  nextBtn.onclick = () => navigateToDay(day + 1);

  // Load unit module
  const unitNum = getUnitForDay(day);
  try {
    const mod = await unitLoaders[unitNum]();
    const dayData = mod.default?.[day] || mod.days?.[day];
    if (dayData) {
      renderDay(dayData, document.getElementById('lesson-area'));
    } else {
      document.getElementById('lesson-area').innerHTML =
        `<p style="color:var(--text-secondary)">Day ${day} のコンテンツは準備中です...</p>`;
    }
  } catch (e) {
    console.error('Failed to load day', day, e);
    document.getElementById('lesson-area').innerHTML =
      `<p style="color:var(--text-secondary)">Day ${day} のコンテンツは準備中です...</p>`;
  }

  markDayVisited(day);
  buildSidebar();
  updateProgressSummary();

  // Scroll to top
  document.getElementById('main-content').scrollTop = 0;
  window.scrollTo(0, 0);
}

function showWelcome() {
  currentDay = null;
  document.getElementById('welcome-screen').classList.remove('hidden');
  document.getElementById('day-content').classList.add('hidden');
  window.location.hash = '';
  buildSidebar();
}

// --- Hash routing ---
function handleHashChange() {
  const hash = window.location.hash;
  const match = hash.match(/^#day\/(\d+)$/);
  if (match) {
    const day = parseInt(match[1], 10);
    if (day >= 1 && day <= TOTAL_DAYS) {
      currentDay = day;
      loadDay(day);
      return;
    }
  }
  showWelcome();
}

// --- Theme ---
function initTheme() {
  const saved = localStorage.getItem('math-study-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next === 'dark' ? '' : next);
    if (next === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem('math-study-theme');
    } else {
      localStorage.setItem('math-study-theme', next);
    }
  });
}

// --- Mobile sidebar ---
function initSidebarToggle() {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebar-toggle');

  toggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    if (isOpen) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.remove();
        overlay = null;
      });
      document.getElementById('app-container').appendChild(overlay);
    } else if (overlay) {
      overlay.remove();
      overlay = null;
    }
  });
}

// --- Keyboard navigation ---
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft' && currentDay > 1) navigateToDay(currentDay - 1);
    if (e.key === 'ArrowRight' && currentDay < TOTAL_DAYS) navigateToDay(currentDay + 1);
  });
}

// --- Init ---
function init() {
  buildSidebar();
  updateProgressSummary();
  initTheme();
  initSidebarToggle();
  initKeyboard();

  document.getElementById('start-btn').addEventListener('click', () => {
    const progress = getProgress();
    const resumeDay = progress.lastDay || 1;
    navigateToDay(resumeDay);
  });

  window.addEventListener('hashchange', handleHashChange);
  handleHashChange();
}

document.addEventListener('DOMContentLoaded', init);
