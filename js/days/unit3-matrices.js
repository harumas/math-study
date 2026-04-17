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
        title: 'ゲームの中の行列',
        content: `
<p>3Dゲームで「キャラクターを右に45度回転させる」「2倍に拡大する」「カメラから見た座標に変換する」── これらすべては<strong>行列</strong>（matrix）という道具で計算しています。</p>

<div class="note">
<p><strong>行列って何？</strong><br>
数を長方形に並べたものです。例えば2行2列の行列はこんな形：</p>
$$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$$
<p>上の段が「1行目」、下の段が「2行目」。左の列が「1列目」、右の列が「2列目」です。</p>
</div>

<p><strong>$m \\times n$ 行列</strong>とは「$m$ 行・$n$ 列」の行列のことです。成分の数は $m \\times n$ 個です。</p>
<p>$a_{ij}$ は第 $i$ 行・第 $j$ 列の成分を表します（$i$ が行、$j$ が列）。</p>

<p><strong>歴史的な背景：</strong><br>
行列はもともと「連立方程式を整理するための道具」として生まれました。それが19〜20世紀になって、物理学・コンピュータグラフィクス・機械学習など、あらゆる分野で使われる最重要ツールになりました。</p>
`
      },
      {
        type: 'lesson',
        title: '行列の足し算・定数倍・転置',
        content: `
<p>行列の計算はシンプルです。<strong>足し算</strong>は同じ位置の成分どうしを足します：</p>
$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix} = \\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$$

<p><strong>定数倍</strong>はすべての成分を掛けます：</p>
$$3 \\times \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = \\begin{pmatrix} 3 & 6 \\\\ 9 & 12 \\end{pmatrix}$$

<p><strong>転置行列</strong> $A^T$ とは、行と列を入れ替えた行列です。たとえば：</p>
$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\Rightarrow A^T = \\begin{pmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{pmatrix}$$
<p>2行3列の行列を転置すると3行2列になります。$(A^T)^T = A$（転置を2回やると元に戻る）。</p>

<div class="note">
<p><strong>特殊な行列たち：</strong></p>
<ul>
  <li><strong>零行列</strong> $O$：全成分が $0$（数の $0$ に対応）</li>
  <li><strong>単位行列</strong> $E$（または $I$）：対角が $1$、他が $0$。数でいう「$1$」に対応。$AE = EA = A$ が成り立つ</li>
  <li><strong>対称行列</strong>：$A^T = A$（行と列を入れ替えても変わらない）</li>
</ul>
$$E = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
</div>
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
          { type: 'mc', question: '$3 \\times 2$ 行列の成分数は？', options: ['5', '6', '8', '9'], answer: 1, hint: '行数 × 列数', explanation: '$3 \\times 2 = 6$ 個の成分があります。' },
          { type: 'tf', question: '$(A^T)^T = A$ は常に成り立つ。', answer: 0, hint: '転置を2回やると？', explanation: '転置を2回行うと必ず元の行列に戻ります。$(A^T)^T = A$ は正しい。' },
          { type: 'mc', question: '対称行列の条件は？', options: ['$A^T = -A$', '$A^T = A$', '$A^2 = A$', '$A^T = A^{-1}$'], answer: 1, hint: '行と列を入れ替えても変わらない', explanation: '$A^T = A$ が対称行列の定義です。' }
        ]
      },
      { type: 'summary', points: ['行列は数を長方形に並べたもの。$a_{ij}$ は $i$ 行 $j$ 列の成分', '足し算は同じ位置の成分どうし。定数倍はすべての成分を倍にする', '転置 $A^T$：行と列を入れ替え。$(A^T)^T = A$', '単位行列 $E$：$AE = EA = A$（数の $1$ に対応する行列）'] }
    ]
  },

  // ===== Day 13: 行列の積 =====
  13: {
    day: 13,
    title: '行列の積',
    sections: [
      {
        type: 'lesson',
        title: '行列の掛け算 ─ なぜ複雑な定義？',
        content: `
<p>行列の掛け算は、足し算とは違って「同じ位置どうしを掛ける」ではありません。少し複雑ですが、これが「変換を合成する」という目的にぴったり合っているのです。</p>

<div class="note">
<p><strong>定義：</strong>$A$（$m$ 行 $n$ 列）と $B$（$n$ 行 $p$ 列）の積 $AB$ は $m$ 行 $p$ 列の行列で：</p>
$$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$$
<p>つまり「$A$ の $i$ 行目」と「$B$ の $j$ 列目」の内積が $(i,j)$ 成分になります。</p>
</div>

<p><strong>具体例で確かめよう：</strong></p>
$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$$
<p>左上 $(1,1)$ 成分：$1 \\times 5 + 2 \\times 7 = 5 + 14 = 19$</p>
<p>右上 $(1,2)$ 成分：$1 \\times 6 + 2 \\times 8 = 6 + 16 = 22$</p>
<p>左下 $(2,1)$ 成分：$3 \\times 5 + 4 \\times 7 = 15 + 28 = 43$</p>
<p>右下 $(2,2)$ 成分：$3 \\times 6 + 4 \\times 8 = 18 + 32 = 50$</p>
$$= \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$$

<p><strong>注意：</strong>$A$ の「列数」と $B$ の「行数」が一致しないと計算できません。$(m \\times \\underline{n}) \\times (\\underline{n} \\times p) = m \\times p$</p>
`
      },
      {
        type: 'lesson',
        title: '積の性質 ─ 掛ける順番が大事！',
        content: `
<div class="important">
<p><strong>【超重要】交換法則は成り立たない：$AB \\neq BA$</strong></p>
<p>数の掛け算は $2 \\times 3 = 3 \\times 2$ でしたが、行列は違います！</p>
<p>ゲームで「まず回転してから移動する」と「まず移動してから回転する」では結果が違います。この順序の違いが行列の掛け算では自然に表現されます。</p>
</div>

<p>一方、<strong>結合法則</strong>は成り立ちます：$(AB)C = A(BC)$<br>
なので3つ以上の行列を掛くとき、どこから計算しても結果は同じです。</p>

<p><strong>転置の性質：</strong>$(AB)^T = B^T A^T$（順序が逆になる！）</p>

<div class="note">
<p><strong>なぜゲームでは順序が重要？</strong><br>
3Dゲームのレンダリングでは「モデル変換 $M$」→「ビュー変換 $V$」→「射影変換 $P$」を合成して画面の座標を計算します。この行列を $PVM$ の順で掛けます（数学的な記法では先の変換が右側）。</p>
</div>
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
          { type: 'numeric', question: '$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$, $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$ のとき $(AB)_{11}$ は？', answer: 4, tolerance: 0, hint: '$A$ の1行目と $B$ の1列目の内積', explanation: '$(AB)_{11} = 1 \\cdot 2 + 2 \\cdot 1 = 2 + 2 = 4$' },
          { type: 'tf', question: '行列の積は交換法則が成り立つ。', answer: 1, hint: '数の掛け算と同じかな？', explanation: '行列の積は一般に $AB \\neq BA$ です。交換法則は成り立ちません！' },
          { type: 'mc', question: '$(AB)^T$ は？', options: ['$A^T B^T$', '$B^T A^T$', '$A^T + B^T$', '$(A+B)^T$'], answer: 1, hint: '転置すると順序が逆になる', explanation: '$(AB)^T = B^T A^T$。転置すると順序が逆になります。' }
        ]
      },
      { type: 'summary', points: ['行列の積：$(AB)_{ij}$ は $A$ の $i$ 行と $B$ の $j$ 列の内積', '次元適合：$A$ の列数 $=$ $B$ の行数でないと計算できない', '交換法則は不成立（$AB \\neq BA$）。変換の順序が重要！', '$(AB)^T = B^T A^T$（転置は順序が逆転）'] }
    ]
  },

  // ===== Day 14: 掃き出し法と連立方程式 =====
  14: {
    day: 14,
    title: '掃き出し法と連立方程式',
    sections: [
      {
        type: 'lesson',
        title: '連立方程式を行列で解く',
        content: `
<p>中学で習った連立方程式を思い出してください：</p>
$$\\begin{cases} 2x + y = 5 \\\\ x + 3y = 10 \\end{cases}$$

<p>これを行列で書くと $A\\mathbf{x} = \\mathbf{b}$ という形になります：</p>
$$\\underbrace{\\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}}_{A} \\underbrace{\\begin{pmatrix} x \\\\ y \\end{pmatrix}}_{\\mathbf{x}} = \\underbrace{\\begin{pmatrix} 5 \\\\ 10 \\end{pmatrix}}_{\\mathbf{b}}$$

<p>これを解くために、係数と右辺をひとまとめにした<strong>拡大行列</strong> $[A|\\mathbf{b}]$ を作ります：</p>
$$\\left(\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 1 & 3 & 10 \\end{array}\\right)$$

<div class="note">
<p><strong>行基本変形</strong>（行に対して行える3つの操作）：</p>
<ol>
  <li>2つの行を入れ替える</li>
  <li>ある行を 0 でない定数 $c$ 倍する</li>
  <li>ある行に別の行の定数倍を加える</li>
</ol>
<p>これらの操作は「連立方程式の解を変えない」操作です。中学でも加減法で同じことをしていましたね！</p>
</div>

<p>この操作を繰り返して行列を整理していく方法を<strong>掃き出し法</strong>（ガウスの消去法）といいます。</p>
`
      },
      {
        type: 'lesson',
        title: '掃き出し法の手順と解の分類',
        content: `
<p><strong>実際にやってみよう：</strong></p>
$$\\left(\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 1 & 3 & 10 \\end{array}\\right) \\xrightarrow{R_1 \\leftrightarrow R_2} \\left(\\begin{array}{cc|c} 1 & 3 & 10 \\\\ 2 & 1 & 5 \\end{array}\\right) \\xrightarrow{R_2 - 2R_1} \\left(\\begin{array}{cc|c} 1 & 3 & 10 \\\\ 0 & -5 & -15 \\end{array}\\right)$$

<p>$-5y = -15$ より $y = 3$、代入して $x = 10 - 3 \\times 3 = 1$。</p>

<div class="note">
<p><strong>解のパターンは3つ：</strong></p>
<ul>
  <li><strong>唯一の解（一意解）</strong>：方程式が1つの解をもつ。ピボット（先頭の0でない成分）が各列にある</li>
  <li><strong>無限に多くの解</strong>：自由に決められる変数（自由変数）がある。「$x$ を何でも決めると $y$ が決まる」という状況</li>
  <li><strong>解なし</strong>：矛盾する行（例：$0 = 5$ のような行）が現れる</li>
</ul>
</div>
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
          { type: 'mc', question: '行基本変形でないものは？', options: ['行の入れ替え', '行を $c$ 倍する', '列の入れ替え', '行に行の定数倍を加える'], answer: 2, hint: '行（横）に対する操作のみが行基本変形', explanation: '列操作は行基本変形ではありません。行（横の並び）だけを操作します。' },
          { type: 'numeric', question: '$\\begin{pmatrix}2 & 1 \\\\ 1 & 3\\end{pmatrix}\\begin{pmatrix}x \\\\ y\\end{pmatrix} = \\begin{pmatrix}5 \\\\ 10\\end{pmatrix}$ の $x$ の値は？', answer: 1, tolerance: 0, hint: '上の例で解いた連立方程式です', explanation: '$x=1, y=3$ が解です。$2(1)+3=5$, $1+3(3)=10$ で確認できます。' },
          { type: 'mc', question: '無限に多くの解が出るのは？', options: ['行列式 ≠ 0', 'ランク = 変数の数', 'ランク < 変数の数かつ矛盾なし', 'すべての成分が正'], answer: 2, hint: '自由変数が存在する状況', explanation: 'ランク（独立な方程式の数）が変数の数より少なく、矛盾がなければ自由変数が生まれ、解が無限にあります。' }
        ]
      },
      { type: 'summary', points: ['連立方程式 $A\\mathbf{x}=\\mathbf{b}$ を拡大行列 $[A|\\mathbf{b}]$ で表現', '3つの行基本変形（入れ替え・定数倍・加算）で中学の加減法を一般化', '解のパターン：唯一解・無限解・解なしの3つ', 'ランクが変数の数に等しければ唯一解'] }
    ]
  },

  // ===== Day 15: 行列式 =====
  15: {
    day: 15,
    title: '行列式',
    sections: [
      {
        type: 'lesson',
        title: '行列式 ─ 「面積・体積の拡大率」',
        content: `
<p>Day 10 で「平行四辺形の符号付き面積」を計算しましたね。その考えをより一般的にしたのが<strong>行列式</strong>（determinant）です。</p>

<div class="note">
<p><strong>直感的な意味：</strong><br>
行列 $A$ を使って空間を変換すると、面積（2D）や体積（3D）が何倍になるか ── それが行列式 $\\det(A)$（または $|A|$）の絶対値です。</p>
</div>

<p><strong>$2 \\times 2$ 行列の行列式：</strong></p>
$$\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix} = ad - bc$$

<p>「たすきがけ」と呼ばれる計算法です。具体例：</p>
$$\\det\\begin{pmatrix}3 & 1 \\\\ 2 & 4\\end{pmatrix} = 3 \\times 4 - 1 \\times 2 = 12 - 2 = 10$$

<p><strong>幾何学的意味：</strong>列ベクトル $\\begin{pmatrix}3\\\\2\\end{pmatrix}$ と $\\begin{pmatrix}1\\\\4\\end{pmatrix}$ が作る平行四辺形の<strong>符号付き面積</strong>が $10$ です。</p>

<div class="note">
<p><strong>符号の意味：</strong><br>
正（$+$）なら2つのベクトルが「左回り」の関係、負（$-$）なら「右回り」の関係です。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '行列式の重要な性質',
        content: `
<p><strong>行列式 $= 0$ の意味：</strong><br>
面積・体積が $0$ になる、つまり変換で空間が「つぶれる」ことを意味します。例えば2Dなら、2つの列ベクトルが同じ方向を向いていると面積 $0$ になります。</p>

<div class="important">
<p><strong>重要な公式：</strong></p>
<ul>
  <li>$\\det(AB) = \\det(A) \\cdot \\det(B)$（変換を合成すると面積変化率が掛け合わさる）</li>
  <li>$\\det(A^T) = \\det(A)$（転置しても値は変わらない）</li>
  <li>行を入れ替えると符号が反転する</li>
  <li>$\\det(A) = 0 \\Leftrightarrow$ 列が一次従属（空間がつぶれる）</li>
</ul>
</div>

<p><strong>$3 \\times 3$ 行列式（余因子展開）：</strong></p>
$$\\det\\begin{pmatrix}a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33}\\end{pmatrix} = a_{11}(a_{22}a_{33}-a_{23}a_{32}) - a_{12}(a_{21}a_{33}-a_{23}a_{31}) + a_{13}(a_{21}a_{32}-a_{22}a_{31})$$
<p>第1行で展開して、$2 \\times 2$ の行列式を3回計算します。</p>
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
          { type: 'numeric', question: '$\\det\\begin{pmatrix}3 & 1 \\\\ 2 & 4\\end{pmatrix}$ は？', answer: 10, tolerance: 0, hint: '$ad - bc$ のたすきがけ', explanation: '$3 \\times 4 - 1 \\times 2 = 12 - 2 = 10$' },
          { type: 'tf', question: '$\\det(AB) = \\det(A) + \\det(B)$', answer: 1, hint: '足し算じゃなくて？', explanation: '$\\det(AB) = \\det(A) \\cdot \\det(B)$（積）が正しい。足し算ではありません。' },
          { type: 'mc', question: '$\\det(A)=0$ の意味は？', options: ['$A$ は対角行列', '列が一次独立', '列が一次従属（空間がつぶれる）', '$A$ は対称行列'], answer: 2, hint: '面積・体積が 0 になるとき', explanation: '行列式が 0 は、変換で空間がつぶれることを意味します。列ベクトルが一次従属（同じ方向を向いている）です。' },
          { type: 'numeric', question: '$\\det\\begin{pmatrix}2 & 0 \\\\ 0 & 5\\end{pmatrix}$ は？', answer: 10, tolerance: 0, hint: '対角行列の行列式は対角成分の積', explanation: '対角行列（対角以外が $0$）の行列式は対角成分の積：$2 \\times 5 = 10$。' }
        ]
      },
      { type: 'summary', points: ['行列式 $\\det(A)$：行列が表す変換の面積・体積拡大率', '$2 \\times 2$：$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix} = ad - bc$（たすきがけ）', '$\\det(AB) = \\det(A)\\det(B)$（変換の合成 = 拡大率の積）', '$\\det(A)=0 \\Leftrightarrow$ 空間がつぶれる（列が一次従属）'] }
    ]
  },

  // ===== Day 16: 線形変換 =====
  16: {
    day: 16,
    title: '線形変換',
    sections: [
      {
        type: 'lesson',
        title: '行列 = 変換の設計図',
        content: `
<p>ゲームで3Dモデルを動かすとき、GPUは「このモデルの全頂点に行列を掛ける」という計算を秒間何百万回と行っています。行列はまさに「どう変換するか」の設計図です。</p>

<div class="note">
<p><strong>線形変換</strong>（linear transformation）とは、行列 $A$ を使って $\\mathbf{y} = A\\mathbf{x}$ と計算する変換です。</p>
<p>「線形」の意味：</p>
<ul>
  <li>足してから変換 ＝ 変換してから足す：$f(\\mathbf{x}+\\mathbf{y}) = f(\\mathbf{x})+f(\\mathbf{y})$</li>
  <li>定数倍してから変換 ＝ 変換してから定数倍：$f(c\\mathbf{x}) = cf(\\mathbf{x})$</li>
</ul>
<p>要するに「均一に・まっすぐに」変換する操作です。原点は常に原点に移ります。</p>
</div>

<p><strong>行列の各列は「基底ベクトルの行き先」を表す：</strong></p>
<p>例えば $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ なら：</p>
<ul>
  <li>$A\\begin{pmatrix}1\\\\0\\end{pmatrix} = \\begin{pmatrix}2\\\\0\\end{pmatrix}$（$x$ 方向に2倍）</li>
  <li>$A\\begin{pmatrix}0\\\\1\\end{pmatrix} = \\begin{pmatrix}0\\\\3\\end{pmatrix}$（$y$ 方向に3倍）</li>
</ul>
`
      },
      {
        type: 'lesson',
        title: 'ゲームで使う線形変換',
        content: `
<p>ゲームで使う変換を行列で表すとこうなります：</p>

<p><strong>回転</strong>（角度 $\\theta$ だけ反時計回り）：</p>
$$R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$$

<p><strong>拡大縮小</strong>（$x$ 方向に $s_x$ 倍、$y$ 方向に $s_y$ 倍）：</p>
$$S = \\begin{pmatrix}s_x & 0 \\\\ 0 & s_y\\end{pmatrix}$$

<p><strong>せん断</strong>（$x$ 方向にずらす。斜体文字を作るのに使う）：</p>
$$H = \\begin{pmatrix}1 & k \\\\ 0 & 1\\end{pmatrix}$$

<p><strong>射影</strong>（$x$ 軸への射影。影を作る）：</p>
$$P = \\begin{pmatrix}1 & 0 \\\\ 0 & 0\\end{pmatrix}$$

<div class="important">
<p><strong>行列式と変換の関係：</strong><br>
$|\\det(A)|$ が面積の拡大率です。回転なら $\\det = 1$（面積変わらず）。拡大縮小なら $\\det = s_x \\cdot s_y$（面積が $s_x s_y$ 倍）。射影なら $\\det = 0$（面積が $0$ に潰れる）。</p>
</div>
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
          { type: 'mc', question: '線形変換 $f$ の性質として正しいのは？', options: ['$f(\\mathbf{0})=\\mathbf{1}$', '$f(\\mathbf{x}+\\mathbf{y})=f(\\mathbf{x})f(\\mathbf{y})$', '$f(c\\mathbf{x})=cf(\\mathbf{x})$', '$f(\\mathbf{x})>\\mathbf{0}$'], answer: 2, hint: '定数倍を外に出せる', explanation: '斉次性 $f(c\\mathbf{x})=cf(\\mathbf{x})$ は線形変換の条件のひとつです。' },
          { type: 'tf', question: '2D回転行列の行列式は常に 1 である。', answer: 0, hint: '$\\cos^2\\theta + \\sin^2\\theta$ はいくつ？', explanation: '$\\det(R) = \\cos^2\\theta + \\sin^2\\theta = 1$。回転は面積を変えません。' },
          { type: 'mc', question: '行列 $A$ の第2列が表すものは？', options: ['$A$ の固有ベクトル', '基底ベクトル $\\mathbf{e}_2$ の変換後の位置', '逆行列の列', '行列式の値'], answer: 1, hint: '$A\\mathbf{e}_2$ を計算してみよう', explanation: '$A\\mathbf{e}_2 = A$ の第2列。行列の各列は「基底の行き先」です。' }
        ]
      },
      { type: 'summary', points: ['線形変換 $\\mathbf{y}=A\\mathbf{x}$：原点を保ち均一に変換する', '行列の各列は基底 $\\mathbf{e}_i$ の変換後の位置', '回転・拡大縮小・せん断・射影などを行列で表現', '$|\\det(A)|$ は面積拡大率（$0$ なら次元が潰れる）'] }
    ]
  },

  // ===== Day 17: 逆行列と正則行列 =====
  17: {
    day: 17,
    title: '逆行列と正則行列',
    sections: [
      {
        type: 'lesson',
        title: '変換を「元に戻す」逆行列',
        content: `
<p>数には「逆数」がありますね。$2 \\times \\frac{1}{2} = 1$。行列にも同じような「逆の行列」があります。</p>

<div class="note">
<p><strong>逆行列</strong>（inverse matrix）：行列 $A$ に対して $AA^{-1} = A^{-1}A = E$ を満たす行列 $A^{-1}$。</p>
<p>ゲームで言えば「キャラを右に45度回転した」なら、$A^{-1}$ は「左に45度回転する」操作です。変換を元に戻せます！</p>
</div>

<p><strong>$2 \\times 2$ の場合の公式：</strong></p>
$$A = \\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix} \\Rightarrow A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}$$

<p>$\\det(A) = ad - bc$ が分母に来ます。だから $\\det(A) = 0$ なら逆行列は存在しません（$0$ で割れない！）。</p>

<p><strong>具体例：</strong> $A = \\begin{pmatrix}2 & 1 \\\\ 1 & 1\\end{pmatrix}$ なら $\\det(A) = 2-1 = 1$ なので：</p>
$$A^{-1} = \\frac{1}{1}\\begin{pmatrix}1 & -1 \\\\ -1 & 2\\end{pmatrix} = \\begin{pmatrix}1 & -1 \\\\ -1 & 2\\end{pmatrix}$$

<p><strong>性質：</strong>$(AB)^{-1} = B^{-1}A^{-1}$（順序が逆転！）<br>
「右手袋を脱いでから、コートを脱ぐ」順で逆操作するのと同じです。</p>
`
      },
      {
        type: 'lesson',
        title: '正則行列の5つの同値条件',
        content: `
<p>逆行列が存在する行列を<strong>正則行列</strong>（invertible matrix）といいます。以下の5つの条件はすべて「同じこと」を表しています。</p>

<div class="important">
<p><strong>正方行列 $A$ について、以下の5条件はすべて同値（どれか1つが成り立てば全部成り立つ）：</strong></p>
<ol>
  <li>逆行列 $A^{-1}$ が存在する</li>
  <li>$A\\mathbf{x}=\\mathbf{0}$ の解は $\\mathbf{x}=\\mathbf{0}$ だけ（自明な解のみ）</li>
  <li>任意の $\\mathbf{b}$ に対して $A\\mathbf{x}=\\mathbf{b}$ はただ一つの解をもつ</li>
  <li>$A$ の列ベクトルが一次独立</li>
  <li>$\\det(A) \\neq 0$</li>
</ol>
</div>

<p>これらのうち一番計算しやすいのは「行列式 $\\neq 0$」の確認です。</p>

<p><strong>一般の場合の逆行列の求め方（ガウス・ジョルダン法）：</strong><br>
拡大行列 $[A|E]$ に行基本変形を行って $[E|A^{-1}]$ の形にする。</p>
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
          { type: 'numeric', question: '$A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ の逆行列 $A^{-1}$ の $(1,1)$ 成分は？', answer: 1, tolerance: 0, hint: '$\\det(A) = 2\\times1 - 1\\times1 = 1$ を使う', explanation: '$\\det = 1$ なので $A^{-1} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$。$(1,1)$ 成分は $1$。' },
          { type: 'mc', question: '$(AB)^{-1}$ は？', options: ['$A^{-1}B^{-1}$', '$B^{-1}A^{-1}$', '$A^{-1}+B^{-1}$', '$(A+B)^{-1}$'], answer: 1, hint: '逆の順序で逆の操作', explanation: '$(AB)^{-1} = B^{-1}A^{-1}$。洋服を脱ぐ順序と同じで、逆は順序が反転します。' },
          { type: 'tf', question: '$\\det(A)=0$ のとき逆行列は存在する。', answer: 1, hint: '公式の分母を見よう', explanation: '$\\det = 0$ は分母が $0$ になるので逆行列は存在しません。特異行列と呼びます。' },
          { type: 'mc', question: '正則行列の条件に含まれないものは？', options: ['逆行列が存在', '$A\\mathbf{x}=\\mathbf{0}$ は自明解のみ', '$A$ は対称行列', '列が一次独立'], answer: 2, hint: '対称性と正則性は別の話', explanation: '対称行列（$A^T=A$）であることは、正則性（逆行列の存在）とは別の性質です。' }
        ]
      },
      { type: 'summary', points: ['逆行列 $A^{-1}$：$AA^{-1} = E$。変換を「元に戻す」操作', '$2\\times2$：$A^{-1} = \\frac{1}{\\det(A)}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$', '$(AB)^{-1} = B^{-1}A^{-1}$（順序が逆転）', '正則行列の5同値：逆行列あり = 自明解のみ = 一意解 = 列独立 = $\\det \\neq 0$'] }
    ]
  },

  // ===== Day 18: 直交行列 =====
  18: {
    day: 18,
    title: '直交行列',
    sections: [
      {
        type: 'lesson',
        title: '直交行列 ─ 形を変えない変換',
        content: `
<p>3Dゲームで剣を振るとき、剣の長さは変わりません。これはキャラクターに「回転変換」が適用されているからです。回転は「長さを変えない」変換です。この性質を持つ行列を<strong>直交行列</strong>（orthogonal matrix）といいます。</p>

<div class="note">
<p><strong>定義：</strong>$R^T R = E$ を満たす行列が直交行列です。</p>
<p>これは「転置が逆行列になっている」ことを意味します：$R^{-1} = R^T$</p>
<p>逆行列を求めるのは大変な計算ですが、直交行列なら「転置するだけ」でOK！とても計算が楽です。</p>
</div>

<p><strong>直交行列の性質：</strong></p>
<ul>
  <li><strong>長さを保つ：</strong>$\\|R\\mathbf{x}\\| = \\|\\mathbf{x}\\|$（ベクトルの長さが変わらない）</li>
  <li><strong>内積を保つ：</strong>$(R\\mathbf{x}) \\cdot (R\\mathbf{y}) = \\mathbf{x} \\cdot \\mathbf{y}$（角度も変わらない）</li>
  <li><strong>行列式：</strong>$\\det(R) = \\pm 1$。$+1$ なら回転、$-1$ なら鏡映（裏返し）</li>
</ul>

<p>列ベクトルどうしがすべて「長さ $1$・互いに直交」という正規直交系をなしています。</p>
`
      },
      {
        type: 'lesson',
        title: '2D回転行列と複素数の行列表現',
        content: `
<p><strong>2D回転行列</strong>（角度 $\\theta$ だけ反時計回りに回転）：</p>
$$R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$$

<p>確認：$R^T R = \\begin{pmatrix}\\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta\\end{pmatrix}\\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix} = \\begin{pmatrix}1 & 0 \\\\ 0 & 1\\end{pmatrix} = E$ ✓</p>

<p>$\\det(R) = \\cos^2\\theta + \\sin^2\\theta = 1$ ✓（面積変化なし）</p>

<div class="note">
<p><strong>複素数との深い関係：</strong><br>
行列 $I = \\begin{pmatrix}0 & -1 \\\\ 1 & 0\\end{pmatrix}$ は $I^2 = -E$ を満たします（虚数単位 $i$ と同じ！）。</p>
<p>$\\cos\\theta \\cdot E + \\sin\\theta \\cdot I = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$</p>
<p>これは複素数 $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ の行列版です。2D回転 = 複素数の掛け算、という Day 4 の内容が行列でも表現できています。</p>
</div>

<p><strong>3次元の場合：</strong>回転の自由度は $n(n-1)/2 = 3(2)/2 = 3$（ピッチ・ヨー・ロール）。Unit 5 で詳しく扱います。</p>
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
          { type: 'mc', question: '直交行列 $R$ の定義は？', options: ['$R^T = R$', '$R^T R = E$', '$R^2 = E$', '$\\det(R) = 1$'], answer: 1, hint: '転置が逆行列になっている', explanation: '$R^T R = E$。転置と逆行列が一致するのが直交行列の定義です。' },
          { type: 'tf', question: '直交行列の行列式は必ず $+1$ である。', answer: 1, hint: '鏡映変換の行列式は？', explanation: '$\\det = +1$（回転）または $-1$（鏡映）。必ず $+1$ とは限りません。' },
          { type: 'mc', question: '3次元回転の自由度は？', options: ['1', '2', '3', '6'], answer: 2, hint: '$n(n-1)/2$（$n=3$ のとき）', explanation: '$3 \\times 2 / 2 = 3$。ピッチ・ヨー・ロールの3自由度です。' }
        ]
      },
      { type: 'summary', points: ['直交行列：$R^T R = E$（転置が逆行列）', '長さ・角度・面積を保存する（形を変えない変換）', '$\\det = +1$ は回転、$\\det = -1$ は鏡映', '2D回転行列は複素数 $e^{i\\theta}$ の行列表現'] }
    ]
  },

  // ===== Day 19: 基底変換と変換の合成 =====
  19: {
    day: 19,
    title: '基底変換と変換の合成',
    sections: [
      {
        type: 'lesson',
        title: '座標系を変える ─ 受動変換と能動変換',
        content: `
<p>地図を見るとき、「北を上」にする人もいれば「進行方向を上」にする人もいます。同じ場所でも、座標系が違えば数字が変わります。行列でもこれと同じことが起きます。</p>

<div class="note">
<p><strong>2種類の変換の見方：</strong></p>
<ul>
  <li><strong>能動変換</strong>（Active）：ベクトル自体を動かす。「キャラクターを右に動かす」</li>
  <li><strong>受動変換</strong>（Passive）：座標系（カメラ）を動かす。「カメラを左に動かす＝キャラが右に見える」</li>
</ul>
<p>ベクトルを右に動かすことと、座標系を左に動かすことは「同じ見た目の結果」になります。ゲームでは両方の考え方が使われます。</p>
</div>

<p><strong>基底変換行列 $P$：</strong><br>
古い基底で表したベクトル $\\mathbf{x}_B$ を、新しい基底での座標 $\\mathbf{x}_C$ に変換する行列。</p>
$$\\mathbf{x}_C = P^{-1}\\mathbf{x}_B$$
<p>$P$ の各列は「古い基底ベクトルを新しい基底で表したもの」です。</p>
`
      },
      {
        type: 'lesson',
        title: '相似変換と変換の合成',
        content: `
<p><strong>相似変換：</strong><br>
ある基底 $B$ での行列 $A_B$ を、別の基底 $C$ での行列に書き換えると：</p>
$$A_C = P^{-1} A_B P$$

<p>これを<strong>相似変換</strong>といいます。$A_B$ と $A_C$ は「同じ変換」を違う座標系で表したものです。</p>

<div class="note">
<p><strong>なぜ便利？</strong><br>
固有ベクトルを基底として選ぶと、$A_C$ が対角行列になります（固有方向に拡大するだけになる）。これが Unit 4 で学ぶ「対角化」です。複雑な行列を固有ベクトル基底で見ると、ただの「各方向への伸び縮み」になるんです。</p>
</div>

<p><strong>変換の合成：</strong><br>
「まず $f$ を適用してから $g$ を適用する」という合成変換 $g \\circ f$ の行列は $GF$（$f$ を先に適用するが、行列では右側に書く）。</p>

<div class="important">
<p><strong>ゲームでのMVP変換：</strong><br>
3Dレンダリングでは：<br>
「モデル空間 $\xrightarrow{M}$ ワールド空間 $\xrightarrow{V}$ カメラ空間 $\xrightarrow{P}$ クリップ空間」<br>
最終的な変換行列は $P \cdot V \cdot M$（先の変換が右側）。順序を間違えると画面がおかしくなります！</p>
</div>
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
          { type: 'mc', question: '基底 $B$ での行列 $A_B$ を基底 $C$ で表すと？', options: ['$PA_BP$', '$P^{-1}A_BP$', '$PA_BP^{-1}$', '$A_BP$'], answer: 1, hint: '相似変換の公式', explanation: '$A_C = P^{-1} A_B P$。これが相似変換の公式です。' },
          { type: 'mc', question: '能動変換と受動変換の違いは？', options: ['能動は行列を変える', '能動はベクトルを動かし、受動は座標系を動かす', '受動は行列の積が違う', '能動は行列式が $1$'], answer: 1, hint: '何が「動く」のか', explanation: '能動変換はベクトルそのものを動かし、受動変換は座標系（見る軸）を動かします。' },
          { type: 'tf', question: '$f$ → $g$ の順に適用するとき、合成変換の行列は $GF$ である。', answer: 0, hint: '先に適用する変換は行列の右側？左側？', explanation: '$g(f(\\mathbf{x})) = (GF)\\mathbf{x}$。$f$ が先なので行列では $GF$（$F$ が右側）。正しいです。' }
        ]
      },
      { type: 'summary', points: ['能動変換はベクトルを動かし、受動変換は座標系を動かす', '基底変換行列 $P$ で座標系を変換：$\\mathbf{x}_C = P^{-1}\\mathbf{x}_B$', '相似変換：$A_C = P^{-1}A_BP$（同じ変換を別の基底で表現）', 'MVP変換：$P\\cdot V\\cdot M$（先の変換が行列の右側）'] }
    ]
  }
};

export default days;
