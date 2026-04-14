// ===== Unit 4: 固有値・対角化 (Days 20-25) =====
// Based on SEGA「基礎線形代数講座」Lecture 6 + Game Dev additions

const days = {

  // ===== Day 20: 固有値と固有ベクトル I =====
  20: {
    day: 20,
    title: '固有値と固有ベクトル I',
    sections: [
      {
        type: 'lesson',
        title: '固有値・固有ベクトルとは',
        content: `
          <p>行列 $A$ に対して、次を満たす<strong>零でない</strong>ベクトル $\\vec{v}$ とスカラー $\\lambda$ が存在するとき：</p>
          <div class="formula-block">$$A\\vec{v} = \\lambda\\vec{v}$$</div>
          <p>$\\lambda$ を<strong>固有値</strong>（eigenvalue）、$\\vec{v}$ を $\\lambda$ に対する<strong>固有ベクトル</strong>（eigenvector）と呼びます。</p>
          <div class="note">
            <strong>幾何学的意味：</strong>固有ベクトルは、行列 $A$ による線形変換で<strong>方向が変わらない</strong>ベクトルです。
            変換によってスカラー $\\lambda$ 倍に伸縮するだけで、方向は保たれます（$\\lambda < 0$ のときは反転）。
          </div>
          <p>例えば、拡大行列 $A = \\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ を考えましょう。</p>
          <ul>
            <li>$\\vec{e}_1 = (1,0)^\\top$ に $A$ を作用させると $A\\vec{e}_1 = (2,0)^\\top = 2\\vec{e}_1$ → 固有値 $2$</li>
            <li>$\\vec{e}_2 = (0,1)^\\top$ に $A$ を作用させると $A\\vec{e}_2 = (0,3)^\\top = 3\\vec{e}_2$ → 固有値 $3$</li>
          </ul>
          <p>対角行列の場合、固有値は対角成分そのもの、固有ベクトルは標準基底ベクトルになります。</p>
        `
      },
      {
        type: 'lesson',
        title: '特性方程式の導出',
        content: `
          <p>$A\\vec{v} = \\lambda\\vec{v}$ を変形します：</p>
          <div class="formula-block">
            $$A\\vec{v} - \\lambda\\vec{v} = \\vec{0} \\quad \\Rightarrow \\quad (A - \\lambda I)\\vec{v} = \\vec{0}$$
          </div>
          <p>$\\vec{v} \\neq \\vec{0}$ の解が存在するためには、行列 $(A - \\lambda I)$ が<strong>特異</strong>（非正則）でなければなりません。つまり：</p>
          <div class="formula-block">$$\\det(A - \\lambda I) = 0 \\qquad \\text{（特性方程式 / 固有方程式）}$$</div>
          <div class="important">
            <strong>2×2の場合：</strong>$A = \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ のとき
            $$\\det\\begin{pmatrix}a-\\lambda&b\\\\c&d-\\lambda\\end{pmatrix} = \\lambda^2 - (a+d)\\lambda + (ad-bc) = 0$$
            すなわち $\\lambda^2 - \\mathrm{tr}(A)\\,\\lambda + \\det(A) = 0$
          </div>
          <p>ここで $\\mathrm{tr}(A) = a + d$ は<strong>トレース</strong>（対角成分の和）です。この二次方程式を解けば固有値が求まります。</p>
        `
      },
      {
        type: 'lesson',
        title: '具体例：固有値の計算',
        content: `
          <p><strong>例題：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ の固有値を求めよ。</p>
          <p><strong>解：</strong></p>
          <div class="formula-block">
            $$\\det(A - \\lambda I) = \\det\\begin{pmatrix}4-\\lambda&2\\\\1&3-\\lambda\\end{pmatrix} = (4-\\lambda)(3-\\lambda) - 2 = 0$$
          </div>
          <p>展開すると：</p>
          <div class="formula-block">
            $$\\lambda^2 - 7\\lambda + 10 = 0 \\quad \\Rightarrow \\quad (\\lambda - 2)(\\lambda - 5) = 0$$
          </div>
          <p>よって $\\lambda_1 = 5,\\; \\lambda_2 = 2$ です。</p>
          <div class="note">
            <strong>検算：</strong>$\\mathrm{tr}(A) = 4 + 3 = 7 = \\lambda_1 + \\lambda_2$、$\\det(A) = 12 - 2 = 10 = \\lambda_1 \\cdot \\lambda_2$ ✓
          </div>
          <p>この「固有値の和＝トレース、積＝行列式」という性質は、$n \\times n$ 行列でも成り立ちます。これは計算ミスを防ぐための重要な検算法です。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'eigen-viz',
        instructions: 'スライダーで行列の成分を変えると、多数のベクトルが変換されます。オレンジ色のベクトルが固有ベクトルの方向（方向が変わらない方向）を示しています。',
        config: { width: 600, height: 400, initialMatrix: [[2, 1], [1, 2]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '$A = \\begin{pmatrix}5&0\\\\0&-3\\end{pmatrix}$ の固有値のうち大きい方を答えよ',
            answer: 5,
            tolerance: 0.01,
            hint: '対角行列の固有値は対角成分そのものです。',
            explanation: '対角行列の固有値は対角成分なので $\\lambda = 5, -3$。大きい方は $5$。'
          },
          {
            type: 'numeric',
            question: '$A = \\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ の固有値のうち大きい方を答えよ',
            answer: 3,
            tolerance: 0.01,
            hint: '$\\lambda^2 - \\mathrm{tr}(A)\\lambda + \\det(A) = \\lambda^2 - 2\\lambda - 3 = 0$',
            explanation: '$\\lambda^2 - 2\\lambda - 3 = (\\lambda - 3)(\\lambda + 1) = 0$ より $\\lambda = 3, -1$'
          },
          {
            type: 'mc',
            question: '固有ベクトルの幾何学的な意味は？',
            options: ['変換で長さが保たれるベクトル', '変換で方向が変わらないベクトル', '変換で原点に写されるベクトル', '変換で直交性が保たれるベクトル'],
            answer: 1,
            explanation: '固有ベクトルは変換 $A$ によって方向が変わらず、$\\lambda$ 倍に伸縮するだけです。'
          },
          {
            type: 'tf',
            question: '零ベクトルは固有ベクトルである',
            answer: 1,
            explanation: '固有ベクトルは定義上「零でないベクトル」です。$A\\vec{0} = \\lambda\\vec{0}$ は任意の $\\lambda$ で成立しますが、意味を持ちません。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '固有値方程式：$A\\vec{v} = \\lambda\\vec{v}$（$\\vec{v} \\neq \\vec{0}$）',
          '固有ベクトル ＝ 変換で方向が変わらないベクトル（$\\lambda$ 倍に伸縮するだけ）',
          '特性方程式：$\\det(A - \\lambda I) = 0$ を解いて固有値を求める',
          '2×2の場合：$\\lambda^2 - \\mathrm{tr}(A)\\lambda + \\det(A) = 0$',
          '検算：固有値の和 ＝ トレース、固有値の積 ＝ 行列式'
        ]
      }
    ]
  },

  // ===== Day 21: 固有値と固有ベクトル II =====
  21: {
    day: 21,
    title: '固有値と固有ベクトル II',
    sections: [
      {
        type: 'lesson',
        title: '固有ベクトルの求め方',
        content: `
          <p>固有値 $\\lambda$ が分かったら、$(A - \\lambda I)\\vec{v} = \\vec{0}$ を解いて固有ベクトルを求めます。</p>
          <p><strong>例：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ で $\\lambda_1 = 5$ のとき：</p>
          <div class="formula-block">
            $$(A - 5I)\\vec{v} = \\begin{pmatrix}-1&2\\\\1&-2\\end{pmatrix}\\begin{pmatrix}v_1\\\\v_2\\end{pmatrix} = \\vec{0}$$
          </div>
          <p>第1行から $-v_1 + 2v_2 = 0$、つまり $v_1 = 2v_2$。$v_2 = t$（自由変数）とおけば：</p>
          <div class="formula-block">
            $$\\vec{v} = t\\begin{pmatrix}2\\\\1\\end{pmatrix} \\qquad (t \\neq 0)$$
          </div>
          <p>$\\lambda_2 = 2$ のとき：</p>
          <div class="formula-block">
            $$(A - 2I)\\vec{v} = \\begin{pmatrix}2&2\\\\1&1\\end{pmatrix}\\begin{pmatrix}v_1\\\\v_2\\end{pmatrix} = \\vec{0} \\quad \\Rightarrow \\quad \\vec{v} = s\\begin{pmatrix}-1\\\\1\\end{pmatrix}$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '固有空間',
        content: `
          <p>固有値 $\\lambda$ に対する固有ベクトルの集合に零ベクトルを加えたものを<strong>固有空間</strong>（eigenspace）$V_\\lambda$ と呼びます：</p>
          <div class="formula-block">
            $$V_\\lambda = \\ker(A - \\lambda I) = \\{\\vec{v} \\mid (A - \\lambda I)\\vec{v} = \\vec{0}\\}$$
          </div>
          <p>固有空間は部分空間です（線形結合で閉じている）。その次元を<strong>幾何学的重複度</strong>と呼びます。</p>
          <div class="note">
            <strong>代数的重複度 vs 幾何学的重複度：</strong><br>
            ・<strong>代数的重複度</strong>：特性方程式における根の重複度<br>
            ・<strong>幾何学的重複度</strong>：固有空間の次元 $= \\dim V_\\lambda$<br>
            常に「幾何学的重複度 ≤ 代数的重複度」が成り立ちます。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '複素固有値と回転',
        content: `
          <p>実数行列でも複素数の固有値を持つことがあります。最も重要な例は<strong>2D回転行列</strong>です：</p>
          <div class="formula-block">
            $$R(\\theta) = \\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$$
          </div>
          <p>特性方程式は $\\lambda^2 - 2\\cos\\theta \\cdot \\lambda + 1 = 0$。判別式は $4\\cos^2\\theta - 4 = -4\\sin^2\\theta < 0$（$\\theta \\neq 0, \\pi$）。</p>
          <div class="formula-block">
            $$\\lambda = \\cos\\theta \\pm i\\sin\\theta = e^{\\pm i\\theta}$$
          </div>
          <div class="important">
            <strong>回転と複素固有値の関係：</strong>実数行列が複素固有値 $a \\pm bi$ を持つとき、幾何学的には回転と拡大縮小の合成を表しています。
            $|\\lambda| = \\sqrt{a^2 + b^2}$ が拡大率、$\\arg(\\lambda) = \\arctan(b/a)$ が回転角です。
          </div>
          <p>Day 4で学んだオイラーの公式 $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ がここで再登場します。回転行列の固有値は単位円上の複素数なのです。</p>
        `
      },
      {
        type: 'lesson',
        title: '固有値の性質',
        content: `
          <p>$n \\times n$ 行列 $A$ の固有値 $\\lambda_1, \\lambda_2, \\ldots, \\lambda_n$（重複を含む）について、重要な性質があります：</p>
          <div class="formula-block">
            $$\\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n = \\mathrm{tr}(A)$$
            $$\\lambda_1 \\cdot \\lambda_2 \\cdots \\lambda_n = \\det(A)$$
          </div>
          <p>さらに重要な性質：</p>
          <ul>
            <li><strong>異なる固有値の固有ベクトルは一次独立</strong>です。これは対角化の基礎となります。</li>
            <li>$A$ が正則 $\\Leftrightarrow$ すべての固有値が $0$ でない</li>
            <li>$A^k$ の固有値は $\\lambda^k$、$A^{-1}$ の固有値は $1/\\lambda$</li>
          </ul>
        `
      },
      {
        type: 'visualization',
        vizType: 'eigen-viz',
        instructions: '行列成分を変えて、固有値が複素数になるケース（回転的な変換）を探してみましょう。固有ベクトル方向が見つからないとき、固有値は複素数です。',
        config: { width: 600, height: 400, initialMatrix: [[0, -1], [1, 0]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ の $\\lambda = 5$ に対する固有ベクトルは？',
            options: ['$(1, 1)^\\top$', '$(2, 1)^\\top$', '$(1, 2)^\\top$', '$(1, -1)^\\top$'],
            answer: 1,
            explanation: '$(A - 5I)\\vec{v} = 0$ を解くと $-v_1 + 2v_2 = 0$ → $v_1 = 2v_2$ → $(2, 1)^\\top$'
          },
          {
            type: 'tf',
            question: '2D回転行列（$0° < \\theta < 360°$, $\\theta \\neq 180°$）は実数の固有値を持つ',
            answer: 1,
            explanation: '回転行列の固有値は $e^{\\pm i\\theta}$ で、$\\theta \\neq 0, 180°$ のとき複素数です。'
          },
          {
            type: 'mc',
            question: '異なる固有値に属する固有ベクトルの関係は？',
            options: ['常に直交する', '常に一次独立', '常に平行', '特に関係はない'],
            answer: 1,
            explanation: '異なる固有値に属する固有ベクトルは常に一次独立です（直交とは限りません）。'
          },
          {
            type: 'numeric',
            question: '固有値が $3, -1, 2$ である $3 \\times 3$ 行列の行列式は？',
            answer: -6,
            tolerance: 0.01,
            hint: '固有値の積 ＝ 行列式',
            explanation: '$\\det(A) = 3 \\times (-1) \\times 2 = -6$'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '$(A - \\lambda I)\\vec{v} = \\vec{0}$ を解いて固有ベクトルを求める',
          '固有空間 $V_\\lambda = \\ker(A - \\lambda I)$ は部分空間',
          '回転行列の固有値は複素数 $e^{\\pm i\\theta}$（オイラーの公式と接続）',
          '異なる固有値の固有ベクトルは一次独立',
          '固有値の和 ＝ トレース、固有値の積 ＝ 行列式（$n \\times n$ でも成立）'
        ]
      }
    ]
  },

  // ===== Day 22: 行列の対角化 =====
  22: {
    day: 22,
    title: '行列の対角化',
    sections: [
      {
        type: 'lesson',
        title: '対角化とは',
        content: `
          <p>$n \\times n$ 行列 $A$ が $n$ 個の一次独立な固有ベクトル $\\vec{v}_1, \\ldots, \\vec{v}_n$ を持つとき、$A$ は<strong>対角化可能</strong>です。</p>
          <p>固有ベクトルを列に並べた行列 $P = (\\vec{v}_1 \\mid \\vec{v}_2 \\mid \\cdots \\mid \\vec{v}_n)$ を作ると：</p>
          <div class="formula-block">
            $$A = PDP^{-1} \\qquad D = \\begin{pmatrix}\\lambda_1&&\\\\&\\ddots&\\\\&&\\lambda_n\\end{pmatrix}$$
          </div>
          <div class="note">
            <strong>なぜ成り立つ？</strong>
            $AP = A(\\vec{v}_1 \\mid \\cdots \\mid \\vec{v}_n) = (\\lambda_1\\vec{v}_1 \\mid \\cdots \\mid \\lambda_n\\vec{v}_n) = PD$。
            $P$ が正則なので両辺に $P^{-1}$ を掛けて $A = PDP^{-1}$。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '対角化の具体例',
        content: `
          <p><strong>例：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ を対角化せよ。</p>
          <p>Day 20-21の結果より、$\\lambda_1 = 5$: $\\vec{v}_1 = (2, 1)^\\top$、$\\lambda_2 = 2$: $\\vec{v}_2 = (-1, 1)^\\top$。</p>
          <div class="formula-block">
            $$P = \\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}, \\quad D = \\begin{pmatrix}5&0\\\\0&2\\end{pmatrix}$$
          </div>
          <p>$P^{-1}$ を求めると（$\\det P = 2 + 1 = 3$）：</p>
          <div class="formula-block">
            $$P^{-1} = \\frac{1}{3}\\begin{pmatrix}1&1\\\\-1&2\\end{pmatrix}$$
          </div>
          <p>検算：$PDP^{-1} = \\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}\\begin{pmatrix}5&0\\\\0&2\\end{pmatrix}\\frac{1}{3}\\begin{pmatrix}1&1\\\\-1&2\\end{pmatrix} = A$ ✓</p>
        `
      },
      {
        type: 'lesson',
        title: '行列のべき乗と対角化の威力',
        content: `
          <p>対角化の最大の利点は、行列の<strong>べき乗</strong>が簡単に計算できることです：</p>
          <div class="formula-block">
            $$A^n = (PDP^{-1})^n = PD^nP^{-1} = P\\begin{pmatrix}\\lambda_1^n&&\\\\&\\ddots&\\\\&&\\lambda_k^n\\end{pmatrix}P^{-1}$$
          </div>
          <div class="important">
            <strong>ゲーム開発での応用：</strong>離散時間シミュレーションでは、状態ベクトル $\\vec{x}_{n+1} = A\\vec{x}_n$ を繰り返し計算します。
            $n$ ステップ後の状態は $\\vec{x}_n = A^n\\vec{x}_0$ ですが、対角化を使えば $A^n$ を効率的に計算できます。
            特に $|\\lambda_i| > 1$ の固有値があると状態が発散し、$|\\lambda_i| < 1$ なら減衰します。これはシステムの安定性解析に直結します。
          </div>
          <p>さらに一般の行列関数 $f(A)$ も計算できます：</p>
          <div class="formula-block">
            $$e^A = Pe^DP^{-1} = P\\begin{pmatrix}e^{\\lambda_1}&&\\\\&\\ddots&\\\\&&e^{\\lambda_n}\\end{pmatrix}P^{-1}$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '対角化できない行列',
        content: `
          <p>すべての行列が対角化できるわけではありません。一次独立な固有ベクトルが $n$ 個揃わないとき、対角化は不可能です。</p>
          <p><strong>例：</strong>$A = \\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ は固有値 $\\lambda = 2$（重複度2）を持ちますが、固有空間の次元は1です。</p>
          <div class="formula-block">
            $$(A - 2I)\\vec{v} = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\vec{v} = \\vec{0} \\quad \\Rightarrow \\quad v_2 = 0 \\quad \\Rightarrow \\quad V_2 = \\mathrm{span}\\{(1, 0)^\\top\\}$$
          </div>
          <p>固有ベクトルが1本しかないので対角化できません。このような場合は<strong>ジョルダン標準形</strong>を用います（発展的話題）。</p>
          <div class="note">
            <strong>対角化可能の十分条件：</strong>$n \\times n$ 行列が $n$ 個の<strong>異なる</strong>固有値を持てば、必ず対角化可能です。
            異なる固有値の固有ベクトルは一次独立だからです。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'eigen-viz',
        instructions: '行列を対角行列に設定してみましょう（a₁₂ = a₂₁ = 0）。固有ベクトルが座標軸方向になることを確認してください。',
        config: { width: 600, height: 400, initialMatrix: [[3, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$A = PDP^{-1}$ のとき、$A^{100}$ は？',
            options: ['$P^{100}D^{100}P^{-100}$', '$PD^{100}P^{-1}$', '$(PDP^{-1})^{100}$ のまま計算するしかない', '$P^{100}DP^{-100}$'],
            answer: 1,
            explanation: '$A^n = (PDP^{-1})^n = PD^nP^{-1}$。$P$ と $P^{-1}$ は中間で打ち消し合います。'
          },
          {
            type: 'tf',
            question: 'すべての正方行列は対角化可能である',
            answer: 1,
            explanation: '対角化できない行列も存在します。例えば $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ は固有ベクトルが不足しています。'
          },
          {
            type: 'mc',
            question: '$n \\times n$ 行列が対角化可能であるための十分条件は？',
            options: ['行列式が0でない', '対称行列である', '$n$ 個の異なる固有値を持つ', 'トレースが正'],
            answer: 2,
            explanation: '$n$ 個の異なる固有値があれば $n$ 個の一次独立な固有ベクトルが得られ、対角化可能です。'
          },
          {
            type: 'numeric',
            question: '$A = PDP^{-1}$, $D = \\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ のとき、$A^4$ の固有値のうち大きい方は？',
            answer: 81,
            tolerance: 0.1,
            hint: '$A^4$ の固有値は元の固有値の4乗',
            explanation: '$A^4$ の固有値は $2^4 = 16$ と $3^4 = 81$。大きい方は $81$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '対角化：$A = PDP^{-1}$（$P$ は固有ベクトル行列、$D$ は固有値の対角行列）',
          '行列のべき乗：$A^n = PD^nP^{-1}$ で効率的に計算',
          '$n$ 個の異なる固有値を持てば必ず対角化可能',
          '対角化不能な行列も存在する（固有空間の次元不足）',
          'ゲーム応用：離散シミュレーションの安定性解析に固有値が直結'
        ]
      }
    ]
  },

  // ===== Day 23: 実対称行列 =====
  23: {
    day: 23,
    title: '実対称行列',
    sections: [
      {
        type: 'lesson',
        title: '対称行列の特別な性質',
        content: `
          <p>$A^\\top = A$ を満たす行列を<strong>実対称行列</strong>と呼びます。対称行列は線形代数で最も「良い」行列クラスの一つです。</p>
          <div class="important">
            <strong>実対称行列の定理（スペクトル定理）：</strong>
            <ol>
              <li>すべての固有値は<strong>実数</strong>である</li>
              <li>異なる固有値の固有ベクトルは<strong>直交</strong>する</li>
              <li>必ず<strong>直交行列で対角化</strong>できる：$A = Q\\Lambda Q^\\top$</li>
            </ol>
          </div>
          <p>ここで $Q$ は直交行列（$Q^\\top Q = I$）、$\\Lambda$ は固有値の対角行列です。$P^{-1}$ の代わりに $Q^\\top$ で済むのが大きな利点です。</p>
        `
      },
      {
        type: 'lesson',
        title: 'なぜ固有値が実数になるか',
        content: `
          <p>対称行列の固有値が必ず実数であることの証明を見ましょう。</p>
          <p>$A\\vec{v} = \\lambda\\vec{v}$ の両辺の左から $\\bar{\\vec{v}}^\\top$（共役転置）を掛けると：</p>
          <div class="formula-block">
            $$\\bar{\\vec{v}}^\\top A\\vec{v} = \\lambda\\bar{\\vec{v}}^\\top\\vec{v} = \\lambda\\|\\vec{v}\\|^2$$
          </div>
          <p>左辺の共役転置をとると（$A$ が実対称なので $A^\\top = A$）：</p>
          <div class="formula-block">
            $$\\overline{\\bar{\\vec{v}}^\\top A\\vec{v}} = \\vec{v}^\\top A^\\top \\bar{\\vec{v}} = \\vec{v}^\\top A\\bar{\\vec{v}} = \\bar{\\lambda}\\|\\vec{v}\\|^2$$
          </div>
          <p>$\\|\\vec{v}\\|^2 > 0$ なので $\\lambda = \\bar{\\lambda}$、つまり $\\lambda$ は実数です。$\\square$</p>
          <div class="note">
            <strong>直交性の証明：</strong>$A\\vec{v}_1 = \\lambda_1\\vec{v}_1$, $A\\vec{v}_2 = \\lambda_2\\vec{v}_2$（$\\lambda_1 \\neq \\lambda_2$）のとき、
            $\\lambda_1(\\vec{v}_1 \\cdot \\vec{v}_2) = (A\\vec{v}_1) \\cdot \\vec{v}_2 = \\vec{v}_1 \\cdot (A\\vec{v}_2) = \\lambda_2(\\vec{v}_1 \\cdot \\vec{v}_2)$。
            $\\lambda_1 \\neq \\lambda_2$ より $\\vec{v}_1 \\cdot \\vec{v}_2 = 0$。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '直交対角化の具体例',
        content: `
          <p><strong>例：</strong>$A = \\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$ を直交対角化せよ。</p>
          <p><strong>Step 1：固有値</strong> $\\lambda^2 - 6\\lambda + 8 = 0$ → $\\lambda_1 = 4$, $\\lambda_2 = 2$</p>
          <p><strong>Step 2：固有ベクトル</strong></p>
          <div class="formula-block">
            $$\\lambda_1 = 4: \\quad \\vec{v}_1 = \\begin{pmatrix}1\\\\1\\end{pmatrix}, \\qquad \\lambda_2 = 2: \\quad \\vec{v}_2 = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$$
          </div>
          <p>確かに $\\vec{v}_1 \\cdot \\vec{v}_2 = -1 + 1 = 0$（直交！）</p>
          <p><strong>Step 3：正規化</strong>（長さ1にする）</p>
          <div class="formula-block">
            $$\\hat{v}_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\1\\end{pmatrix}, \\quad \\hat{v}_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}-1\\\\1\\end{pmatrix}$$
          </div>
          <p><strong>Step 4：</strong>$Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$, $\\Lambda = \\begin{pmatrix}4&0\\\\0&2\\end{pmatrix}$, $A = Q\\Lambda Q^\\top$ ✓</p>
        `
      },
      {
        type: 'lesson',
        title: 'ゲーム開発での応用',
        content: `
          <p>対称行列と直交対角化はゲーム開発で頻繁に登場します：</p>
          <ul>
            <li><strong>慣性テンソル：</strong>剛体の回転を記述する慣性テンソルは対称行列。固有ベクトルが<strong>主軸</strong>、固有値が<strong>主慣性モーメント</strong></li>
            <li><strong>共分散行列：</strong>点群の分布を表す共分散行列は対称行列。固有ベクトルが主成分方向（PCA）</li>
            <li><strong>OBB（Oriented Bounding Box）：</strong>点群の共分散行列を対角化して、最もフィットする直方体を計算</li>
            <li><strong>応力テンソル：</strong>物理シミュレーションの応力も対称テンソル</li>
          </ul>
          <div class="note">
            対称行列の直交対角化は<strong>主成分分析（PCA）</strong>の数学的基盤です。大量のデータから重要な方向（分散が最大の方向）を抽出できます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'eigen-viz',
        instructions: '対称行列 (a₁₂ = a₂₁) を設定してみましょう。固有ベクトルが常に直交（90°）になることを確認してください。',
        config: { width: 600, height: 400, initialMatrix: [[3, 1], [1, 3]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'tf',
            question: '実対称行列の固有値はすべて実数である',
            answer: 0,
            explanation: 'スペクトル定理により、実対称行列の固有値はすべて実数です。'
          },
          {
            type: 'mc',
            question: '実対称行列 $A$ の直交対角化 $A = Q\\Lambda Q^\\top$ において、$Q^{-1}$ は？',
            options: ['$Q$', '$Q^\\top$', '$-Q$', '$\\Lambda^{-1}$'],
            answer: 1,
            explanation: '$Q$ は直交行列なので $Q^{-1} = Q^\\top$ です。'
          },
          {
            type: 'tf',
            question: '実対称行列の異なる固有値の固有ベクトルは必ず直交する',
            answer: 0,
            explanation: 'これは実対称行列の重要な性質です。一般の行列では一次独立ですが、直交とは限りません。'
          },
          {
            type: 'mc',
            question: 'ゲーム開発でOBB（Oriented Bounding Box）を計算するとき、何を対角化する？',
            options: ['回転行列', '射影行列', '共分散行列', '逆行列'],
            answer: 2,
            explanation: '点群の共分散行列（対称行列）を直交対角化し、固有ベクトルをOBBの軸方向にします。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'スペクトル定理：実対称行列は実固有値を持ち、直交行列で対角化可能',
          '直交対角化：$A = Q\\Lambda Q^\\top$（$Q^{-1} = Q^\\top$ なので計算が楽）',
          '異なる固有値の固有ベクトルは<strong>直交</strong>（一般の行列では「一次独立」止まり）',
          'ゲーム応用：慣性テンソル、共分散行列（PCA）、OBB計算'
        ]
      }
    ]
  },

  // ===== Day 24: 二次形式と応用 =====
  24: {
    day: 24,
    title: '二次形式と応用',
    sections: [
      {
        type: 'lesson',
        title: '二次形式',
        content: `
          <p><strong>二次形式</strong>（quadratic form）とは、ベクトル $\\vec{x}$ に対する二次の斉次式です：</p>
          <div class="formula-block">
            $$q(\\vec{x}) = \\vec{x}^\\top A\\vec{x}$$
          </div>
          <p>$A$ を対称行列（$A = (A + A^\\top)/2$ に置き換え可能）と仮定すると、2変数の場合：</p>
          <div class="formula-block">
            $$q(x, y) = \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix} = ax^2 + 2bxy + cy^2$$
          </div>
          <p>直交対角化 $A = Q\\Lambda Q^\\top$ を使うと、$\\vec{y} = Q^\\top\\vec{x}$ と変数変換して：</p>
          <div class="formula-block">
            $$q = \\vec{x}^\\top Q\\Lambda Q^\\top \\vec{x} = \\vec{y}^\\top \\Lambda \\vec{y} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2$$
          </div>
          <p>交差項が消えて、固有値だけで形状が決まります。</p>
        `
      },
      {
        type: 'lesson',
        title: '正定値・負定値・不定値',
        content: `
          <p>対称行列 $A$（二次形式 $q(\\vec{x}) = \\vec{x}^\\top A\\vec{x}$）を固有値で分類します：</p>
          <div class="important">
            <strong>分類：</strong><br>
            ・<strong>正定値</strong>：すべての固有値 $> 0$ → $q(\\vec{x}) > 0$（$\\vec{x} \\neq \\vec{0}$）→ 楕円体<br>
            ・<strong>負定値</strong>：すべての固有値 $< 0$ → $q(\\vec{x}) < 0$ → 逆向きの楕円体<br>
            ・<strong>半正定値</strong>：すべての固有値 $\\geq 0$<br>
            ・<strong>不定値</strong>：正と負の固有値が混在 → 鞍点（双曲面）
          </div>
          <p><strong>二次曲線の分類：</strong>$ax^2 + 2bxy + cy^2 = 1$ の形状は行列 $\\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}$ の固有値で決まります：</p>
          <ul>
            <li>$\\lambda_1, \\lambda_2 > 0$：楕円（$\\lambda_1 = \\lambda_2$ なら円）</li>
            <li>$\\lambda_1 > 0, \\lambda_2 < 0$（またはその逆）：双曲線</li>
          </ul>
        `
      },
      {
        type: 'lesson',
        title: 'オイラーの回転定理',
        content: `
          <p>SEGAの教材でも触れられる重要な定理です：</p>
          <div class="important">
            <strong>オイラーの回転定理：</strong>3次元空間における任意の回転は、ある軸まわりの1回の回転で表現できる。
          </div>
          <p>固有値の観点からの証明：</p>
          <ol>
            <li>3D回転行列 $R$ は直交行列で $\\det(R) = 1$</li>
            <li>$R$ は $3 \\times 3$ 実行列なので、特性方程式は3次（奇数次）→ 少なくとも1つの実固有値を持つ</li>
            <li>回転行列の固有値の絶対値は1（$|\\lambda| = 1$）なので、実固有値は $\\pm 1$</li>
            <li>$\\det(R) = \\lambda_1\\lambda_2\\lambda_3 = 1$ で、複素固有値は共役ペア → 実固有値は $+1$</li>
            <li>固有値 $1$ の固有ベクトルが<strong>回転軸</strong></li>
          </ol>
          <div class="note">
            <strong>ゲーム物理への応用：</strong>剛体の姿勢変化は常に「ある軸まわりの回転」として記述できます。
            この事実が回転ベクトル（Day 28）やクォータニオン（Day 29-30）の基盤となります。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '対称行列を設定して、二次形式の等高線（楕円 or 双曲線）が固有ベクトル方向に軸を持つことを確認しましょう。',
        config: { width: 600, height: 400, initialMatrix: [[2, 1], [1, 2]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '固有値が $3, 5$ の対称行列が定める二次形式は？',
            options: ['正定値', '負定値', '不定値', '半正定値'],
            answer: 0,
            explanation: 'すべての固有値が正なので正定値です。二次曲線は楕円になります。'
          },
          {
            type: 'mc',
            question: '固有値が $2, -1$ の対称行列が定める二次曲線 $\\vec{x}^\\top A\\vec{x} = 1$ の形状は？',
            options: ['楕円', '双曲線', '放物線', '円'],
            answer: 1,
            explanation: '正と負の固有値が混在しているので双曲線です。'
          },
          {
            type: 'tf',
            question: 'オイラーの回転定理：3D空間の任意の回転は1つの軸まわりの回転で表現できる',
            answer: 0,
            explanation: '回転行列は必ず固有値 $1$ を持ち、その固有ベクトルが回転軸です。'
          },
          {
            type: 'numeric',
            question: '回転行列の固有値が $1, e^{i\\pi/3}, e^{-i\\pi/3}$ のとき、回転角は何度？',
            answer: 60,
            tolerance: 0.1,
            hint: '$e^{i\\pi/3}$ の偏角は $\\pi/3 = 60°$',
            explanation: '複素固有値 $e^{\\pm i\\theta}$ の $\\theta$ が回転角。$\\pi/3 = 60°$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '二次形式：$q(\\vec{x}) = \\vec{x}^\\top A\\vec{x}$。直交対角化で交差項を消去できる',
          '正定値（全固有値 $> 0$）→ 楕円、不定値（正負混在）→ 双曲線',
          'オイラーの回転定理：任意の3D回転には回転軸が存在する（固有値 $1$ の固有ベクトル）',
          'ゲーム物理：剛体の姿勢変化は1軸回転で記述 → クォータニオンの基盤'
        ]
      }
    ]
  },

  // ===== Day 25: アフィン変換とホモジニアス座標 =====
  25: {
    day: 25,
    title: 'アフィン変換とホモジニアス座標',
    sections: [
      {
        type: 'lesson',
        title: 'アフィン変換とは',
        content: `
          <p><strong>アフィン変換</strong>は線形変換 + 平行移動の組み合わせです：</p>
          <div class="formula-block">
            $$\\vec{y} = A\\vec{x} + \\vec{t}$$
          </div>
          <p>線形変換（回転、拡大縮小、せん断）は原点を動かしませんが、ゲームではキャラクターを<strong>移動</strong>させたい場面が頻繁にあります。平行移動は線形変換ではないのが問題です。</p>
          <div class="note">
            <strong>なぜ平行移動は線形変換でない？</strong>
            線形変換 $f$ は $f(\\vec{0}) = \\vec{0}$ を満たしますが、平行移動は $f(\\vec{0}) = \\vec{t} \\neq \\vec{0}$ です。
            また $f(a\\vec{x}) = af(\\vec{x})$ も成り立ちません。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ホモジニアス座標（同次座標）',
        content: `
          <p>平行移動も行列の積で表現するための工夫が<strong>ホモジニアス座標</strong>です。次元を1つ上げて $w$ 成分を追加します：</p>
          <div class="formula-block">
            $$\\text{2D:}\\; (x, y) \\to (x, y, 1) \\qquad \\text{3D:}\\; (x, y, z) \\to (x, y, z, 1)$$
          </div>
          <p>すると、アフィン変換 $\\vec{y} = A\\vec{x} + \\vec{t}$ を1つの行列積で書けます：</p>
          <div class="formula-block">
            $$\\begin{pmatrix}y_1\\\\y_2\\\\y_3\\\\1\\end{pmatrix} = \\begin{pmatrix}&A&&\\vec{t}\\\\0&0&0&1\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\\\1\\end{pmatrix}$$
          </div>
          <div class="important">
            <strong>4×4変換行列の構造：</strong>
            $$M = \\begin{pmatrix}R_{3\\times3}&\\vec{t}\\\\\\vec{0}^\\top&1\\end{pmatrix}$$
            左上3×3が回転・スケール、右端の列が平行移動、最下行は $(0, 0, 0, 1)$。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '変換の合成：TRS順序',
        content: `
          <p>ゲームオブジェクトの変換は通常、3つの要素の合成です：</p>
          <ol>
            <li><strong>S</strong>（Scale）：拡大縮小</li>
            <li><strong>R</strong>（Rotation）：回転</li>
            <li><strong>T</strong>（Translation）：平行移動</li>
          </ol>
          <p>ベクトルに適用する順は S → R → T ですが、行列の積は<strong>右から左</strong>に読むので：</p>
          <div class="formula-block">
            $$M = T \\cdot R \\cdot S$$
          </div>
          <p>具体的に、2Dの例で確認しましょう。2倍に拡大 → 45°回転 → $(3, 2)$ 移動：</p>
          <div class="formula-block">
            $$M = \\begin{pmatrix}1&0&3\\\\0&1&2\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}\\cos45°&-\\sin45°&0\\\\\\sin45°&\\cos45°&0\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}2&0&0\\\\0&2&0\\\\0&0&1\\end{pmatrix}$$
          </div>
          <div class="note">
            <strong>順序が大事！</strong>行列の積は一般に非可換です。先にTしてからRすると結果が全く異なります。
            ゲームエンジン（Unity, Unreal）ではTRS順序が標準です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'MVP行列：ゲームの描画パイプライン',
        content: `
          <p>3Dゲームでオブジェクトを画面に表示するために、頂点は3つの変換を経ます：</p>
          <div class="formula-block">
            $$\\vec{v}_{\\text{clip}} = P \\cdot V \\cdot M \\cdot \\vec{v}_{\\text{local}}$$
          </div>
          <ul>
            <li><strong>M（Model行列）：</strong>ローカル座標 → ワールド座標（オブジェクトの位置・回転・スケール）</li>
            <li><strong>V（View行列）：</strong>ワールド座標 → カメラ座標（カメラの逆変換）</li>
            <li><strong>P（Projection行列）：</strong>カメラ座標 → クリップ座標（透視投影 or 平行投影）</li>
          </ul>
          <div class="important">
            <strong>透視投影行列：</strong>遠くのものが小さく見える効果。$w$ 成分を $z$ に比例させ、$w$ で割ることで実現します。
            これがホモジニアス座標を使う真の理由の一つです——射影変換（非線形）も行列で表現できます。
          </div>
          <p>GPU（頂点シェーダー）はこのMVP行列による変換を毎フレーム何百万頂点に対して実行します。行列の数学がリアルタイムグラフィックスの根幹を支えています。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列の成分を変えて、拡大・回転・せん断などの線形変換を視覚的に確認しましょう。ホモジニアス座標による平行移動は2Dキャンバスでは直接表示できませんが、変換の効果を体感してください。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'ホモジニアス座標で平行移動を表すために追加される成分は？',
            options: ['スケール成分', '$w$ 成分（= 1）', '虚数成分', '時間成分'],
            answer: 1,
            explanation: '3D点 $(x, y, z)$ を $(x, y, z, 1)$ にして4×4行列で変換します。$w = 1$ で平行移動が行列積で表せます。'
          },
          {
            type: 'mc',
            question: 'TRS変換の行列の積の正しい順序は？（右からベクトルに適用）',
            options: ['$S \\cdot R \\cdot T$', '$T \\cdot R \\cdot S$', '$R \\cdot T \\cdot S$', '$T \\cdot S \\cdot R$'],
            answer: 1,
            explanation: 'ベクトルに先に S、次に R、最後に T を適用するので、行列積は $T \\cdot R \\cdot S$（右から左に読む）。'
          },
          {
            type: 'mc',
            question: 'MVPパイプラインの V 行列（ビュー行列）の役割は？',
            options: ['頂点の色を決める', 'ワールド座標をカメラ座標に変換する', 'テクスチャを貼り付ける', 'ライティング計算をする'],
            answer: 1,
            explanation: 'V行列はカメラの逆変換をかけて、ワールド空間の点をカメラ基準の座標系に変換します。'
          },
          {
            type: 'tf',
            question: '平行移動は線形変換である',
            answer: 1,
            explanation: '平行移動は $f(\\vec{0}) = \\vec{t} \\neq \\vec{0}$ なので線形変換ではありません。ホモジニアス座標を使って行列に埋め込みます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'アフィン変換 $= $ 線形変換 $+$ 平行移動。平行移動は線形変換ではない',
          'ホモジニアス座標：次元を1つ上げて $(x, y, z, 1)$ とすることで平行移動も行列積で表現',
          '4×4行列の構造：左上3×3が回転・スケール、右列が平行移動',
          'TRS順序：$M = T \\cdot R \\cdot S$（行列は右から適用）',
          'MVP行列：Model → View → Projection で3D頂点を画面座標へ変換'
        ]
      }
    ]
  }

};

export default days;
