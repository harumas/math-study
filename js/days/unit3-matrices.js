// ===== Unit 3: 行列 (Days 12-19) =====
// Based on SEGA「基礎線形代数講座」Lectures 4-5

const days = {
  // ===== Day 12: 行列の基本と演算 =====
  12: {
    day: 12,
    title: '行列の基本と演算',
    sections: [
      {
        type: 'lesson',
        title: '行列とは',
        content: `
<p>数を長方形状に並べたものを<strong>行列</strong>（matrix）と呼びます。$m$ 行 $n$ 列の行列を $m \\times n$ 行列と言います。</p>
$$A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix}$$
<p>歴史的には連立一次方程式の係数を整理するために導入されました。</p>
<p><strong>基本演算：</strong></p>
$$(A + B)_{ij} = a_{ij} + b_{ij}, \\quad (cA)_{ij} = c \\cdot a_{ij}$$
<p><strong>転置行列</strong> $A^T$：行と列を入れ替え。$(A^T)_{ij} = a_{ji}$</p>
`
      },
      {
        type: 'lesson',
        title: '特殊な行列',
        content: `
<ul>
  <li><strong>零行列</strong> $O$：全成分 $0$</li>
  <li><strong>単位行列</strong> $E$：対角が $1$、他が $0$。$AE = EA = A$</li>
  <li><strong>対角行列</strong>：対角以外すべて $0$</li>
  <li><strong>上三角・下三角行列</strong></li>
  <li><strong>対称行列</strong>：$A^T = A$</li>
</ul>
$$E = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列の成分を変えて、ベクトルの変換を観察しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'mc', question: '$3 \\times 2$ 行列の成分数は？', options: ['5', '6', '8', '9'], answer: 1, hint: '行数×列数', explanation: '$3 \\times 2 = 6$ 個。' },
          { type: 'tf', question: '$(A^T)^T = A$ は常に成り立つ。', answer: 0, hint: '転置を2回', explanation: '転置を2回行うと元に戻ります。' },
          { type: 'mc', question: '対称行列の条件は？', options: ['$A^T = -A$', '$A^T = A$', '$A^2 = A$', '$A^T = A^{-1}$'], answer: 1, hint: '転置不変', explanation: '$A^T = A$ が対称行列の定義です。' }
        ]
      },
      { type: 'summary', points: ['行列は $m \\times n$ の数の配列。$a_{ij}$ は第 $i$ 行第 $j$ 列の成分', '転置 $A^T$：行と列を交換。$(A^T)^T = A$', '単位行列 $E$ は乗法の単位元：$AE = EA = A$', '対称行列 $A^T = A$ は固有値理論で重要'] }
    ]
  },

  // ===== Day 13: 行列の積 =====
  13: {
    day: 13,
    title: '行列の積',
    sections: [
      {
        type: 'lesson',
        title: '行列の積の定義',
        content: `
<p>$m \\times n$ 行列 $A$ と $n \\times p$ 行列 $B$ の積 $AB$ は $m \\times p$ 行列：</p>
$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$
<p>$A$ の第 $i$ 行と $B$ の第 $j$ 列の内積です。次元適合：$(m \\times \\underline{n})(\\underline{n} \\times p) = (m \\times p)$</p>
<p><strong>例：</strong></p>
$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix} = \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$$
`
      },
      {
        type: 'lesson',
        title: '積の性質',
        content: `
<p>結合法則 $(AB)C = A(BC)$、分配法則 $A(B+C) = AB+AC$ は成立。</p>
<div class="warning-box"><p><strong>交換法則は不成立：</strong>$AB \\neq BA$ が一般的。ゲーム開発で変換の順序が重要な理由です。</p></div>
<p>転置の性質：$(AB)^T = B^T A^T$（順序逆転）</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '2つの変換の合成で順序の違いを確認しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'numeric', question: '$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$, $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$ のとき $(AB)_{11}$ は？', answer: 4, tolerance: 0, hint: '$1 \\times 2 + 2 \\times 1$', explanation: '$(AB)_{11} = 1 \\cdot 2 + 2 \\cdot 1 = 4$' },
          { type: 'tf', question: '行列の積は交換法則が成り立つ。', answer: 1, hint: '反例あり', explanation: '一般に $AB \\neq BA$ です。' },
          { type: 'mc', question: '$(AB)^T$ は？', options: ['$A^T B^T$', '$B^T A^T$', '$A^T + B^T$', '$(A+B)^T$'], answer: 1, hint: '順序逆転', explanation: '$(AB)^T = B^T A^T$' }
        ]
      },
      { type: 'summary', points: ['$(AB)_{ij} = \\sum_k a_{ik}b_{kj}$：行と列の内積', '次元適合：$A$ の列数 $= B$ の行数', '結合・分配法則は成立、交換法則は不成立', '$(AB)^T = B^T A^T$'] }
    ]
  },

  // ===== Day 14: 掃き出し法と連立方程式 =====
  14: {
    day: 14,
    title: '掃き出し法と連立方程式',
    sections: [
      {
        type: 'lesson',
        title: '連立方程式と行基本変形',
        content: `
<p>$A\\mathbf{x} = \\mathbf{b}$ を拡大行列 $[A|\\mathbf{b}]$ で表し、<strong>行基本変形</strong>で解きます。</p>
<p><strong>3つの行基本変形：</strong></p>
<ol><li>行の入れ替え</li><li>行を $c(\\neq 0)$ 倍</li><li>行に別の行の定数倍を加える</li></ol>
<p>これらで行階段形→簡約行階段形に変形するのが<strong>掃き出し法</strong>（ガウスの消去法）です。</p>
`
      },
      {
        type: 'lesson',
        title: '解の分類',
        content: `
<p><strong>解の3パターン：</strong></p>
<ul>
  <li><strong>一意解</strong>：フルランク（ピボットが各列にある）</li>
  <li><strong>無限解</strong>：自由変数あり（ランク &lt; 変数数、矛盾なし）</li>
  <li><strong>解なし</strong>：矛盾行 $0 = c\\;(c \\neq 0)$ が出現</li>
</ul>
<div class="info-box"><p><strong>ベクトルの視点：</strong>$A\\mathbf{x} = \\mathbf{b}$ は「$\\mathbf{b}$ は $A$ の列ベクトルの張る空間に入るか？」と同じ問いです。</p></div>
`
      },
      {
        type: 'visualization',
        vizType: 'gaussian-steps',
        instructions: '掃き出し法のステップを観察しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'mc', question: '行基本変形でないものは？', options: ['行の入れ替え', '行を $c$ 倍', '列の入れ替え', '行に行の定数倍を加える'], answer: 2, hint: '行に対する操作のみ', explanation: '列操作は行基本変形ではありません。' },
          { type: 'numeric', question: '$\\begin{pmatrix}2 & 1 \\\\ 1 & 3\\end{pmatrix}\\begin{pmatrix}x \\\\ y\\end{pmatrix} = \\begin{pmatrix}5 \\\\ 10\\end{pmatrix}$ の $x$ は？', answer: 1, tolerance: 0, hint: '掃き出し法で解く', explanation: '$x=1, y=3$。' },
          { type: 'mc', question: '無限解が出るのは？', options: ['行列式≠0', 'ランク=変数数', 'ランク<変数数かつ矛盾なし', 'すべての成分が正'], answer: 2, hint: '自由変数の存在', explanation: 'ランク<変数数で矛盾がなければ自由変数が生じ無限解。' }
        ]
      },
      { type: 'summary', points: ['$A\\mathbf{x}=\\mathbf{b}$ を拡大行列 $[A|\\mathbf{b}]$ に変換', '3つの行基本変形で行階段形→簡約行階段形', '解は一意解・無限解・解なしの3パターン', 'ベクトル視点：$\\mathbf{b}$ が列空間に入るかの問題'] }
    ]
  },

  // ===== Day 15: 行列式 =====
  15: {
    day: 15,
    title: '行列式',
    sections: [
      {
        type: 'lesson',
        title: '体積関数から行列式へ',
        content: `
<p>Day 10 の体積関数 $V(\\mathbf{a}_1, \\ldots, \\mathbf{a}_n)$ を列ベクトルとする行列 $A$ に対して：</p>
$$\\det(A) = V(\\text{$A$の列ベクトル})$$
<p>セガの資料では、多重線形性・交代性・正規化の3条件が行列式を一意に決定すると説明されています。</p>
<p><strong>$2 \\times 2$：</strong>$\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix} = ad - bc$（たすきがけ）</p>
<p><strong>幾何学的意味：</strong>列ベクトルが作る平行四辺形の<strong>符号付き面積</strong>。</p>
`
      },
      {
        type: 'lesson',
        title: '行列式の計算と性質',
        content: `
<p><strong>$3 \\times 3$：余因子展開</strong></p>
$$\\det(A) = a_{11}(a_{22}a_{33}-a_{23}a_{32}) - a_{12}(a_{21}a_{33}-a_{23}a_{31}) + a_{13}(a_{21}a_{32}-a_{22}a_{31})$$
<p><strong>重要な性質：</strong></p>
<ul>
  <li>$\\det(AB) = \\det(A)\\det(B)$</li>
  <li>$\\det(A^T) = \\det(A)$</li>
  <li>行を入れ替えると符号反転</li>
  <li>$\\det(A) = 0 \\Leftrightarrow$ 列が一次従属（特異行列）</li>
</ul>
`
      },
      {
        type: 'visualization',
        vizType: 'determinant-area',
        instructions: '列ベクトルを動かして行列式（面積）の変化を観察しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'numeric', question: '$\\det\\begin{pmatrix}3 & 1 \\\\ 2 & 4\\end{pmatrix}$ は？', answer: 10, tolerance: 0, hint: '$ad-bc$', explanation: '$3\\times4 - 1\\times2 = 10$' },
          { type: 'tf', question: '$\\det(AB) = \\det(A) + \\det(B)$', answer: 1, hint: '和ではない', explanation: '$\\det(AB) = \\det(A)\\cdot\\det(B)$（積）。' },
          { type: 'mc', question: '$\\det(A)=0$ の意味は？', options: ['$A$は対角行列', '列が一次独立', '列が一次従属', '$A$は対称'], answer: 2, hint: '体積=0', explanation: '行列式0は列が一次従属、体積が潰れることを意味します。' },
          { type: 'numeric', question: '$\\det\\begin{pmatrix}2 & 0 \\\\ 0 & 5\\end{pmatrix}$ は？', answer: 10, tolerance: 0, hint: '対角行列の行列式', explanation: '対角行列の行列式は対角成分の積：$2\\times5=10$。' }
        ]
      },
      { type: 'summary', points: ['行列式＝体積関数：多重線形性・交代性・正規化で一意に決まる', '$2\\times2$：$ad-bc$（符号付き面積）', '$\\det(AB)=\\det(A)\\det(B)$、$\\det(A^T)=\\det(A)$', '$\\det(A)=0 \\Leftrightarrow$ 列が一次従属（特異）'] }
    ]
  },

  // ===== Day 16: 線形変換 =====
  16: {
    day: 16,
    title: '線形変換',
    sections: [
      {
        type: 'lesson',
        title: '線形変換の定義',
        content: `
<p>$\\mathbf{y} = A\\mathbf{x}$ という写像を<strong>線形変換</strong>と呼びます。線形性の条件：</p>
<ol><li>$f(\\mathbf{x}+\\mathbf{y}) = f(\\mathbf{x})+f(\\mathbf{y})$</li><li>$f(c\\mathbf{x}) = cf(\\mathbf{x})$</li></ol>
<p>標準基底 $\\mathbf{e}_i$ の像が $A$ の第 $i$ 列：$A\\mathbf{e}_i = (A\\text{の第}i\\text{列})$</p>
<p>つまり行列の各列は「基底がどこへ移るか」を表しています。</p>
`
      },
      {
        type: 'lesson',
        title: '線形変換の例',
        content: `
<p><strong>回転</strong> $R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$
<strong>拡大縮小</strong> $\\begin{pmatrix}s_x & 0 \\\\ 0 & s_y\\end{pmatrix}$</p>
<p><strong>せん断</strong> $\\begin{pmatrix}1 & k \\\\ 0 & 1\\end{pmatrix}$
<strong>射影</strong> $\\begin{pmatrix}1 & 0 \\\\ 0 & 0\\end{pmatrix}$</p>
<div class="info-box"><p>$|\\det(A)|$ は面積拡大率。$\\det=0$ なら次元が潰れて不可逆。</p></div>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列の成分を変えて格子の変形を観察しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'mc', question: '線形変換の性質は？', options: ['$f(0)=1$', '$f(\\mathbf{x}+\\mathbf{y})=f(\\mathbf{x})f(\\mathbf{y})$', '$f(c\\mathbf{x})=cf(\\mathbf{x})$', '$f(\\mathbf{x})>0$'], answer: 2, hint: '斉次性', explanation: '斉次性 $f(c\\mathbf{x})=cf(\\mathbf{x})$ は線形変換の条件の1つ。' },
          { type: 'tf', question: '2D回転行列の行列式は常に1。', answer: 0, hint: '$\\cos^2+\\sin^2$', explanation: '$\\det(R)=\\cos^2\\theta+\\sin^2\\theta=1$。' },
          { type: 'mc', question: '$A$の第2列は何を表す？', options: ['固有ベクトル', '$\\mathbf{e}_2$の像', '逆行列の列', '行列式'], answer: 1, hint: '$A\\mathbf{e}_2$', explanation: '$A\\mathbf{e}_2 = A$の第2列。基底の行き先。' }
        ]
      },
      { type: 'summary', points: ['線形変換 $\\mathbf{y}=A\\mathbf{x}$：加法性と斉次性', '$A$の各列は基底 $\\mathbf{e}_i$ の像', '回転・拡大・せん断・射影を行列で表現', '$|\\det(A)|$ は面積拡大率'] }
    ]
  },

  // ===== Day 17: 逆行列と正則行列 =====
  17: {
    day: 17,
    title: '逆行列と正則行列',
    sections: [
      {
        type: 'lesson',
        title: '逆行列',
        content: `
<p>$AA^{-1}=A^{-1}A=E$ を満たす $A^{-1}$ が<strong>逆行列</strong>。</p>
<p><strong>$2\\times2$：</strong>$A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}$（$\\det \\neq 0$）</p>
<p>一般には $[A|E]$ を掃き出して $[E|A^{-1}]$ を得ます（ガウス・ジョルダン法）。</p>
<p>性質：$(AB)^{-1}=B^{-1}A^{-1}$（順序逆転）、$(A^T)^{-1}=(A^{-1})^T$</p>
`
      },
      {
        type: 'lesson',
        title: '正則行列の5つの同値条件',
        content: `
<div class="info-box">
<p>$n\\times n$ 行列 $A$ について以下は<strong>すべて同値</strong>：</p>
<ol>
  <li>$A^{-1}$ が存在する</li>
  <li>$A\\mathbf{x}=\\mathbf{0}$ は $\\mathbf{x}=\\mathbf{0}$ のみ</li>
  <li>任意の $\\mathbf{b}$ に対し $A\\mathbf{x}=\\mathbf{b}$ は一意解</li>
  <li>列ベクトルが一次独立</li>
  <li>$\\operatorname{rank}(A)=n$（$\\det(A)\\neq0$）</li>
</ol>
</div>
<p>1つでも成り立てばすべて成立。これを満たす行列が<strong>正則行列</strong>です。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '$A$ の後に $A^{-1}$ を適用して元に戻ることを確認しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'numeric', question: '$A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ の $A^{-1}$ の $(1,1)$ 成分は？', answer: 1, tolerance: 0, hint: '$\\det=1$', explanation: '$A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$。' },
          { type: 'mc', question: '$(AB)^{-1}$ は？', options: ['$A^{-1}B^{-1}$', '$B^{-1}A^{-1}$', '$A^{-1}+B^{-1}$', '$(A+B)^{-1}$'], answer: 1, hint: '順序逆転', explanation: '$(AB)^{-1}=B^{-1}A^{-1}$。' },
          { type: 'tf', question: '$\\det(A)=0$ のとき逆行列は存在する。', answer: 1, hint: '正則条件', explanation: '$\\det=0$ は特異行列。逆行列なし。' },
          { type: 'mc', question: '正則行列の条件に含まれないものは？', options: ['逆行列が存在', '$A\\mathbf{x}=0$ は自明解のみ', '$A$は対称', '列が一次独立'], answer: 2, hint: '対称性は無関係', explanation: '対称であることは正則性とは別の性質。' }
        ]
      },
      { type: 'summary', points: ['$A^{-1}$：$AA^{-1}=E$。$(AB)^{-1}=B^{-1}A^{-1}$', '$2\\times2$：$\\frac{1}{\\det}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$', '正則行列の5同値条件：逆行列⟺自明解⟺一意解⟺列独立⟺フルランク', '$\\det=0$ なら特異（非正則）'] }
    ]
  },

  // ===== Day 18: 直交行列 =====
  18: {
    day: 18,
    title: '直交行列',
    sections: [
      {
        type: 'lesson',
        title: '直交行列の定義と性質',
        content: `
<p><strong>定義：</strong>$R^TR=E$（$R^{-1}=R^T$）を満たす行列が<strong>直交行列</strong>。</p>
<p>列ベクトル（行ベクトル）がすべて<strong>正規直交系</strong>をなすことと同値です。</p>
<p><strong>性質：</strong></p>
<ul>
  <li>長さ保存：$\\|R\\mathbf{x}\\|=\\|\\mathbf{x}\\|$</li>
  <li>内積保存：$(R\\mathbf{x})\\cdot(R\\mathbf{y})=\\mathbf{x}\\cdot\\mathbf{y}$</li>
  <li>$\\det(R)=\\pm1$：$+1$ で回転、$-1$ で鏡映</li>
</ul>
<p><strong>2D回転行列：</strong></p>
$$R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}, \\quad \\det=1$$
<p>$n$ 次元回転の自由度は $n(n-1)/2$（$n=3$ で3自由度）。</p>
`
      },
      {
        type: 'lesson',
        title: '複素数の行列表現（セガ第5講付録）',
        content: `
<p>Day 5 で学んだ複素数の行列表現を思い出しましょう。2D回転行列は実質的に複素数 $\\cos\\theta + i\\sin\\theta$ の行列表現です。</p>
<p>$I = \\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ は虚数単位 $i$ に対応し、$I^2 = -E$ を満たします。</p>
<p>この対応は「複素数の乗法 ＝ 2D回転」という関係を行列の言葉で再確認するものです。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '直交変換で単位円が保存されることを確認しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'mc', question: '直交行列 $R$ の定義は？', options: ['$R^T=R$', '$R^TR=E$', '$R^2=E$', '$\\det(R)=1$'], answer: 1, hint: '転置が逆行列', explanation: '$R^TR=E$。' },
          { type: 'tf', question: '直交行列の行列式は必ず $+1$。', answer: 1, hint: '鏡映は？', explanation: '$\\det=+1$（回転）or $-1$（鏡映）。' },
          { type: 'mc', question: '3次元回転の自由度は？', options: ['1', '2', '3', '6'], answer: 2, hint: '$n(n-1)/2$', explanation: '$3(2)/2=3$。' }
        ]
      },
      { type: 'summary', points: ['直交行列：$R^TR=E$。列・行が正規直交系', '長さ・内積を保存する等長変換', '$\\det=+1$は回転、$-1$は鏡映', '2D回転は複素数 $e^{i\\theta}$ の行列表現'] }
    ]
  },

  // ===== Day 19: 基底変換と変換の合成 =====
  19: {
    day: 19,
    title: '基底変換と変換の合成',
    sections: [
      {
        type: 'lesson',
        title: '能動変換と受動変換',
        content: `
<p>セガ第5講の核心。同じ線形変換でも基底の選び方で行列表現が変わります。</p>
<p><strong>能動変換</strong>（Active）：ベクトルそのものを動かす。$\\mathbf{y}=A\\mathbf{x}$</p>
<p><strong>受動変換</strong>（Passive）：座標系を変える。ベクトルは不変だが座標が変わる。</p>
<p><strong>基底変換行列 $P$：</strong></p>
$$\\mathbf{x}_C = P_{B\\to C}\\,\\mathbf{x}_B$$
<p>$P$ の各列は旧基底ベクトルの新座標での表現。</p>
`
      },
      {
        type: 'lesson',
        title: '相似変換と合成',
        content: `
<p><strong>相似変換：</strong>基底 $B$ での行列 $A_B$ を基底 $C$ で表すと：</p>
$$A_C = P^{-1}A_B P$$
<div class="info-box"><p>固有ベクトル基底にすると変換が対角行列に。これが Unit 4 の<strong>対角化</strong>です。</p></div>
<p><strong>合成変換：</strong>$f$ → $g$ の順に適用すると行列は $GF$。先の変換が右側です。</p>
<p>この順序はゲーム開発のモデル変換→ビュー変換→射影変換の合成 $P \\cdot V \\cdot M$ と対応します。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '異なる基底での同じベクトルの座標を観察しましょう。',
        config: { width: 500, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          { type: 'mc', question: '$A_B$ を基底 $C$ で表すと？', options: ['$PA_BP$', '$P^{-1}A_BP$', '$PA_BP^{-1}$', '$A_BP$'], answer: 1, hint: '相似変換', explanation: '$A_C=P^{-1}A_BP$。' },
          { type: 'mc', question: '能動変換とは？', options: ['座標系を回す', 'ベクトルを動かす', '行列を転置', '基底を正規化'], answer: 1, hint: 'ベクトルが動く', explanation: '能動変換はベクトルそのものを動かす。' },
          { type: 'tf', question: '$f$→$g$ の順に適用するとき行列は $GF$。', answer: 0, hint: '先の変換が右', explanation: '$g(f(\\mathbf{x}))=(GF)\\mathbf{x}$。' }
        ]
      },
      { type: 'summary', points: ['基底が変われば行列表現も変わる', '能動変換はベクトルを動かし、受動変換は座標系を変える', '相似変換：$A_C=P^{-1}A_BP$（対角化の基礎）', '合成変換 $f$→$g$ の行列は $GF$（先が右）'] }
    ]
  }
};

export default days;
