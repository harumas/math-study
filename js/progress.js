const STORAGE_KEY = 'math-study-progress';

const TOTAL_DAYS = 35;

const DAY_TITLES = [
  // Unit 1: 導入と初等関数 (Days 1-5)
  '数の拡張',
  '指数・対数関数',
  '三角関数',
  '複素数とオイラーの公式',
  '複素数の行列表現',
  // Unit 2: ベクトル (Days 6-11)
  'ベクトルの基本と演算',
  '内積',
  '外積',
  '一次独立・基底・次元',
  'n次元体積と行列式への橋渡し',
  '部分空間',
  // Unit 3: 行列 (Days 12-19)
  '行列の基本と演算',
  '行列の積',
  '掃き出し法と連立方程式',
  '行列式',
  '線形変換',
  '逆行列と正則行列',
  '直交行列',
  '基底変換と変換の合成',
  // Unit 4: 固有値・対角化 (Days 20-25)
  '固有値と固有ベクトル I',
  '固有値と固有ベクトル II',
  '行列の対角化',
  '実対称行列',
  '二次形式と応用',
  'アフィン変換とホモジニアス座標',
  // Unit 5: 3D回転 (Days 26-30)
  '3D回転行列',
  'オイラー角とジンバルロック',
  '回転ベクトルとロドリゲス',
  'クォータニオン I',
  'クォータニオン II：回転とSLERP',
  // Unit 6: ゲーム数学応用 (Days 31-35)
  '重心座標と補間',
  '特異値分解（SVD）',
  'スプライン・ベジェ曲線',
  '双対クォータニオン',
  'まとめ：ゲームエンジンの数学',
];

const UNIT_RANGES = [
  { name: 'Unit 1: 導入と初等関数', start: 1, end: 5 },
  { name: 'Unit 2: ベクトル', start: 6, end: 11 },
  { name: 'Unit 3: 行列', start: 12, end: 19 },
  { name: 'Unit 4: 固有値・対角化', start: 20, end: 25 },
  { name: 'Unit 5: 3D回転', start: 26, end: 30 },
  { name: 'Unit 6: ゲーム数学応用', start: 31, end: 35 },
];

function getDefaultProgress() {
  const days = {};
  for (let i = 1; i <= TOTAL_DAYS; i++) {
    days[i] = { status: 'not-started', quizScore: null, quizTotal: null, lastVisited: null };
  }
  return { version: 1, days, lastDay: null };
}

export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data.version === 1) return data;
    }
  } catch (e) { /* ignore */ }
  return getDefaultProgress();
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markDayVisited(day) {
  const p = getProgress();
  if (p.days[day].status === 'not-started') {
    p.days[day].status = 'in-progress';
  }
  p.days[day].lastVisited = new Date().toISOString().slice(0, 10);
  p.lastDay = day;
  saveProgress(p);
}

export function markDayCompleted(day, score, total) {
  const p = getProgress();
  p.days[day].status = 'completed';
  p.days[day].quizScore = score;
  p.days[day].quizTotal = total;
  p.days[day].lastVisited = new Date().toISOString().slice(0, 10);
  saveProgress(p);
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCompletedCount() {
  const p = getProgress();
  return Object.values(p.days).filter(d => d.status === 'completed').length;
}

export { DAY_TITLES, UNIT_RANGES, TOTAL_DAYS };
