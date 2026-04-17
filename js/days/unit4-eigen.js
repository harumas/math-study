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
        title: '固有ベクトル ─ 「方向が変わらないベクトル」',
        content: `
<p>行列による変換を思い出してください。行列 $A$ をかけると、ほとんどのベクトルは方向が変わります。でも特別なベクトルがあって、それは「方向が変わらず、長さが変わるだけ」という変換を受けます。</p>

<div class="note">
<p><strong>固有ベクトルと固有値：</strong><br>
行列 $A$ に対して、$A\\vec{v} = \\lambda\\vec{v}$ を満たす<strong>0でないベクトル</strong> $\\vec{v}$ を<strong>固有ベクトル</strong>（eigenvector）、$\\lambda$ を<strong>固有値</strong>（eigenvalue）といいます。</p>
<p>「固有」とはドイツ語の「eigen（自分自身の）」から来ています。その行列に「固有な」方向・スケールという意味です。</p>
</div>

<p><strong>イメージ：</strong><br>
押しつぶされたゴムシートを想像してください。変形後も「この方向は方向が変わらなかった」という特別な方向があります。それが固有ベクトルの方向です。</p>

<p><strong>対角行列の例：</strong><br>
$A = \\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ に対して：</p>
<ul>
  <li>$A\\begin{pmatrix}1\\\\0\\end{pmatrix} = \\begin{pmatrix}2\\\\0\\end{pmatrix} = 2\\begin{pmatrix}1\\\\0\\end{pmatrix}$ → 固有値 $2$、固有ベクトル $\\begin{pmatrix}1\\\\0\\end{pmatrix}$</li>
  <li>$A\\begin{pmatrix}0\\\\1\\end{pmatrix} = \\begin{pmatrix}0\\\\3\\end{pmatrix} = 3\\begin{pmatrix}0\\\\1\\end{pmatrix}$ → 固有値 $3$、固有ベクトル $\\begin{pmatrix}0\\\\1\\end{pmatrix}$</li>
</ul>
<p>対角行列の場合、固有値は対角成分そのもの、固有ベクトルは座標軸方向です。</p>
`
      },
      {
        type: 'lesson',
        title: '固有値の求め方 ─ 特性方程式',
        content: `
<p>$A\\vec{v} = \\lambda\\vec{v}$ から固有値 $\\lambda$ を求めるにはどうするか？式を変形します：</p>

$$A\\vec{v} - \\lambda\\vec{v} = \\vec{0} \\ \\Rightarrow \\ (A - \\lambda E)\\vec{v} = \\vec{0}$$

<p>ここで $E$ は単位行列です。</p>

<p>$\\vec{v} \\neq \\vec{0}$ となる解が存在するためには、行列 $(A - \\lambda E)$ が「逆行列を持たない（行列式 $= 0$）」必要があります（Day 17 を思い出しましょう）。</p>

<div class="important">
<p><strong>特性方程式（固有方程式）：</strong></p>
$$\\det(A - \\lambda E) = 0$$
<p>これを解くと固有値 $\\lambda$ が求まります！</p>
</div>

<p><strong>$2 \\times 2$ の場合：</strong></p>
$$A = \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix} \\Rightarrow \\det\\begin{pmatrix}a-\\lambda&b\\\\c&d-\\lambda\\end{pmatrix} = \\lambda^2 - (a+d)\\lambda + (ad-bc) = 0$$

<p>$a + d$ を<strong>トレース</strong>（trace）$\\text{tr}(A)$ と呼びます（対角成分の和）。</p>
<p>つまり：$\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$</p>

<p>これは中学で習った二次方程式です。解の公式や因数分解で解けます！</p>
`
      },
      {
        type: 'lesson',
        title: '具体的に計算してみよう',
        content: `
<p><strong>例題：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ の固有値を求めよ。</p>

<p><strong>Step 1：</strong>特性方程式を立てる</p>
$$\\det(A - \\lambda E) = \\det\\begin{pmatrix}4-\\lambda&2\\\\1&3-\\lambda\\end{pmatrix} = (4-\\lambda)(3-\\lambda) - 2 \\cdot 1 = 0$$

<p><strong>Step 2：</strong>展開する</p>
$$12 - 4\\lambda - 3\\lambda + \\lambda^2 - 2 = \\lambda^2 - 7\\lambda + 10 = 0$$

<p><strong>Step 3：</strong>因数分解して解く</p>
$$(\\lambda - 2)(\\lambda - 5) = 0 \\ \\Rightarrow \\ \\lambda = 2 \\text{ または } \\lambda = 5$$

<div class="note">
<p><strong>検算の方法：</strong></p>
<ul>
  <li>固有値の和 $= $ トレース：$2 + 5 = 7 = 4 + 3$ ✓</li>
  <li>固有値の積 $= $ 行列式：$2 \\times 5 = 10 = 4 \\times 3 - 2 \\times 1 = 10$ ✓</li>
</ul>
<p>この検算法で計算ミスを防げます。</p>
</div>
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
            hint: '対角行列の固有値は対角成分そのものです',
            explanation: '対角行列の固有値は対角成分です。$\\lambda = 5, -3$ で、大きい方は $5$。'
          },
          {
            type: 'numeric',
            question: '$A = \\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ の固有値のうち大きい方を答えよ',
            answer: 3,
            tolerance: 0.01,
            hint: '$\\text{tr}(A) = 2$, $\\det(A) = 1-4 = -3$ を使って二次方程式を解こう',
            explanation: '$\\lambda^2 - 2\\lambda - 3 = (\\lambda - 3)(\\lambda + 1) = 0$ より $\\lambda = 3, -1$。大きい方は $3$。'
          },
          {
            type: 'mc',
            question: '固有ベクトルの幾何学的な意味は？',
            options: ['変換で長さが保たれるベクトル', '変換で方向が変わらないベクトル', '変換で原点に写されるベクトル', '変換で直交性が保たれるベクトル'],
            answer: 1,
            explanation: '固有ベクトルは変換 $A$ によって方向が変わらず、固有値 $\\lambda$ 倍に伸縮するだけです。'
          },
          {
            type: 'tf',
            question: '零ベクトル $\\vec{0}$ は固有ベクトルである',
            answer: 1,
            explanation: '固有ベクトルは定義上「0でないベクトル」です。$A\\vec{0} = \\lambda\\vec{0}$ はどんな $\\lambda$ でも成立しますが、意味がないので除外します。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '固有値方程式：$A\\vec{v} = \\lambda\\vec{v}$（$\\vec{v} \\neq \\vec{0}$）',
          '固有ベクトル = 変換で方向が変わらないベクトル（$\\lambda$ 倍に伸縮するだけ）',
          '特性方程式：$\\det(A - \\lambda E) = 0$ を解いて固有値を求める',
          '2×2 の場合：$\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$（二次方程式！）',
          '検算：固有値の和 = トレース、固有値の積 = 行列式'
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
<p>固有値 $\\lambda$ が分かったら、次は対応する固有ベクトルを求めます。$(A - \\lambda E)\\vec{v} = \\vec{0}$ を掃き出し法で解くだけです。</p>

<p><strong>例：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$</p>

<p><strong>$\\lambda_1 = 5$ のとき：</strong></p>
$$(A - 5E)\\vec{v} = \\begin{pmatrix}4-5&2\\\\1&3-5\\end{pmatrix}\\vec{v} = \\begin{pmatrix}-1&2\\\\1&-2\\end{pmatrix}\\begin{pmatrix}v_1\\\\v_2\\end{pmatrix} = \\vec{0}$$

<p>第1行から：$-v_1 + 2v_2 = 0$、つまり $v_1 = 2v_2$</p>
<p>$v_2 = t$（自由変数、0でない好きな値）と置くと：</p>
$$\\vec{v} = t\\begin{pmatrix}2\\\\1\\end{pmatrix} \\quad (t \\neq 0)$$

<p>固有ベクトルは「方向」が大事なので、$t = 1$ にして $\\vec{v}_1 = \\begin{pmatrix}2\\\\1\\end{pmatrix}$ と書きます。</p>

<p><strong>$\\lambda_2 = 2$ のとき：</strong></p>
$$(A - 2E) = \\begin{pmatrix}2&2\\\\1&1\\end{pmatrix} \\Rightarrow v_1 + v_2 = 0 \\Rightarrow \\vec{v}_2 = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$$

<div class="note">
<p>固有ベクトルは「方向」で決まります。$\\begin{pmatrix}2\\\\1\\end{pmatrix}$ と $\\begin{pmatrix}4\\\\2\\end{pmatrix}$ は同じ固有ベクトルです（向きが同じ）。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '固有空間とは',
        content: `
<p>固有値 $\\lambda$ に対する固有ベクトルをすべて集めた集合（と零ベクトルを加えたもの）を<strong>固有空間</strong>（eigenspace）といいます。</p>

<p>固有空間は部分空間です ─ つまり「その中でベクトルを足したり定数倍しても、また同じ固有値の固有ベクトルになる」ということです。</p>

<div class="important">
<p><strong>重要な性質：異なる固有値の固有ベクトルは一次独立</strong><br>
例えば $\\lambda_1 = 5$ の固有ベクトル $\\vec{v}_1 = \\begin{pmatrix}2\\\\1\\end{pmatrix}$ と $\\lambda_2 = 2$ の固有ベクトル $\\vec{v}_2 = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$ は一次独立です（どちらかが相手の定数倍にはなれない）。<br>
これが明日学ぶ「対角化」の鍵になります！</p>
</div>

<p><strong>固有値の全体的な性質：</strong></p>
<ul>
  <li>固有値の和 $= $ トレース</li>
  <li>固有値の積 $= $ 行列式</li>
  <li>$A$ が正則 $\\Leftrightarrow$ すべての固有値が $0$ でない</li>
  <li>$A^k$ の固有値は $\\lambda^k$（元の固有値の $k$ 乗）</li>
</ul>
`
      },
      {
        type: 'lesson',
        title: '複素固有値 ─ 回転行列の秘密',
        content: `
<p>実数を成分とする行列でも、固有値が複素数になることがあります。その代表例が<strong>回転行列</strong>です。</p>

<p>$R(\\theta) = \\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$ の特性方程式：</p>
$$\\lambda^2 - 2\\cos\\theta \\cdot \\lambda + 1 = 0$$
$$\\lambda = \\cos\\theta \\pm i\\sin\\theta = e^{\\pm i\\theta}$$

<div class="note">
<p><strong>なぜ実数の固有ベクトルがないか？</strong><br>
回転変換は（$90°$ 以外の角度では）どんな実数ベクトルも方向を変えてしまいます。だから「方向が変わらない」実数ベクトルは存在しません。固有値が複素数になるのはその数学的表れです。</p>
<p>逆に言えば：行列の固有値が複素数なら、その変換は「回転を含む」変換です！</p>
</div>

<p>Day 4 で学んだオイラーの公式 $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ がここで再登場します。回転行列の固有値は複素平面上の単位円上の点なのです。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'eigen-viz',
        instructions: '行列成分を変えて、固有値が複素数になるケース（回転的な変換）を探してみましょう。',
        config: { width: 600, height: 400, initialMatrix: [[0, -1], [1, 0]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ の $\\lambda = 5$ に対する固有ベクトルは？',
            options: ['$(1, 1)^T$', '$(2, 1)^T$', '$(1, 2)^T$', '$(1, -1)^T$'],
            answer: 1,
            explanation: '$(A - 5E)\\vec{v} = 0$ を解くと $-v_1 + 2v_2 = 0$ → $v_1 = 2v_2$ → $(2, 1)^T$'
          },
          {
            type: 'tf',
            question: '2D回転行列（$0° < \\theta < 360°$, $\\theta \\neq 180°$）は実数の固有値を持つ',
            answer: 1,
            explanation: '回転行列の固有値は $e^{\\pm i\\theta}$ で、$\\theta \\neq 0°, 180°$ のとき複素数です。実数の固有値はありません。'
          },
          {
            type: 'mc',
            question: '異なる固有値に属する固有ベクトルの関係は？',
            options: ['常に直交する', '常に一次独立', '常に平行', '特に関係はない'],
            answer: 1,
            explanation: '異なる固有値に属する固有ベクトルは常に一次独立です（必ずしも直交とは限りません）。'
          },
          {
            type: 'numeric',
            question: '固有値が $3, -1, 2$ である $3 \\times 3$ 行列の行列式は？',
            answer: -6,
            tolerance: 0.01,
            hint: '固有値の積 = 行列式',
            explanation: '$\\det(A) = 3 \\times (-1) \\times 2 = -6$'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '$(A - \\lambda E)\\vec{v} = \\vec{0}$ を掃き出し法で解いて固有ベクトルを求める',
          '固有空間：固有値 $\\lambda$ に対する固有ベクトル全体（部分空間）',
          '異なる固有値の固有ベクトルは一次独立',
          '回転行列の固有値は複素数 $e^{\\pm i\\theta}$（実数の固有ベクトルは存在しない）',
          '固有値の和 = トレース、固有値の積 = 行列式（$n\\times n$ でも成立）'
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
        title: '対角化 ─ 複雑な行列をシンプルにする',
        content: `
<p>行列を「一番扱いやすい形」に書き換えることができたら便利ですよね。最も扱いやすい形は<strong>対角行列</strong>（対角以外が全部 $0$）です。</p>

<p>対角行列 $D = \\begin{pmatrix}3&0\\\\0&-1\\end{pmatrix}$ は「$x$ 方向に3倍、$y$ 方向に $-1$ 倍」という単純な変換です。行列のべき乗も $D^n = \\begin{pmatrix}3^n&0\\\\0&(-1)^n\\end{pmatrix}$ と簡単です。</p>

<div class="note">
<p><strong>対角化とは：</strong><br>
行列 $A$ を $A = PDP^{-1}$ の形に分解することです。ここで $D$ は対角行列、$P$ は固有ベクトルを並べた行列です。</p>
</div>

<p><strong>なぜ成り立つ？</strong><br>
$A$ の固有ベクトル $\\vec{v}_1, \\vec{v}_2, \\ldots, \\vec{v}_n$ を列に並べた行列を $P = (\\vec{v}_1 | \\vec{v}_2 | \\cdots | \\vec{v}_n)$ とすると：</p>
$$AP = A(\\vec{v}_1 | \\cdots | \\vec{v}_n) = (\\lambda_1\\vec{v}_1 | \\cdots | \\lambda_n\\vec{v}_n) = PD$$
$$\\Rightarrow A = PDP^{-1}$$

<p>$P$ が正則（固有ベクトルが一次独立）なときだけこれが成り立ちます。</p>
`
      },
      {
        type: 'lesson',
        title: '対角化の手順と具体例',
        content: `
<p><strong>例：</strong>$A = \\begin{pmatrix}4&2\\\\1&3\\end{pmatrix}$ を対角化せよ。</p>

<p><strong>Step 1：</strong>固有値を求める（Day 20 でやりました）<br>
$\\lambda_1 = 5$, $\\lambda_2 = 2$</p>

<p><strong>Step 2：</strong>固有ベクトルを求める（Day 21 でやりました）<br>
$\\vec{v}_1 = \\begin{pmatrix}2\\\\1\\end{pmatrix}$, $\\vec{v}_2 = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$</p>

<p><strong>Step 3：</strong>$P$ と $D$ を構成する</p>
$$P = \\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}, \\quad D = \\begin{pmatrix}5&0\\\\0&2\\end{pmatrix}$$

<p>$P^{-1}$ を求めると（$\\det P = 2 + 1 = 3$）：</p>
$$P^{-1} = \\frac{1}{3}\\begin{pmatrix}1&1\\\\-1&2\\end{pmatrix}$$

<p>$PDP^{-1}$ を計算すると元の $A$ に戻ることが確認できます ✓</p>

<div class="note">
<p><strong>$P$ の列の順序に注意：</strong><br>
固有ベクトル $\\vec{v}_1$ が $P$ の第1列なら、$D$ の $(1,1)$ 成分が $\\lambda_1$ でなければなりません。対応が一致していれば列の順序は任意です。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '対角化の威力 ─ べき乗が一瞬で計算できる',
        content: `
<p>対角化の最大のメリットは<strong>行列のべき乗</strong>が簡単になることです：</p>

$$A^n = (PDP^{-1})^n = PD^nP^{-1}$$

<p>なぜなら $(PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1} = PD^2P^{-1}$ と中間の $P^{-1}P = E$ が消えるからです。</p>

<p>そして対角行列のべき乗は簡単：</p>
$$D^n = \\begin{pmatrix}\\lambda_1^n&0\\\\0&\\lambda_2^n\\end{pmatrix}$$

<div class="important">
<p><strong>ゲームでの応用：</strong><br>
「毎フレーム状態が変化するシミュレーション」では $\\vec{x}_{t+1} = A\\vec{x}_t$ を繰り返します。$t$ フレーム後の状態は $A^t\\vec{x}_0$。</p>
<p>対角化を使うと $A^t = PD^tP^{-1}$ = 各固有値の $t$ 乗だけの計算で済みます。</p>
<p>固有値の絶対値が $1$ より大きい成分は発散し、$1$ より小さいと減衰します。これでシステムが安定かどうかわかります！</p>
</div>

<div class="note">
<p><strong>対角化できない行列：</strong><br>
独立な固有ベクトルが $n$ 個揃わない行列は対角化できません。例：$\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$（固有値 $2$ が重複、固有ベクトルは1本だけ）。<br>
$n$ 個の<strong>異なる</strong>固有値を持てば必ず対角化可能です。</p>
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
            explanation: '$A^n = PD^nP^{-1}$。中間の $P^{-1}P = E$ が打ち消し合うため、$P$ と $P^{-1}$ は一番外側だけ残ります。'
          },
          {
            type: 'tf',
            question: 'すべての正方行列は対角化可能である',
            answer: 1,
            explanation: '対角化できない行列も存在します。例えば $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ は固有ベクトルが1本しかないため対角化できません。'
          },
          {
            type: 'mc',
            question: '$n \\times n$ 行列が対角化可能であるための十分条件は？',
            options: ['行列式が0でない', '対称行列である', '$n$ 個の異なる固有値を持つ', 'トレースが正'],
            answer: 2,
            explanation: '$n$ 個の異なる固有値があれば、$n$ 個の一次独立な固有ベクトルが得られ、必ず対角化可能です。'
          },
          {
            type: 'numeric',
            question: '$D = \\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$ のとき、$D^4$ の $(2,2)$ 成分は？',
            answer: 81,
            tolerance: 0.1,
            hint: '対角行列のべき乗は対角成分をそれぞれべき乗するだけ',
            explanation: '$D^4$ の $(2,2)$ 成分は $3^4 = 81$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '対角化：$A = PDP^{-1}$（$P$ は固有ベクトル行列、$D$ は固有値の対角行列）',
          '行列のべき乗：$A^n = PD^nP^{-1}$（中間の $P^{-1}P$ が消えるから簡単）',
          '$n$ 個の異なる固有値を持てば必ず対角化可能',
          '対角化できない行列も存在する（固有ベクトルが不足する場合）',
          'ゲーム応用：離散シミュレーションの長期的な振る舞いを固有値で予測'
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
        title: '対称行列 ─ 最も「良い」行列',
        content: `
<p>$A^T = A$（転置しても変わらない）を満たす行列を<strong>実対称行列</strong>といいます。ゲーム物理や機械学習で頻繁に登場する「最良の行列」です。</p>

<p><strong>実対称行列の例：</strong></p>
$$\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}, \\quad \\begin{pmatrix}5&0&-2\\\\0&3&1\\\\-2&1&4\\end{pmatrix}$$

<p>対角成分を中心に「鏡のように対称」になっています。</p>

<div class="important">
<p><strong>スペクトル定理（実対称行列の最重要定理）：</strong></p>
<ol>
  <li>すべての固有値は<strong>実数</strong>になる（複素数にならない！）</li>
  <li>異なる固有値の固有ベクトルは<strong>直交</strong>する（一般の行列では「一次独立」止まり）</li>
  <li>必ず<strong>直交行列</strong>で対角化できる：$A = Q\\Lambda Q^T$</li>
</ol>
</div>

<p>一般の対角化では $A = PDP^{-1}$ ですが、対称行列では $P^{-1} = P^T$ の直交行列が使えます。<br>
逆行列の計算が転置だけで済むので、計算がとても楽になります！</p>
`
      },
      {
        type: 'lesson',
        title: '直交対角化の手順',
        content: `
<p><strong>例：</strong>$A = \\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$ を直交対角化せよ。</p>

<p><strong>Step 1：固有値を求める</strong></p>
$$\\lambda^2 - 6\\lambda + 8 = 0 \\Rightarrow \\lambda_1 = 4, \\; \\lambda_2 = 2$$

<p><strong>Step 2：固有ベクトルを求める</strong></p>
$$\\lambda_1 = 4: \\quad \\vec{v}_1 = \\begin{pmatrix}1\\\\1\\end{pmatrix}, \\qquad \\lambda_2 = 2: \\quad \\vec{v}_2 = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$$

<p>確認：$\\vec{v}_1 \\cdot \\vec{v}_2 = 1 \\times (-1) + 1 \\times 1 = 0$ ✓（直交している！）</p>

<p><strong>Step 3：正規化</strong>（長さを $1$ にする）</p>
$$\\hat{v}_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\1\\end{pmatrix}, \\quad \\hat{v}_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}-1\\\\1\\end{pmatrix}$$

<p><strong>Step 4：直交行列 $Q$ を作る</strong></p>
$$Q = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}, \\quad \\Lambda = \\begin{pmatrix}4&0\\\\0&2\\end{pmatrix}$$

<p>これで $A = Q\\Lambda Q^T$ が成り立ちます ✓</p>
`
      },
      {
        type: 'lesson',
        title: 'ゲームでの応用',
        content: `
<p>対称行列と直交対角化は、ゲーム開発で驚くほど多く登場します：</p>

<div class="note">
<p><strong>慣性テンソル：</strong><br>
剛体（形が変わらないオブジェクト）の「回りやすさ」を表すのが慣性テンソルという対称行列です。これを直交対角化すると<strong>主軸</strong>（最も回りやすい・回りにくい方向）が分かります。</p>
</div>

<div class="note">
<p><strong>OBB（Oriented Bounding Box）：</strong><br>
3Dモデルの頂点群（点の集まり）の「広がりの傾向」を表す共分散行列は対称行列です。これを直交対角化すると、モデルに最もフィットする向きの直方体（当たり判定）が計算できます。</p>
</div>

<div class="note">
<p><strong>主成分分析（PCA）：</strong><br>
ゲームのAIや機械学習で、データの「重要な方向」を抽出するPCAも対称行列の直交対角化を使います。</p>
</div>

<p>「行列を転置しても変わらない」という一見シンプルな性質が、これだけ豊かな結果をもたらしています。</p>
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
            explanation: 'スペクトル定理により、実対称行列の固有値はすべて必ず実数です。複素数になりません。'
          },
          {
            type: 'mc',
            question: '実対称行列 $A$ の直交対角化 $A = Q\\Lambda Q^T$ において、$Q^{-1}$ は？',
            options: ['$Q$', '$Q^T$', '$-Q$', '$\\Lambda^{-1}$'],
            answer: 1,
            explanation: '$Q$ は直交行列なので $Q^{-1} = Q^T$ です。転置するだけで逆行列が得られます。'
          },
          {
            type: 'tf',
            question: '実対称行列の異なる固有値の固有ベクトルは必ず直交する',
            answer: 0,
            explanation: 'これは実対称行列の重要な性質です！一般の行列では「一次独立」だけですが、対称行列では「直交」します。'
          },
          {
            type: 'mc',
            question: 'ゲームでOBBを計算するとき、何の行列を直交対角化する？',
            options: ['回転行列', '射影行列', '点群の共分散行列', '逆行列'],
            answer: 2,
            explanation: '点群の共分散行列（対称行列）を直交対角化し、固有ベクトルをOBBの軸方向にします。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'スペクトル定理：実対称行列は実固有値を持ち、直交行列で対角化可能',
          '直交対角化：$A = Q\\Lambda Q^T$（$Q^{-1} = Q^T$ なので計算が楽！）',
          '異なる固有値の固有ベクトルは直交（一般の行列では「一次独立」止まり）',
          'ゲーム応用：慣性テンソルの主軸、OBBの計算、PCAによるデータ分析'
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
        title: '二次形式 ─ べクトルを使った二次式',
        content: `
<p>中学で「$ax^2 + bxy + cy^2$」という形の式を見たことがあるかもしれません。これは「2変数の二次式」ですが、行列を使うとすっきり書けます。</p>

<div class="note">
<p><strong>二次形式</strong>（quadratic form）：対称行列 $A$ とベクトル $\\vec{x}$ を使って：</p>
$$q(\\vec{x}) = \\vec{x}^T A\\vec{x}$$
<p>2変数の場合、$\\vec{x} = \\begin{pmatrix}x\\\\y\\end{pmatrix}$, $A = \\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}$ として：</p>
$$q(x, y) = \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix} = ax^2 + 2bxy + cy^2$$
</div>

<p><strong>直交対角化で簡単になる：</strong><br>
$A = Q\\Lambda Q^T$ を代入して $\\vec{y} = Q^T\\vec{x}$ と変数変換すると：</p>
$$q = \\vec{y}^T\\Lambda\\vec{y} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2$$

<p>$xy$ の「交差項」が消えます！固有値（$\\lambda_1$, $\\lambda_2$）だけで二次形式の性質が決まります。</p>
`
      },
      {
        type: 'lesson',
        title: '正定値・不定値 ─ 形の分類',
        content: `
<p>二次形式 $q(\\vec{x}) = \\lambda_1 y_1^2 + \\lambda_2 y_2^2$ の形状は固有値の符号で決まります：</p>

<div class="important">
<p><strong>分類（固有値の符号で決まる）：</strong></p>
<ul>
  <li><strong>正定値</strong>：全固有値 $> 0$ → $q > 0$（原点以外で常に正）→ 楕円の形</li>
  <li><strong>負定値</strong>：全固有値 $< 0$ → $q < 0$ → 逆向きの楕円</li>
  <li><strong>不定値</strong>：正と負の固有値が混在 → 双曲線の形（鞍点）</li>
</ul>
</div>

<p><strong>具体例：</strong><br>
$q(x, y) = x^2 + y^2 = 1$ は円。固有値はどちらも $1$（正定値）。</p>
<p>$q(x, y) = \\frac{x^2}{4} + y^2 = 1$ は楕円。固有値は $1/4$ と $1$（正定値）。</p>
<p>$q(x, y) = x^2 - y^2 = 1$ は双曲線。固有値は $1$ と $-1$（不定値）。</p>

<div class="note">
<p><strong>正定値行列はゲームで重要：</strong><br>
物理シミュレーションの質量行列、剛体の慣性テンソル、機械学習のカーネル行列など、多くの重要な行列は正定値対称行列です。「エネルギーは非負」という物理的制約が数学的に「正定値」として表れます。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: 'オイラーの回転定理',
        content: `
<p>3Dゲームで「キャラクターが向きを変える」とき、実は必ず「ある軸まわりの回転」として表現できます。これを<strong>オイラーの回転定理</strong>といいます。</p>

<div class="important">
<p><strong>オイラーの回転定理：</strong><br>
3次元空間における任意の回転は、ある1つの軸まわりの1回の回転で表現できる。</p>
</div>

<p><strong>固有値による証明の概要：</strong></p>
<ol>
  <li>3D回転行列 $R$ は $3 \\times 3$ 直交行列で $\\det(R) = 1$</li>
  <li>$3$ 次の特性方程式は必ず少なくとも1つの実数の解（実固有値）を持つ</li>
  <li>直交行列の固有値の絶対値は $1$（$|\\lambda| = 1$）なので、実固有値は $\\pm 1$</li>
  <li>$\\det(R) = \\lambda_1\\lambda_2\\lambda_3 = 1$ という条件から、実固有値は $+1$ が少なくとも1つある</li>
  <li>固有値 $1$ の固有ベクトルが<strong>回転軸</strong>です！（回転しても方向が変わらない）</li>
</ol>

<div class="note">
<p><strong>ゲームへの応用：</strong><br>
どんな複雑な姿勢変化も「この軸まわりにこの角度だけ回転した」と表現できます。これが Day 28 で学ぶ回転ベクトルや、Day 29〜30 のクォータニオンの基礎になります。</p>
</div>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '対称行列を設定して、変換の形状を確認しましょう。',
        config: { width: 600, height: 400, initialMatrix: [[2, 1], [1, 2]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '固有値が $3, 5$ の対称行列が定める二次形式の種類は？',
            options: ['正定値', '負定値', '不定値', '半正定値'],
            answer: 0,
            explanation: 'すべての固有値が正なので正定値です。$q(\\vec{x}) > 0$（$\\vec{x} \\neq \\vec{0}$）で楕円の形になります。'
          },
          {
            type: 'mc',
            question: '固有値が $2, -1$ の対称行列が定める二次曲線 $\\vec{x}^T A\\vec{x} = 1$ の形状は？',
            options: ['楕円', '双曲線', '放物線', '円'],
            answer: 1,
            explanation: '正と負の固有値が混在（不定値）なので双曲線になります。'
          },
          {
            type: 'tf',
            question: 'オイラーの回転定理：3D空間の任意の回転は1つの軸まわりの回転で表現できる',
            answer: 0,
            explanation: 'これはオイラーの回転定理の内容で、正しいです。回転行列は必ず固有値 $1$ を持ち、その固有ベクトルが回転軸です。'
          },
          {
            type: 'numeric',
            question: '回転行列の複素固有値が $e^{i\\pi/3}$ のとき、回転角は何度？',
            answer: 60,
            tolerance: 0.1,
            hint: '$e^{i\\theta}$ の $\\theta$ が回転角。$\\pi/3$ ラジアンは何度？',
            explanation: '$\\pi/3 = 60°$。複素固有値 $e^{\\pm i\\theta}$ の $\\theta$ が回転角です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '二次形式：$q(\\vec{x}) = \\vec{x}^T A\\vec{x}$。直交対角化で交差項を消去できる',
          '正定値（全固有値 $> 0$）→ 楕円、不定値（正負混在）→ 双曲線',
          'オイラーの回転定理：任意の3D回転には回転軸が存在する（固有値 $1$ の固有ベクトル）',
          'ゲーム物理：剛体の回転は必ず1本の回転軸で記述できる → クォータニオンの基盤'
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
        title: '平行移動 ─ 線形変換で表せない変換',
        content: `
<p>ゲームで一番よく使う変換は何でしょう？おそらく「キャラクターを移動させる」ことですね。でも実は、平行移動は今まで学んだ線形変換では表現できないんです！</p>

<div class="note">
<p><strong>なぜ平行移動は線形変換でないか：</strong><br>
線形変換 $f$ は必ず $f(\\vec{0}) = \\vec{0}$（原点は原点に移る）を満たします。<br>
しかし平行移動 $f(\\vec{x}) = \\vec{x} + \\vec{t}$ は $f(\\vec{0}) = \\vec{t} \\neq \\vec{0}$。<br>
原点が動いてしまうので線形変換ではありません。</p>
</div>

<p><strong>アフィン変換</strong>（affine transformation）とは「線形変換 + 平行移動」の組み合わせです：</p>
$$\\vec{y} = A\\vec{x} + \\vec{t}$$

<p>回転・拡大縮小・せん断（線形変換）に加えて、平行移動もできます。これでほとんどのゲームの変換が表現できます。</p>

<p><strong>でも問題が：</strong>$A\\vec{x} + \\vec{t}$ という形では「行列の積」だけで書けません。変換を合成するたびに別々の計算が必要です。これは不便です…</p>
`
      },
      {
        type: 'lesson',
        title: 'ホモジニアス座標 ─ 次元を1つ増やす工夫',
        content: `
<p>この問題を解決する天才的なアイデアが<strong>ホモジニアス座標</strong>（同次座標）です。次元を1つ増やして、余分な成分 $w = 1$ を追加します。</p>

<p>2Dの場合：$(x, y) \\to (x, y, 1)$</p>
<p>3Dの場合：$(x, y, z) \\to (x, y, z, 1)$</p>

<p>すると平行移動が行列の積で書けます！</p>

<div class="formula-block">
$$\\begin{pmatrix}y_1\\\\y_2\\\\1\\end{pmatrix} = \\begin{pmatrix}a_{11}&a_{12}&t_1\\\\a_{21}&a_{22}&t_2\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_2\\\\1\\end{pmatrix}$$
</div>

<p>右辺を計算すると $y_1 = a_{11}x_1 + a_{12}x_2 + t_1$ となって、ちゃんとアフィン変換 $A\\vec{x} + \\vec{t}$ になっています！</p>

<div class="important">
<p><strong>3Dゲームの4×4行列の構造：</strong></p>
$$M = \\begin{pmatrix} & \\text{回転・スケール} & & \\vec{t}\\\\ & 3\\times3 & & \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$$
<p>左上 $3\\times3$ が線形変換部分（回転・拡大縮小）、右の列が平行移動、最下行は $(0,0,0,1)$。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: 'TRS変換とMVPパイプライン',
        content: `
<p><strong>TRS変換：</strong><br>
ゲームオブジェクトの変換は3つの要素の合成です：</p>
<ol>
  <li><strong>S（Scale）：</strong>拡大縮小 → 行列 $S$</li>
  <li><strong>R（Rotation）：</strong>回転 → 行列 $R$</li>
  <li><strong>T（Translation）：</strong>平行移動 → 行列 $T$</li>
</ol>

<p>ベクトルに「まず拡大、次に回転、最後に移動」の順で適用します。行列は右から左に読むので：</p>
$$M = T \\cdot R \\cdot S$$

<p><strong>順序が大事：</strong>「先に移動してから回転」すると全く違う結果になります！（行列の積は非可換でしたね）</p>

<div class="important">
<p><strong>MVPパイプライン（3Dレンダリングの核心）：</strong></p>
$$\\vec{v}_{\\text{画面}} = P \\cdot V \\cdot M \\cdot \\vec{v}_{\\text{ローカル}}$$
<ul>
  <li><strong>M（Model行列）：</strong>オブジェクト自身の位置・向き・大きさ</li>
  <li><strong>V（View行列）：</strong>カメラの位置・向き（カメラの逆変換）</li>
  <li><strong>P（Projection行列）：</strong>透視投影（遠くのものが小さく見える効果）</li>
</ul>
<p>GPUはこの $4\\times4$ 行列の掛け算を毎フレーム何百万頂点に対して行います。</p>
</div>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列の成分を変えて、拡大・回転・せん断などの線形変換を視覚的に確認しましょう。',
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
            explanation: '3D点 $(x, y, z)$ を $(x, y, z, 1)$ と表し、$4\\times4$ 行列で変換します。$w = 1$ があることで平行移動が行列積で表せます。'
          },
          {
            type: 'mc',
            question: 'TRS変換の行列の積の正しい順序は？（右からベクトルに適用）',
            options: ['$S \\cdot R \\cdot T$', '$T \\cdot R \\cdot S$', '$R \\cdot T \\cdot S$', '$T \\cdot S \\cdot R$'],
            answer: 1,
            explanation: 'ベクトルに先に S、次に R、最後に T を適用するので、行列積は $T \\cdot R \\cdot S$（行列は右から左に読む）。'
          },
          {
            type: 'mc',
            question: 'MVPパイプラインのV行列（ビュー行列）の役割は？',
            options: ['頂点の色を決める', 'ワールド座標をカメラ座標に変換する', 'テクスチャを貼り付ける', 'ライティング計算をする'],
            answer: 1,
            explanation: 'V行列はカメラの逆変換をかけて、ワールド空間の点をカメラから見た座標系に変換します。'
          },
          {
            type: 'tf',
            question: '平行移動は線形変換である',
            answer: 1,
            explanation: '平行移動は $f(\\vec{0}) = \\vec{t} \\neq \\vec{0}$ なので線形変換ではありません。ホモジニアス座標を使うことで行列の積として表現できます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'アフィン変換 = 線形変換 + 平行移動。平行移動は線形変換ではない（原点が動く）',
          'ホモジニアス座標：次元を1つ増やして $(x,y,z,1)$ とし、平行移動も行列積で表現',
          '4×4行列の構造：左上3×3が回転・スケール、右の列が平行移動',
          'TRS順序：$M = T \\cdot R \\cdot S$（行列は右から適用。順序を間違えると破滅！）',
          'MVPパイプライン：$P \\cdot V \\cdot M$ で3D頂点を画面座標へ変換'
        ]
      }
    ]
  }

};

export default days;
