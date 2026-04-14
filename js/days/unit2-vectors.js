// ===== Unit 2: ベクトル (Days 6-11) =====
// Based on SEGA「基礎線形代数講座」Lecture 3

const days = {
  // ===== Day 6: ベクトルの基本と演算 (SEGA 3-2) =====
  6: {
    day: 6,
    title: 'ベクトルの基本と演算',
    sections: [
      {
        type: 'lesson',
        title: 'ベクトルとは',
        content: `
          <p><strong>ベクトル</strong>とは、<strong>大きさ</strong>（magnitude）と<strong>方向</strong>（direction）を持つ量です。
          幾何学的には矢印として描かれ、始点を原点にとった場合、終点の座標で表現できます：</p>
          <div class="formula-block">
            $$\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix} \\quad \\text{（2次元）}, \\quad
            \\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix} \\quad \\text{（3次元）}, \\quad
            \\vec{a} = \\begin{pmatrix} a_1 \\\\ \\vdots \\\\ a_n \\end{pmatrix} \\quad \\text{（$n$ 次元）}$$
          </div>
          <p>各 $a_i$ をベクトルの<strong>成分</strong>（component）と呼びます。
          ベクトルは物理量（力、速度、加速度）やゲーム開発（位置、方向）など幅広い分野で使われます。</p>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトル空間の8公理',
        content: `
          <p>ベクトルの集合 $V$ が<strong>ベクトル空間</strong>（線形空間）であるためには、加法とスカラー倍について以下の<strong>8つの公理</strong>を満たす必要があります。</p>
          <p><strong>加法に関する公理</strong>（$\\vec{a}, \\vec{b}, \\vec{c} \\in V$）：</p>
          <ol>
            <li><strong>交換法則：</strong>$\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$</li>
            <li><strong>結合法則：</strong>$(\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})$</li>
            <li><strong>零ベクトルの存在：</strong>$\\vec{a} + \\vec{0} = \\vec{a}$ を満たす $\\vec{0}$ が存在</li>
            <li><strong>逆ベクトルの存在：</strong>$\\vec{a} + (-\\vec{a}) = \\vec{0}$ を満たす $-\\vec{a}$ が存在</li>
          </ol>
          <p><strong>スカラー倍に関する公理</strong>（$\\alpha, \\beta \\in \\mathbb{R}$）：</p>
          <ol start="5">
            <li><strong>スカラーの分配法則：</strong>$\\alpha(\\vec{a} + \\vec{b}) = \\alpha\\vec{a} + \\alpha\\vec{b}$</li>
            <li><strong>ベクトルの分配法則：</strong>$(\\alpha + \\beta)\\vec{a} = \\alpha\\vec{a} + \\beta\\vec{a}$</li>
            <li><strong>スカラー倍の結合法則：</strong>$(\\alpha\\beta)\\vec{a} = \\alpha(\\beta\\vec{a})$</li>
            <li><strong>単位スカラー：</strong>$1 \\cdot \\vec{a} = \\vec{a}$</li>
          </ol>
          <div class="note">
            <strong>なぜ公理が重要か：</strong>この8公理を満たす集合であれば、何でもベクトル空間として扱えます。
            数の組（$\\mathbb{R}^n$）だけでなく、多項式や関数の集合もベクトル空間になりえます（第9日で詳しく学びます）。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトルの加法・減法と平行四辺形の法則',
        content: `
          <p>ベクトルの<strong>加法</strong>は成分ごとに行います：</p>
          <div class="formula-block">
            $$\\vec{a} + \\vec{b} = \\begin{pmatrix} a_1 + b_1 \\\\ a_2 + b_2 \\\\ \\vdots \\\\ a_n + b_n \\end{pmatrix}$$
          </div>
          <p>幾何学的には<strong>平行四辺形の法則</strong>で理解できます：$\\vec{a}$ の先端から $\\vec{b}$ を描くと、
          原点からその先端までが $\\vec{a} + \\vec{b}$ になります。</p>
          <p><strong>減法</strong>も成分ごとに行います：</p>
          <div class="formula-block">
            $$\\vec{a} - \\vec{b} = \\begin{pmatrix} a_1 - b_1 \\\\ a_2 - b_2 \\\\ \\vdots \\\\ a_n - b_n \\end{pmatrix}$$
          </div>
          <p>$\\vec{a} - \\vec{b}$ は $\\vec{b}$ の先端から $\\vec{a}$ の先端へ向かうベクトルとして解釈できます。</p>
        `
      },
      {
        type: 'lesson',
        title: 'スカラー倍とその幾何学的意味',
        content: `
          <p>ベクトルに実数（スカラー）$k$ を掛けると、各成分が $k$ 倍されます：</p>
          <div class="formula-block">
            $$k\\vec{a} = \\begin{pmatrix} ka_1 \\\\ ka_2 \\\\ \\vdots \\\\ ka_n \\end{pmatrix}$$
          </div>
          <p><strong>幾何学的意味：</strong></p>
          <ul>
            <li>$k > 1$：同じ方向に<strong>伸長</strong>（stretching）</li>
            <li>$0 < k < 1$：同じ方向に<strong>縮小</strong></li>
            <li>$k = 0$：零ベクトル $\\vec{0}$ になる</li>
            <li>$k < 0$：<strong>逆方向</strong>に $|k|$ 倍（flipping + scaling）</li>
          </ul>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトルの大きさ（ノルム）と単位ベクトル',
        content: `
          <p>ベクトルの<strong>大きさ</strong>（長さ、ノルム）は次のように計算します：</p>
          <div class="formula-block">
            $$\\|\\vec{a}\\| = \\sqrt{a_1^2 + a_2^2 + \\cdots + a_n^2}$$
          </div>
          <p>大きさが1のベクトルを<strong>単位ベクトル</strong>と呼びます。任意の非零ベクトルを<strong>正規化</strong>（normalize）して単位ベクトルにできます：</p>
          <div class="formula-block">
            $$\\hat{a} = \\frac{\\vec{a}}{\\|\\vec{a}\\|}$$
          </div>
          <p><strong>標準基底ベクトル</strong>は各軸方向の単位ベクトルです：</p>
          <div class="formula-block">
            $$\\vec{e}_1 = \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}, \\quad
            \\vec{e}_2 = \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}, \\quad
            \\vec{e}_3 = \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$$
          </div>
          <p>任意の3次元ベクトルは標準基底の一次結合で書けます：$\\vec{a} = a_1\\vec{e}_1 + a_2\\vec{e}_2 + a_3\\vec{e}_3$</p>
          <div class="note">
            ゲーム開発では方向だけが必要な場面（法線ベクトルなど）で正規化が頻繁に使われます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'vector-components',
        instructions: 'ベクトルの先端をドラッグして、成分 (x, y) と大きさ ‖a‖ の関係を観察しましょう。スカラー倍で方向は保たれ、大きさだけ変わることを確認してください。',
        config: { width: 600, height: 400, scale: 70 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: 'ベクトル $\\vec{a} = (3, 4)$ の大きさ $\\|\\vec{a}\\|$ を求めよ',
            answer: 5,
            tolerance: 0.01,
            hint: '$\\|\\vec{a}\\| = \\sqrt{a_1^2 + a_2^2}$',
            explanation: '$\\|\\vec{a}\\| = \\sqrt{9 + 16} = \\sqrt{25} = 5$'
          },
          {
            type: 'mc',
            question: '$\\vec{a} = (2, -1)$、$\\vec{b} = (-1, 3)$ のとき、$\\vec{a} + \\vec{b}$ はどれか？',
            options: ['$(1, 2)$', '$(3, -4)$', '$(1, -2)$', '$(-3, 4)$'],
            answer: 0,
            explanation: '$\\vec{a} + \\vec{b} = (2+(-1),\\, -1+3) = (1, 2)$'
          },
          {
            type: 'mc',
            question: 'ベクトル空間の公理に含まれないのはどれか？',
            options: [
              '加法の交換法則',
              '零ベクトルの存在',
              '内積の定義',
              'スカラー倍の分配法則'
            ],
            answer: 2,
            explanation: '内積はベクトル空間の公理には含まれません。内積は追加の構造であり、これを持つ空間を「内積空間」と呼びます。'
          },
          {
            type: 'numeric',
            question: 'ベクトル $\\vec{v} = (1, 2, 2)$ の大きさ $\\|\\vec{v}\\|$ を求めよ',
            answer: 3,
            tolerance: 0.01,
            hint: '$\\|\\vec{v}\\| = \\sqrt{1^2 + 2^2 + 2^2}$',
            explanation: '$\\|\\vec{v}\\| = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'ベクトルは大きさと方向を持つ量で、成分 $(a_1, a_2, \\ldots, a_n)$ で表現する',
          'ベクトル空間は加法とスカラー倍に関する8公理を満たす集合',
          '加法は平行四辺形の法則、スカラー倍は伸縮・反転として幾何学的に理解できる',
          'ノルム：$\\|\\vec{a}\\| = \\sqrt{a_1^2 + a_2^2 + \\cdots}$、単位ベクトル：$\\hat{a} = \\vec{a}/\\|\\vec{a}\\|$',
          '標準基底 $\\vec{e}_1, \\vec{e}_2, \\vec{e}_3$ は各軸方向の単位ベクトル'
        ]
      }
    ]
  },

  // ===== Day 7: 内積 (SEGA 3-3) =====
  7: {
    day: 7,
    title: '内積',
    sections: [
      {
        type: 'lesson',
        title: '内積の成分定義',
        content: `
          <p><strong>内積</strong>（ドット積、dot product）は2つのベクトルからスカラー値を得る演算です。</p>
          <p><strong>成分による定義：</strong></p>
          <div class="formula-block">
            $$\\vec{a} \\cdot \\vec{b} = \\sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \\cdots + a_n b_n$$
          </div>
          <p>例えば2次元の場合：$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2$</p>
          <p>3次元の場合：$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$</p>
          <div class="note">
            内積は2つのベクトルを「食べて」スカラー（ただの数）を「出す」演算です。
            入力がベクトル2つ、出力がスカラー1つであることに注意してください。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '内積の代数的性質',
        content: `
          <p>内積は以下の重要な性質を持ちます：</p>
          <ol>
            <li><strong>対称性（交換法則）：</strong>$\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$</li>
            <li><strong>双線形性（bilinearity）：</strong>
              <ul>
                <li>$\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}$</li>
                <li>$(k\\vec{a}) \\cdot \\vec{b} = k(\\vec{a} \\cdot \\vec{b})$</li>
              </ul>
            </li>
            <li><strong>正定値性（positive definiteness）：</strong>
              <ul>
                <li>$\\vec{a} \\cdot \\vec{a} \\geq 0$（常に非負）</li>
                <li>$\\vec{a} \\cdot \\vec{a} = 0 \\iff \\vec{a} = \\vec{0}$</li>
              </ul>
            </li>
          </ol>
          <p>正定値性から $\\|\\vec{a}\\| = \\sqrt{\\vec{a} \\cdot \\vec{a}}$ とノルムを内積で定義できます。</p>
        `
      },
      {
        type: 'lesson',
        title: '幾何学的意味：角度と直交',
        content: `
          <p>内積には成分定義と同値な<strong>幾何学的定義</strong>があります：</p>
          <div class="formula-block">
            $$\\vec{a} \\cdot \\vec{b} = \\|\\vec{a}\\|\\,\\|\\vec{b}\\|\\cos\\theta$$
          </div>
          <p>ここで $\\theta$ は2つのベクトルのなす角（$0 \\leq \\theta \\leq \\pi$）です。</p>
          <p>この式から<strong>2ベクトルのなす角</strong>を求められます：</p>
          <div class="formula-block">
            $$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\|\\,\\|\\vec{b}\\|}$$
          </div>
          <p><strong>直交条件：</strong>$\\vec{a} \\cdot \\vec{b} = 0$ のとき、2つのベクトルは<strong>直交</strong>（orthogonal、垂直）です。</p>
          <p><strong>内積の符号の意味：</strong></p>
          <ul>
            <li>$\\vec{a} \\cdot \\vec{b} > 0$：なす角が鋭角（$0 < \\theta < \\pi/2$）</li>
            <li>$\\vec{a} \\cdot \\vec{b} = 0$：直交（$\\theta = \\pi/2$）</li>
            <li>$\\vec{a} \\cdot \\vec{b} < 0$：なす角が鈍角（$\\pi/2 < \\theta < \\pi$）</li>
          </ul>
        `
      },
      {
        type: 'lesson',
        title: '射影（プロジェクション）',
        content: `
          <p>$\\vec{a}$ の $\\vec{b}$ 方向への<strong>正射影</strong>（orthogonal projection）は：</p>
          <div class="formula-block">
            $$\\text{proj}_{\\vec{b}}\\,\\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{b}\\|^2}\\,\\vec{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{\\vec{b} \\cdot \\vec{b}}\\,\\vec{b}$$
          </div>
          <p>射影の長さ（スカラー射影）は：</p>
          <div class="formula-block">
            $$\\text{comp}_{\\vec{b}}\\,\\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{b}\\|} = \\|\\vec{a}\\|\\cos\\theta$$
          </div>
          <p>射影は最小二乗法、グラム・シュミットの直交化など、線形代数の多くの場面で登場する基本操作です。</p>
        `
      },
      {
        type: 'lesson',
        title: 'クロネッカーのデルタと正規直交基底',
        content: `
          <p><strong>クロネッカーのデルタ</strong> $\\delta_{ij}$ は次のように定義される記号です：</p>
          <div class="formula-block">
            $$\\delta_{ij} = \\begin{cases} 1 & (i = j) \\\\ 0 & (i \\neq j) \\end{cases}$$
          </div>
          <p>標準基底ベクトル $\\vec{e}_i$ 同士の内積は：</p>
          <div class="formula-block">
            $$\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$$
          </div>
          <p>つまり、同じ基底ベクトルの内積は $1$、異なる基底ベクトルの内積は $0$ です。</p>
          <p>この条件を満たす基底を<strong>正規直交基底</strong>（orthonormal basis）と呼びます。標準基底はその代表例です。</p>
          <div class="note">
            <strong>円・球面の方程式と内積：</strong>原点中心・半径 $r$ の球面上の点 $\\vec{x}$ は
            $\\vec{x} \\cdot \\vec{x} = r^2$ を満たします。
            中心が $\\vec{c}$ の場合は $(\\vec{x} - \\vec{c}) \\cdot (\\vec{x} - \\vec{c}) = r^2$ です。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'dot-product',
        instructions: 'ベクトル a, b をドラッグして、内積の値と射影の変化を観察しましょう。直交させると内積が0になります。',
        config: { width: 600, height: 400, scale: 70 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '$\\vec{a} = (2, 3)$、$\\vec{b} = (4, -1)$ の内積 $\\vec{a} \\cdot \\vec{b}$ を求めよ',
            answer: 5,
            tolerance: 0.01,
            hint: '$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2$',
            explanation: '$\\vec{a} \\cdot \\vec{b} = 2 \\times 4 + 3 \\times (-1) = 8 - 3 = 5$'
          },
          {
            type: 'tf',
            question: '$\\vec{a} = (1, 2)$ と $\\vec{b} = (2, -1)$ は直交している',
            answer: 0,
            explanation: '$\\vec{a} \\cdot \\vec{b} = 1 \\times 2 + 2 \\times (-1) = 2 - 2 = 0$ なので直交しています。'
          },
          {
            type: 'numeric',
            question: '$\\vec{a} = (3, 4)$ と $\\vec{b} = (1, 0)$ のなす角 $\\theta$（度数）を求めよ（小数1桁まで）',
            answer: 53.13,
            tolerance: 0.5,
            hint: '$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\|\\,\\|\\vec{b}\\|}$',
            explanation: '$\\cos\\theta = \\frac{3}{5 \\times 1} = 0.6 \\Rightarrow \\theta = \\arccos(0.6) \\approx 53.13°$'
          },
          {
            type: 'mc',
            question: 'クロネッカーのデルタ $\\delta_{ij}$ について、$\\delta_{23}$ の値は？',
            options: ['$0$', '$1$', '$2$', '$3$'],
            answer: 0,
            explanation: '$i \\neq j$（$2 \\neq 3$）なので $\\delta_{23} = 0$ です。$\\delta_{ij} = 1$ となるのは $i = j$ のときだけです。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '内積の成分定義：$\\vec{a} \\cdot \\vec{b} = \\sum a_i b_i$',
          '幾何学的定義：$\\vec{a} \\cdot \\vec{b} = \\|\\vec{a}\\|\\,\\|\\vec{b}\\|\\cos\\theta$',
          '代数的性質：対称性、双線形性、正定値性',
          '$\\vec{a} \\cdot \\vec{b} = 0 \\iff$ 直交。内積の符号でなす角が鋭角か鈍角かが分かる',
          '射影：$\\text{proj}_{\\vec{b}}\\,\\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{b}\\|^2}\\vec{b}$',
          'クロネッカーのデルタ：$\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$（正規直交基底の条件）'
        ]
      }
    ]
  },

  // ===== Day 8: 外積 (SEGA 3-5) =====
  8: {
    day: 8,
    title: '外積',
    sections: [
      {
        type: 'lesson',
        title: '外積の定義',
        content: `
          <p><strong>外積</strong>（クロス積、cross product）は3次元ベクトル同士の演算で、結果はベクトルになります。</p>
          <p>$\\vec{a} = (a_1, a_2, a_3)$、$\\vec{b} = (b_1, b_2, b_3)$ に対して：</p>
          <div class="formula-block">
            $$\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}$$
          </div>
          <p>これは形式的な行列式展開として覚えることもできます：</p>
          <div class="formula-block">
            $$\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\vec{e}_1 & \\vec{e}_2 & \\vec{e}_3 \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$
          </div>
          <p>第1行に標準基底ベクトルを置き、余因子展開すると成分公式が得られます。</p>
          <div class="important">
            外積は<strong>3次元でのみ</strong>定義される演算です。2次元や4次元以上では一般には定義されません
            （7次元の特殊な場合を除く）。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '外積の代数的性質',
        content: `
          <p>外積には以下の重要な性質があります：</p>
          <ol>
            <li><strong>反交換性（anticommutativity）：</strong>
              <div class="formula-block">$$\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})$$</div>
              内積と違い、順序を入れ替えると符号が反転します。
            </li>
            <li><strong>双線形性（bilinearity）：</strong>
              <ul>
                <li>$(\\vec{a} + \\vec{b}) \\times \\vec{c} = \\vec{a} \\times \\vec{c} + \\vec{b} \\times \\vec{c}$</li>
                <li>$(k\\vec{a}) \\times \\vec{b} = k(\\vec{a} \\times \\vec{b})$</li>
              </ul>
            </li>
            <li><strong>自己外積は零：</strong>
              <div class="formula-block">$$\\vec{a} \\times \\vec{a} = \\vec{0}$$</div>
              反交換性から直ちに導けます：$\\vec{a} \\times \\vec{a} = -(\\vec{a} \\times \\vec{a})$ より $2(\\vec{a} \\times \\vec{a}) = \\vec{0}$。
            </li>
          </ol>
          <div class="note">
            <strong>注意：</strong>外積は結合法則を満たしません。一般に $(\\vec{a} \\times \\vec{b}) \\times \\vec{c} \\neq \\vec{a} \\times (\\vec{b} \\times \\vec{c})$ です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '幾何学的意味と右手法則',
        content: `
          <p><strong>外積の大きさ：</strong></p>
          <div class="formula-block">
            $$\\|\\vec{a} \\times \\vec{b}\\| = \\|\\vec{a}\\|\\,\\|\\vec{b}\\|\\sin\\theta$$
          </div>
          <p>ここで $\\theta$ は $\\vec{a}$ と $\\vec{b}$ のなす角です。</p>
          <p><strong>方向：</strong>$\\vec{a} \\times \\vec{b}$ は $\\vec{a}$ と $\\vec{b}$ の<strong>両方に垂直</strong>な方向を向きます。
          向きは<strong>右手法則</strong>で決まります：右手の指を $\\vec{a}$ から $\\vec{b}$ へ回す方向に曲げると、親指が外積の向きを指します。</p>
          <p><strong>平行四辺形の面積：</strong></p>
          <div class="formula-block">
            $$\\text{面積} = \\|\\vec{a} \\times \\vec{b}\\| = \\|\\vec{a}\\|\\,\\|\\vec{b}\\|\\sin\\theta$$
          </div>
          <p>$\\vec{a}$ と $\\vec{b}$ が張る平行四辺形の面積に等しくなります。三角形の面積はその半分です。</p>
        `
      },
      {
        type: 'lesson',
        title: 'スカラー三重積とベクトル三重積',
        content: `
          <p><strong>スカラー三重積</strong>（scalar triple product）：</p>
          <div class="formula-block">
            $$\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$$
          </div>
          <p>これは $\\vec{a}, \\vec{b}, \\vec{c}$ が張る<strong>平行六面体の符号付き体積</strong>に等しくなります。</p>
          <p><strong>ベクトル三重積</strong>（BAC-CAB公式）：</p>
          <div class="formula-block">
            $$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = \\vec{b}(\\vec{a} \\cdot \\vec{c}) - \\vec{c}(\\vec{a} \\cdot \\vec{b})$$
          </div>
          <p>英語圏では "BAC minus CAB" と覚えます。この公式は物理学（角運動量など）で頻出します。</p>
          <p><strong>ビネ・コーシーの等式</strong>（Binet-Cauchy identity）：</p>
          <div class="formula-block">
            $$\\|\\vec{a} \\times \\vec{b}\\|^2 = \\|\\vec{a}\\|^2\\|\\vec{b}\\|^2 - (\\vec{a} \\cdot \\vec{b})^2$$
          </div>
          <p>これは $\\sin^2\\theta + \\cos^2\\theta = 1$ から導かれ、外積の大きさと内積の関係を示す重要な等式です。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'cross-product',
        instructions: 'ベクトル a, b をドラッグして、外積（赤い矢印）と平行四辺形の面積の変化を観察しましょう。平行にすると外積が零ベクトルになります。',
        config: { width: 600, height: 400, scale: 60 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$\\vec{a} = (1, 0, 0)$、$\\vec{b} = (0, 1, 0)$ のとき $\\vec{a} \\times \\vec{b}$ はどれか？',
            options: ['$(0, 0, 1)$', '$(0, 0, -1)$', '$(1, 1, 0)$', '$(0, 0, 0)$'],
            answer: 0,
            hint: '成分公式に代入するか、右手法則で考えましょう。',
            explanation: '$\\vec{a} \\times \\vec{b} = (0 \\cdot 0 - 0 \\cdot 1,\\, 0 \\cdot 0 - 1 \\cdot 0,\\, 1 \\cdot 1 - 0 \\cdot 0) = (0, 0, 1)$'
          },
          {
            type: 'numeric',
            question: '$\\vec{a} = (1, 2, 0)$、$\\vec{b} = (3, 0, 0)$ が張る平行四辺形の面積を求めよ',
            answer: 6,
            tolerance: 0.01,
            hint: '面積 $= \\|\\vec{a} \\times \\vec{b}\\|$ です。外積を計算してその大きさを求めましょう。',
            explanation: '$\\vec{a} \\times \\vec{b} = (0-0,\\, 0-0,\\, 0-6) = (0, 0, -6)$。面積 $= \\|(0,0,-6)\\| = 6$'
          },
          {
            type: 'mc',
            question: 'ベクトル三重積 $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ の展開式（BAC-CAB公式）はどれか？',
            options: [
              '$\\vec{b}(\\vec{a} \\cdot \\vec{c}) - \\vec{c}(\\vec{a} \\cdot \\vec{b})$',
              '$\\vec{a}(\\vec{b} \\cdot \\vec{c}) - \\vec{c}(\\vec{a} \\cdot \\vec{b})$',
              '$\\vec{b}(\\vec{a} \\cdot \\vec{c}) + \\vec{c}(\\vec{a} \\cdot \\vec{b})$',
              '$\\vec{a}(\\vec{b} \\cdot \\vec{c}) - \\vec{b}(\\vec{a} \\cdot \\vec{c})$'
            ],
            answer: 0,
            explanation: '$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = \\vec{b}(\\vec{a} \\cdot \\vec{c}) - \\vec{c}(\\vec{a} \\cdot \\vec{b})$（BAC - CAB）'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '外積は3次元のみ定義：$\\vec{a} \\times \\vec{b}$ は $\\vec{a}, \\vec{b}$ の両方に垂直なベクトル',
          '大きさ：$\\|\\vec{a} \\times \\vec{b}\\| = \\|\\vec{a}\\|\\,\\|\\vec{b}\\|\\sin\\theta$（平行四辺形の面積）',
          '反交換性：$\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})$、自己外積 $\\vec{a} \\times \\vec{a} = \\vec{0}$',
          'スカラー三重積 $\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})$ = 平行六面体の符号付き体積',
          'BAC-CAB公式：$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = \\vec{b}(\\vec{a} \\cdot \\vec{c}) - \\vec{c}(\\vec{a} \\cdot \\vec{b})$'
        ]
      }
    ]
  },

  // ===== Day 9: 一次独立・基底・次元 (SEGA 3-2, 3-4) =====
  9: {
    day: 9,
    title: '一次独立・基底・次元',
    sections: [
      {
        type: 'lesson',
        title: '一次結合',
        content: `
          <p>ベクトル $\\vec{v}_1, \\vec{v}_2, \\ldots, \\vec{v}_k$ の<strong>一次結合</strong>（線形結合、linear combination）とは：</p>
          <div class="formula-block">
            $$c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\cdots + c_k\\vec{v}_k \\quad (c_i \\in \\mathbb{R})$$
          </div>
          <p>の形で表されるベクトルのことです。係数 $c_1, c_2, \\ldots, c_k$ は任意の実数です。</p>
          <p>例えば、$\\vec{v}_1 = (1, 0)$、$\\vec{v}_2 = (0, 1)$ の一次結合は $c_1(1,0) + c_2(0,1) = (c_1, c_2)$ であり、
          $\\mathbb{R}^2$ の全てのベクトルを表現できます。</p>
        `
      },
      {
        type: 'lesson',
        title: '一次独立と一次従属',
        content: `
          <p>ベクトルの組 $\\{\\vec{v}_1, \\ldots, \\vec{v}_k\\}$ が<strong>一次独立</strong>（linearly independent）であるとは：</p>
          <div class="formula-block">
            $$c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\cdots + c_k\\vec{v}_k = \\vec{0} \\quad \\Rightarrow \\quad c_1 = c_2 = \\cdots = c_k = 0$$
          </div>
          <p>すなわち、零ベクトルを作れるのは<strong>全ての係数が $0$ のときだけ</strong>（自明な解のみ）ということです。</p>
          <p>一次独立でないとき、<strong>一次従属</strong>（linearly dependent）と呼びます。このとき、少なくとも1つのベクトルが他のベクトルの一次結合で表せます。</p>
          <p><strong>幾何学的意味：</strong></p>
          <ul>
            <li><strong>2次元</strong>で2本のベクトルが一次従属 $\\iff$ <strong>平行</strong>（同一直線上）</li>
            <li><strong>3次元</strong>で3本のベクトルが一次従属 $\\iff$ <strong>同一平面上</strong>（coplanar）</li>
          </ul>
          <div class="note">
            一次独立は「情報の冗長性がない」ことを意味します。一次従属なベクトルは、他のベクトルから復元できるので「余分」です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '張る空間（スパン）と基底',
        content: `
          <p>ベクトルの組 $\\{\\vec{v}_1, \\ldots, \\vec{v}_k\\}$ の全ての一次結合の集合を<strong>張る空間（スパン）</strong>と呼びます：</p>
          <div class="formula-block">
            $$\\text{span}(\\vec{v}_1, \\ldots, \\vec{v}_k) = \\{c_1\\vec{v}_1 + \\cdots + c_k\\vec{v}_k \\mid c_i \\in \\mathbb{R}\\}$$
          </div>
          <p>ベクトル空間 $V$ の<strong>基底</strong>（basis）とは、次の2条件を同時に満たすベクトルの組です：</p>
          <ol>
            <li>$V$ の任意のベクトルがその一次結合で表せる（$V$ を<strong>張る</strong>・<strong>生成する</strong>）</li>
            <li>一次独立である（冗長なベクトルがない）</li>
          </ol>
          <p>つまり基底とは、空間を張る<strong>最小限の</strong>ベクトルの組です。</p>
        `
      },
      {
        type: 'lesson',
        title: '次元と標準基底',
        content: `
          <p>基底のベクトルの本数を<strong>次元</strong>（dimension）と呼びます。$\\mathbb{R}^n$ の次元は $n$ です。</p>
          <p><strong>重要な定理：</strong>同じベクトル空間の任意の基底は、必ず同じ本数のベクトルを持ちます。
          したがって次元は基底の選び方によらず一意に定まります。</p>
          <p><strong>標準基底：</strong>$\\mathbb{R}^n$ で最も馴染み深い基底です：</p>
          <div class="formula-block">
            $$\\vec{e}_1 = \\begin{pmatrix}1\\\\0\\\\\\vdots\\\\0\\end{pmatrix}, \\quad
            \\vec{e}_2 = \\begin{pmatrix}0\\\\1\\\\\\vdots\\\\0\\end{pmatrix}, \\quad \\ldots, \\quad
            \\vec{e}_n = \\begin{pmatrix}0\\\\0\\\\\\vdots\\\\1\\end{pmatrix}$$
          </div>
          <p>しかし基底は標準基底だけではありません。例えば $\\{(1, 1), (1, -1)\\}$ も $\\mathbb{R}^2$ の基底です（一次独立かつ $\\mathbb{R}^2$ を張るため）。</p>
          <p>基底が変わると同じベクトルでも<strong>座標が変わります</strong>。これが<strong>基底変換</strong>の考え方です。</p>
        `
      },
      {
        type: 'lesson',
        title: '抽象的なベクトル空間',
        content: `
          <p>ベクトル空間は $\\mathbb{R}^n$（数の組）だけではありません。8公理を満たす集合は全てベクトル空間です：</p>
          <ul>
            <li><strong>$\\mathbb{R}^n$：</strong>$n$ 個の実数の組の空間（最も基本的）</li>
            <li><strong>多項式空間 $P_n$：</strong>次数 $n$ 以下の多項式の全体。基底は $\\{1, x, x^2, \\ldots, x^n\\}$ で次元は $n+1$</li>
            <li><strong>関数空間：</strong>連続関数の全体など。加法とスカラー倍が自然に定義できる</li>
            <li><strong>行列空間 $M_{m \\times n}$：</strong>$m \\times n$ 行列の全体。次元は $mn$</li>
          </ul>
          <div class="important">
            <strong>線形代数の力：</strong>ベクトル空間の公理さえ満たせば、$\\mathbb{R}^n$ で成り立つ理論（基底、次元、一次独立性など）が
            そのまま適用できます。これが線形代数の汎用性・抽象性の源です。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'basis-grid',
        instructions: '基底ベクトル e₁, e₂ をドラッグして、グリッド（座標系）がどう変形するか観察しましょう。2つのベクトルが平行になると基底として機能しなくなります。',
        config: { width: 600, height: 400, scale: 50 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$\\vec{a} = (1, 2)$、$\\vec{b} = (2, 4)$ は一次独立か従属か？',
            options: ['一次独立', '一次従属', '判定不能', '直交'],
            answer: 1,
            explanation: '$\\vec{b} = 2\\vec{a}$ なので一次従属です。幾何学的には2つのベクトルが平行です。'
          },
          {
            type: 'mc',
            question: '基底の条件として正しいのはどれか？',
            options: [
              '一次独立かつ空間を生成する',
              '一次独立であればよい',
              '空間を生成すればよい',
              '直交していなければならない'
            ],
            answer: 0,
            explanation: '基底は「一次独立」かつ「空間を生成（張る）」の両方が必要です。直交は必須ではありません。'
          },
          {
            type: 'numeric',
            question: '次数2以下の多項式全体 $P_2 = \\{a + bx + cx^2\\}$ の次元はいくつか？',
            answer: 3,
            tolerance: 0,
            hint: '基底 $\\{1, x, x^2\\}$ のベクトルの本数を考えましょう。',
            explanation: '基底 $\\{1, x, x^2\\}$ は3本の一次独立なベクトルからなるので、$P_2$ の次元は3です。'
          },
          {
            type: 'tf',
            question: '$\\{(1, 1), (2, 2)\\}$ は $\\mathbb{R}^2$ の基底である',
            answer: 1,
            explanation: '$(2, 2) = 2(1, 1)$ で一次従属なので基底ではありません。$\\mathbb{R}^2$ の基底は一次独立な2本のベクトルからなる必要があります。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '一次結合：$c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\cdots$ の形の表現',
          '一次独立：零ベクトルを作れるのは全係数が $0$ のときだけ',
          '一次従属：あるベクトルが他の一次結合で表せる（冗長）',
          'スパン：ベクトルの全一次結合の集合',
          '基底 = 一次独立 + 空間を張る（最小限の生成系）',
          '次元 = 基底のベクトルの本数（基底の選び方によらず一意）',
          '$\\mathbb{R}^n$ 以外にも多項式・関数・行列の空間など、様々なベクトル空間がある'
        ]
      }
    ]
  },

  // ===== Day 10: n次元体積と行列式への橋渡し (SEGA 3-6) =====
  10: {
    day: 10,
    title: 'n次元体積と行列式への橋渡し',
    sections: [
      {
        type: 'lesson',
        title: '動機：面積と体積の一般化',
        content: `
          <p>第8日で学んだ外積により、2つの3次元ベクトルが張る<strong>平行四辺形の面積</strong>、
          3つの3次元ベクトルが張る<strong>平行六面体の体積</strong>が計算できました。</p>
          <p>では、$n$ 本の $n$ 次元ベクトル $\\vec{a}_1, \\vec{a}_2, \\ldots, \\vec{a}_n$ が張る
          「$n$ 次元平行体」の<strong>体積</strong>はどう計算すればよいでしょうか？</p>
          <p>ここでは、体積関数 $V(\\vec{a}_1, \\ldots, \\vec{a}_n)$ が満たすべき自然な性質から出発し、
          その関数が<strong>一意に決まる</strong>ことを見ていきます。この関数こそが、後に学ぶ<strong>行列式</strong>（determinant）そのものです。</p>
        `
      },
      {
        type: 'lesson',
        title: '体積関数の3つの性質',
        content: `
          <p>$n$ 次元の「体積」を測る関数 $V(\\vec{a}_1, \\ldots, \\vec{a}_n)$ に求められる自然な性質は次の3つです：</p>
          <p><strong>性質1：多重線形性（multilinearity）</strong></p>
          <p>各引数について線形であること。すなわち他の引数を固定したとき：</p>
          <div class="formula-block">
            $$V(\\ldots, \\vec{a}_i + \\vec{a}_i', \\ldots) = V(\\ldots, \\vec{a}_i, \\ldots) + V(\\ldots, \\vec{a}_i', \\ldots)$$
            $$V(\\ldots, k\\vec{a}_i, \\ldots) = k \\cdot V(\\ldots, \\vec{a}_i, \\ldots)$$
          </div>
          <p>直感的には「1辺を $k$ 倍にすると体積も $k$ 倍になる」ということです。</p>

          <p><strong>性質2：交代性（alternating property）</strong></p>
          <p>2つの引数を入れ替えると符号が反転します：</p>
          <div class="formula-block">
            $$V(\\ldots, \\vec{a}_i, \\ldots, \\vec{a}_j, \\ldots) = -V(\\ldots, \\vec{a}_j, \\ldots, \\vec{a}_i, \\ldots)$$
          </div>
          <p>この性質から、2つの引数が等しければ $V = 0$ となります
          （$V(\\ldots, \\vec{a}, \\ldots, \\vec{a}, \\ldots) = -V(\\ldots, \\vec{a}, \\ldots, \\vec{a}, \\ldots)$ より）。</p>

          <p><strong>性質3：正規化条件</strong></p>
          <p>標準基底ベクトルを並べたときの体積は $1$ です：</p>
          <div class="formula-block">
            $$V(\\vec{e}_1, \\vec{e}_2, \\ldots, \\vec{e}_n) = 1$$
          </div>
          <p>直感的には「辺の長さ全て1、全て直角の $n$ 次元立方体の体積は $1$」ということです。</p>
        `
      },
      {
        type: 'lesson',
        title: '2次元と3次元の具体例',
        content: `
          <p><strong>2次元の場合：</strong>$\\vec{a} = (a_1, a_2)$、$\\vec{b} = (b_1, b_2)$ に対して</p>
          <div class="formula-block">
            $$V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1$$
          </div>
          <p>これは $\\vec{a}$ と $\\vec{b}$ が張る平行四辺形の<strong>符号付き面積</strong>です。
          反時計回りが正、時計回りが負になります。</p>

          <p><strong>3次元の場合：</strong>$\\vec{a}, \\vec{b}, \\vec{c}$ に対して</p>
          <div class="formula-block">
            $$V(\\vec{a}, \\vec{b}, \\vec{c}) = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})$$
          </div>
          <p>これは第8日で学んだスカラー三重積であり、平行六面体の<strong>符号付き体積</strong>です。</p>

          <div class="note">
            これらの公式が3つの性質（多重線形性・交代性・正規化）を全て満たすことを確認してみましょう。
            例えば2次元の場合、$V(\\vec{e}_1, \\vec{e}_2) = 1 \\cdot 1 - 0 \\cdot 0 = 1$（正規化条件OK）、
            $V(\\vec{a}, \\vec{b}) = -V(\\vec{b}, \\vec{a})$（交代性OK）など。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '核心的定理：体積関数の一意性と行列式',
        content: `
          <p>驚くべきことに、3つの性質を同時に満たす関数は<strong>ただ一つ</strong>しか存在しません：</p>
          <div class="important">
            <strong>定理：</strong>多重線形性、交代性、正規化条件 $V(\\vec{e}_1, \\ldots, \\vec{e}_n) = 1$ を全て満たす
            関数 $V: (\\mathbb{R}^n)^n \\to \\mathbb{R}$ は一意に定まる。
            この関数を<strong>行列式</strong>（determinant）と呼び、$\\vec{a}_1, \\ldots, \\vec{a}_n$ を列ベクトルとする
            行列 $A$ に対して $\\det(A)$ と書く。
          </div>
          <p><strong>$V = 0$ と一次従属の関係：</strong></p>
          <div class="formula-block">
            $$V(\\vec{a}_1, \\ldots, \\vec{a}_n) = 0 \\quad \\iff \\quad \\vec{a}_1, \\ldots, \\vec{a}_n \\text{ は一次従属}$$
          </div>
          <p>体積が $0$ であることと、ベクトルが一次従属（潰れている）ことは同値です。</p>
          <ul>
            <li>2次元：$a_1 b_2 - a_2 b_1 = 0 \\iff \\vec{a}, \\vec{b}$ が平行</li>
            <li>3次元：スカラー三重積 $= 0 \\iff \\vec{a}, \\vec{b}, \\vec{c}$ が同一平面上</li>
          </ul>
          <div class="note">
            <strong>次のUnit（行列）への橋渡し：</strong>$n$ 本のベクトルを列として並べた行列 $A = (\\vec{a}_1 \\mid \\vec{a}_2 \\mid \\cdots \\mid \\vec{a}_n)$ を作ると、
            体積関数 $V(\\vec{a}_1, \\ldots, \\vec{a}_n)$ はその行列式 $\\det(A)$ に他なりません。
            行列式については行列のUnitで体系的に学びます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'determinant-area',
        instructions: '2つのベクトルをドラッグして、平行四辺形の符号付き面積（= 2次元の行列式）の変化を観察しましょう。面積が0になるのはベクトルが平行のときです。',
        config: { width: 600, height: 400, scale: 60 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '$\\vec{a} = (3, 1)$、$\\vec{b} = (1, 2)$ が張る平行四辺形の符号付き面積 $V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1$ を求めよ',
            answer: 5,
            tolerance: 0.01,
            hint: '$V = a_1 b_2 - a_2 b_1$ に成分を代入しましょう。',
            explanation: '$V = 3 \\times 2 - 1 \\times 1 = 6 - 1 = 5$'
          },
          {
            type: 'mc',
            question: '体積関数 $V$ の3つの性質に含まれないのはどれか？',
            options: [
              '多重線形性',
              '交代性',
              '対称性',
              '正規化条件 $V(\\vec{e}_1, \\ldots, \\vec{e}_n) = 1$'
            ],
            answer: 2,
            explanation: '体積関数は対称性ではなく「交代性」を持ちます。引数を入れ替えると符号が反転し、これは対称性の逆です。'
          },
          {
            type: 'tf',
            question: '$V(\\vec{a}_1, \\ldots, \\vec{a}_n) = 0$ ならば $\\vec{a}_1, \\ldots, \\vec{a}_n$ は一次従属である',
            answer: 0,
            explanation: '正しいです。体積が $0$ ということは、ベクトルが「潰れて」次元が下がっていることを意味し、一次従属と同値です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '$n$ 次元の体積関数は3つの性質で特徴づけられる：多重線形性、交代性、正規化',
          '2次元体積：$V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1$（符号付き面積）',
          '3次元体積：$V(\\vec{a}, \\vec{b}, \\vec{c}) = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})$（スカラー三重積）',
          '3つの性質を満たす関数は一意に定まり、これが行列式（determinant）である',
          '$V = 0 \\iff$ ベクトルが一次従属（体積が潰れる）',
          'この体積関数を行列の言葉で書いたものが $\\det(A)$（行列のUnitで詳しく学ぶ）'
        ]
      }
    ]
  },

  // ===== Day 11: 部分空間 (SEGA 3-2 supplement) =====
  11: {
    day: 11,
    title: '部分空間',
    sections: [
      {
        type: 'lesson',
        title: '部分空間の定義',
        content: `
          <p>ベクトル空間 $V$ の部分集合 $W$ が<strong>部分空間</strong>（subspace）であるとは、$W$ 自身がベクトル空間の公理を満たすことです。</p>
          <p>実用上は、以下の<strong>3条件</strong>をチェックすれば十分です：</p>
          <ol>
            <li><strong>零ベクトルを含む：</strong>$\\vec{0} \\in W$</li>
            <li><strong>加法に閉じている：</strong>$\\vec{u}, \\vec{v} \\in W \\Rightarrow \\vec{u} + \\vec{v} \\in W$</li>
            <li><strong>スカラー倍に閉じている：</strong>$\\vec{v} \\in W,\\, c \\in \\mathbb{R} \\Rightarrow c\\vec{v} \\in W$</li>
          </ol>
          <p>条件2と3をまとめて「<strong>線形演算に閉じている</strong>」とも言います。</p>
          <div class="note">
            条件2と3から条件1が導けることもあります（$W$ が空でなければ、$\\vec{v} \\in W$ に対して $0 \\cdot \\vec{v} = \\vec{0} \\in W$）。
            ただし $W = \\emptyset$ を排除するために条件1を明示するのが安全です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '部分空間の例と非例',
        content: `
          <p><strong>$\\mathbb{R}^2$ の部分空間の例：</strong></p>
          <ul>
            <li>$\\{\\vec{0}\\}$（零ベクトルのみの空間）— 次元 $0$</li>
            <li>原点を通る直線（例：$y = 2x$ 上の全ての点）— 次元 $1$</li>
            <li>$\\mathbb{R}^2$ 全体 — 次元 $2$</li>
          </ul>
          <p>実は $\\mathbb{R}^2$ の部分空間はこの<strong>3種類しかありません</strong>。</p>

          <p><strong>$\\mathbb{R}^3$ の部分空間の例：</strong></p>
          <ul>
            <li>$\\{\\vec{0}\\}$ — 次元 $0$</li>
            <li>原点を通る直線 — 次元 $1$</li>
            <li>原点を通る平面 — 次元 $2$</li>
            <li>$\\mathbb{R}^3$ 全体 — 次元 $3$</li>
          </ul>

          <p><strong>部分空間でない例（非例）：</strong></p>
          <ul>
            <li>原点を通<strong>らない</strong>直線 $y = 2x + 1$（$\\vec{0}$ を含まない）</li>
            <li>第一象限 $\\{(x, y) \\mid x \\geq 0,\\, y \\geq 0\\}$（スカラー倍 $(-1) \\cdot \\vec{v}$ に閉じない）</li>
            <li>単位円上 $\\{(x, y) \\mid x^2 + y^2 = 1\\}$（加法に閉じない）</li>
          </ul>
          <div class="important">
            <strong>重要：</strong>部分空間は必ず原点を含みます。原点を通らない直線や平面は部分空間になりえません。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'スパンと部分空間の関係',
        content: `
          <p>第9日で学んだ<strong>スパン</strong>（張る空間）は、常に部分空間になります：</p>
          <div class="formula-block">
            $$W = \\text{span}(\\vec{v}_1, \\ldots, \\vec{v}_k) = \\{c_1\\vec{v}_1 + \\cdots + c_k\\vec{v}_k \\mid c_i \\in \\mathbb{R}\\}$$
          </div>
          <p>なぜなら：</p>
          <ul>
            <li>全ての $c_i = 0$ とすれば $\\vec{0} \\in W$</li>
            <li>2つの一次結合を足しても一次結合（加法に閉じる）</li>
            <li>一次結合をスカラー倍しても一次結合（スカラー倍に閉じる）</li>
          </ul>
          <p>逆に、任意の部分空間はいくつかのベクトルのスパンとして表せます。
          スパンは、与えられたベクトルを含む<strong>最小の部分空間</strong>です。</p>
        `
      },
      {
        type: 'lesson',
        title: '列空間と零空間のプレビュー',
        content: `
          <p>行列のUnitに向けて、2つの重要な部分空間を予告しておきます：</p>
          <p><strong>列空間（column space）：</strong>行列 $A$ の列ベクトルのスパン</p>
          <div class="formula-block">
            $$\\text{Col}(A) = \\text{span}(\\vec{a}_1, \\vec{a}_2, \\ldots, \\vec{a}_n)$$
          </div>
          <p>ここで $\\vec{a}_i$ は $A$ の第 $i$ 列ベクトルです。列空間は「$A\\vec{x}$ で到達できる全てのベクトル」の集合です。</p>

          <p><strong>零空間（null space、カーネル）：</strong>$A\\vec{x} = \\vec{0}$ を満たす全ての $\\vec{x}$ の集合</p>
          <div class="formula-block">
            $$\\text{Null}(A) = \\{\\vec{x} \\in \\mathbb{R}^n \\mid A\\vec{x} = \\vec{0}\\}$$
          </div>
          <p>零空間は「行列 $A$ で潰されてしまうベクトル」の集合です。</p>
          <div class="note">
            列空間と零空間はどちらも部分空間であり、その次元の間には<strong>次元定理</strong>（rank-nullity theorem）
            という美しい関係があります。これは行列のUnitで詳しく学びます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'subspace',
        instructions: 'スライダーを動かして、原点を通る直線（部分空間）と通らない直線（部分空間ではない）を比較しましょう。部分空間は必ず原点を含むことを確認してください。',
        config: { width: 600, height: 400, scale: 60 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '以下のうち $\\mathbb{R}^2$ の部分空間はどれか？',
            options: [
              '原点を通る直線 $y = 2x$',
              '直線 $y = 2x + 1$',
              '第一象限 $\\{(x,y) \\mid x > 0,\\, y > 0\\}$',
              '単位円 $\\{(x,y) \\mid x^2+y^2 = 1\\}$'
            ],
            answer: 0,
            explanation: '原点を通る直線のみが部分空間です。$y=2x+1$ は原点を含まず、第一象限は負のスカラー倍に閉じず、単位円は加法に閉じません。'
          },
          {
            type: 'tf',
            question: '部分空間には必ず零ベクトルが含まれる',
            answer: 0,
            explanation: '正しいです。部分空間の定義の条件1が「零ベクトルを含む」です。原点を含まない集合は部分空間になりえません。'
          },
          {
            type: 'mc',
            question: '$\\text{span}((1, 2))$ はどのような集合か？',
            options: [
              '原点を通り方向 $(1,2)$ の直線',
              '$(1, 2)$ という1点のみ',
              '$\\mathbb{R}^2$ 全体',
              '原点のみ'
            ],
            answer: 0,
            explanation: '$\\{c(1,2) \\mid c \\in \\mathbb{R}\\}$ は原点を通り $(1,2)$ 方向の直線全体です。これは1次元の部分空間です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '部分空間 = 零ベクトルを含み、加法とスカラー倍に閉じた部分集合',
          '原点を通らない集合は部分空間になれない',
          '$\\mathbb{R}^2$ の部分空間は $\\{\\vec{0}\\}$、原点を通る直線、$\\mathbb{R}^2$ 全体の3種類のみ',
          'スパン（張る空間）は必ず部分空間になる（逆に、部分空間はスパンとして表せる）',
          '列空間：行列の列ベクトルのスパン。零空間：$A\\vec{x} = \\vec{0}$ の解の集合（行列のUnitで詳しく学ぶ）'
        ]
      }
    ]
  }
};

export { days };
export default days;
