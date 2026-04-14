// ===== Vector Operations =====
export function vecAdd(a, b) { return a.map((v, i) => v + b[i]); }
export function vecSub(a, b) { return a.map((v, i) => v - b[i]); }
export function vecScale(s, v) { return v.map(x => s * x); }
export function vecLength(v) { return Math.sqrt(v.reduce((sum, x) => sum + x * x, 0)); }
export function vecNormalize(v) { const l = vecLength(v); return l === 0 ? v : vecScale(1/l, v); }
export function dotProduct(a, b) { return a.reduce((sum, v, i) => sum + v * b[i], 0); }

export function crossProduct(a, b) {
  return [
    a[1]*b[2] - a[2]*b[1],
    a[2]*b[0] - a[0]*b[2],
    a[0]*b[1] - a[1]*b[0],
  ];
}

export function vecAngle(a, b) {
  const d = dotProduct(a, b);
  const la = vecLength(a);
  const lb = vecLength(b);
  if (la === 0 || lb === 0) return 0;
  return Math.acos(Math.max(-1, Math.min(1, d / (la * lb))));
}

export function vecProject(a, b) {
  const d = dotProduct(a, b);
  const lb2 = dotProduct(b, b);
  if (lb2 === 0) return b.map(() => 0);
  return vecScale(d / lb2, b);
}

// ===== Matrix Operations (row-major, array of rows) =====
export function matCreate(rows, cols, fill = 0) {
  return Array.from({ length: rows }, () => new Array(cols).fill(fill));
}

export function matIdentity(n) {
  const m = matCreate(n, n);
  for (let i = 0; i < n; i++) m[i][i] = 1;
  return m;
}

export function matAdd(A, B) { return A.map((row, i) => row.map((v, j) => v + B[i][j])); }
export function matScale(s, A) { return A.map(row => row.map(v => s * v)); }

export function matTranspose(A) {
  const rows = A.length, cols = A[0].length;
  return Array.from({ length: cols }, (_, j) => Array.from({ length: rows }, (_, i) => A[i][j]));
}

export function matMul(A, B) {
  const m = A.length, n = B[0].length, p = B.length;
  const C = matCreate(m, n);
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < p; k++)
        C[i][j] += A[i][k] * B[k][j];
  return C;
}

export function matVecMul(A, v) {
  return A.map(row => row.reduce((sum, a, j) => sum + a * v[j], 0));
}

export function matDeterminant(A) {
  const n = A.length;
  if (n === 1) return A[0][0];
  if (n === 2) return A[0][0]*A[1][1] - A[0][1]*A[1][0];
  if (n === 3) {
    return A[0][0]*(A[1][1]*A[2][2] - A[1][2]*A[2][1])
         - A[0][1]*(A[1][0]*A[2][2] - A[1][2]*A[2][0])
         + A[0][2]*(A[1][0]*A[2][1] - A[1][1]*A[2][0]);
  }
  // General cofactor expansion along first row
  let det = 0;
  for (let j = 0; j < n; j++) {
    const minor = A.slice(1).map(row => [...row.slice(0, j), ...row.slice(j + 1)]);
    det += (j % 2 === 0 ? 1 : -1) * A[0][j] * matDeterminant(minor);
  }
  return det;
}

export function matInverse2x2(A) {
  const det = A[0][0]*A[1][1] - A[0][1]*A[1][0];
  if (Math.abs(det) < 1e-10) return null;
  const d = 1 / det;
  return [
    [ A[1][1]*d, -A[0][1]*d],
    [-A[1][0]*d,  A[0][0]*d],
  ];
}

export function matInverse3x3(A) {
  const det = matDeterminant(A);
  if (Math.abs(det) < 1e-10) return null;
  const d = 1 / det;
  return [
    [(A[1][1]*A[2][2]-A[1][2]*A[2][1])*d, (A[0][2]*A[2][1]-A[0][1]*A[2][2])*d, (A[0][1]*A[1][2]-A[0][2]*A[1][1])*d],
    [(A[1][2]*A[2][0]-A[1][0]*A[2][2])*d, (A[0][0]*A[2][2]-A[0][2]*A[2][0])*d, (A[0][2]*A[1][0]-A[0][0]*A[1][2])*d],
    [(A[1][0]*A[2][1]-A[1][1]*A[2][0])*d, (A[0][1]*A[2][0]-A[0][0]*A[2][1])*d, (A[0][0]*A[1][1]-A[0][1]*A[1][0])*d],
  ];
}

// ===== Eigenvalues for 2x2 =====
export function eigenvalues2x2(A) {
  const tr = A[0][0] + A[1][1];
  const det = A[0][0]*A[1][1] - A[0][1]*A[1][0];
  const disc = tr*tr - 4*det;
  if (disc >= 0) {
    const sq = Math.sqrt(disc);
    return [(tr + sq) / 2, (tr - sq) / 2];
  }
  // Complex eigenvalues: return {real, imag}
  const sq = Math.sqrt(-disc);
  return [
    { real: tr/2, imag: sq/2 },
    { real: tr/2, imag: -sq/2 },
  ];
}

export function eigenvectors2x2(A) {
  const evs = eigenvalues2x2(A);
  if (typeof evs[0] === 'object') return null; // Complex case
  return evs.map(lambda => {
    // (A - lambda*I)v = 0
    const a = A[0][0] - lambda;
    const b = A[0][1];
    if (Math.abs(b) > 1e-10) return vecNormalize([-b, a]);
    if (Math.abs(a) > 1e-10) return [0, 1];
    return [1, 0];
  });
}

// ===== Gaussian Elimination (step-by-step) =====
export function gaussianElimination(augmented) {
  const m = augmented.map(row => [...row]);
  const steps = [{ matrix: m.map(r => [...r]), description: '初期状態' }];
  const rows = m.length, cols = m[0].length;
  let pivotRow = 0;

  for (let col = 0; col < cols - 1 && pivotRow < rows; col++) {
    // Find pivot
    let maxRow = pivotRow;
    for (let r = pivotRow + 1; r < rows; r++) {
      if (Math.abs(m[r][col]) > Math.abs(m[maxRow][col])) maxRow = r;
    }
    if (Math.abs(m[maxRow][col]) < 1e-10) continue;

    if (maxRow !== pivotRow) {
      [m[pivotRow], m[maxRow]] = [m[maxRow], m[pivotRow]];
      steps.push({ matrix: m.map(r => [...r]), description: `R${pivotRow+1} ↔ R${maxRow+1}` });
    }

    // Eliminate below
    for (let r = pivotRow + 1; r < rows; r++) {
      if (Math.abs(m[r][col]) < 1e-10) continue;
      const factor = m[r][col] / m[pivotRow][col];
      for (let c = col; c < cols; c++) {
        m[r][c] -= factor * m[pivotRow][c];
      }
      const fStr = factor === Math.round(factor) ? factor : factor.toFixed(2);
      steps.push({ matrix: m.map(r => [...r]), description: `R${r+1} -= ${fStr} × R${pivotRow+1}` });
    }
    pivotRow++;
  }

  return steps;
}

// ===== Gram-Schmidt =====
export function gramSchmidt(vectors) {
  const result = [];
  for (const v of vectors) {
    let u = [...v];
    for (const e of result) {
      const proj = vecProject(v, e);
      u = vecSub(u, proj);
    }
    const len = vecLength(u);
    if (len > 1e-10) result.push(vecScale(1/len, u));
  }
  return result;
}

// ===== Rotation Matrices =====
export function rotationMatrix2D(theta) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return [[c, -s], [s, c]];
}

export function rotationMatrix3Dx(theta) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return [[1,0,0],[0,c,-s],[0,s,c]];
}

export function rotationMatrix3Dy(theta) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return [[c,0,s],[0,1,0],[-s,0,c]];
}

export function rotationMatrix3Dz(theta) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return [[c,-s,0],[s,c,0],[0,0,1]];
}

// Rodrigues' rotation formula: rotate v around unit axis n by angle theta
export function rodriguesRotation(v, n, theta) {
  const c = Math.cos(theta), s = Math.sin(theta);
  const d = dotProduct(v, n);
  const cr = crossProduct(n, v);
  return vecAdd(vecAdd(vecScale(c, v), vecScale(s, cr)), vecScale(d*(1-c), n));
}

// ===== Quaternion Operations =====
// Quaternion as [w, x, y, z]
export function quatMul(q1, q2) {
  return [
    q1[0]*q2[0] - q1[1]*q2[1] - q1[2]*q2[2] - q1[3]*q2[3],
    q1[0]*q2[1] + q1[1]*q2[0] + q1[2]*q2[3] - q1[3]*q2[2],
    q1[0]*q2[2] - q1[1]*q2[3] + q1[2]*q2[0] + q1[3]*q2[1],
    q1[0]*q2[3] + q1[1]*q2[2] - q1[2]*q2[1] + q1[3]*q2[0],
  ];
}

export function quatConjugate(q) { return [q[0], -q[1], -q[2], -q[3]]; }
export function quatNormalize(q) { const l = Math.sqrt(q.reduce((s,v) => s+v*v, 0)); return q.map(v => v/l); }

export function quatToMatrix(q) {
  const [w, x, y, z] = q;
  return [
    [1-2*(y*y+z*z), 2*(x*y-w*z),   2*(x*z+w*y)],
    [2*(x*y+w*z),   1-2*(x*x+z*z), 2*(y*z-w*x)],
    [2*(x*z-w*y),   2*(y*z+w*x),   1-2*(x*x+y*y)],
  ];
}

export function axisAngleToQuat(axis, angle) {
  const s = Math.sin(angle / 2);
  const n = vecNormalize(axis);
  return [Math.cos(angle / 2), n[0]*s, n[1]*s, n[2]*s];
}

export function slerp(q1, q2, t) {
  let dot = q1.reduce((s, v, i) => s + v * q2[i], 0);
  let q2c = [...q2];
  if (dot < 0) { q2c = q2c.map(v => -v); dot = -dot; }
  if (dot > 0.9995) {
    const result = q1.map((v, i) => v + t * (q2c[i] - v));
    return quatNormalize(result);
  }
  const theta0 = Math.acos(dot);
  const theta = theta0 * t;
  const sinT0 = Math.sin(theta0);
  const sinT = Math.sin(theta);
  const s1 = Math.cos(theta) - dot * sinT / sinT0;
  const s2 = sinT / sinT0;
  return q1.map((v, i) => s1 * v + s2 * q2c[i]);
}
