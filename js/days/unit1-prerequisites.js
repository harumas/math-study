// ===== Unit 1: 導入と初等関数 (Days 1-5) =====
// Based on SEGA「基礎線形代数講座」Lectures 1-2, 5-7, 6-8

const days = {

  // ===== Day 1: 数の拡張 (SEGA Lecture 1-2) =====
  1: {
    day: 1,
    title: '数の拡張',
    sections: [
      {
        type: 'lesson',
        title: '数の体系を広げる動機',
        content: `
          <p>数学の歴史は<strong>数の拡張</strong>の歴史でもあります。新しい演算を「閉じた」ものにするために、より広い数の体系が必要になりました。</p>
          <p>線形代数では実数 $\\mathbb{R}$ や複素数 $\\mathbb{C}$ の上でベクトルや行列を扱います。まずその土台となる数の体系を俯瞰しましょう。</p>
          <div class="note">
            <strong>「閉じている」とは：</strong>ある集合の中で演算を行った結果が、常にその集合の中に収まることです。
            例えば自然数は加法で閉じていますが、減法では閉じていません（$3 - 5$ は自然数にならない）。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '自然数から複素数へ：拡張の道のり',
        content: `
          <p>数の拡張は以下のように進みます。各段階で「閉じていない演算」を閉じるために新しい数が導入されます：</p>
          <table style="width:100%; border-collapse:collapse; margin:12px 0;">
            <tr style="border-bottom:2px solid var(--border)">
              <th style="padding:8px; text-align:left">数の体系</th>
              <th style="padding:8px; text-align:left">記号</th>
              <th style="padding:8px; text-align:left">閉じるようになる演算</th>
              <th style="padding:8px; text-align:left">例</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">自然数</td><td>$\\mathbb{N}$</td><td>加法・乗法</td><td>$1, 2, 3, \\ldots$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">整数</td><td>$\\mathbb{Z}$</td><td><strong>減法</strong></td><td>$\\ldots, -2, -1, 0, 1, 2, \\ldots$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">有理数</td><td>$\\mathbb{Q}$</td><td><strong>除法</strong>（$\\neq 0$）</td><td>$1/2,\\; -3/7,\\; 0.\\overline{3}$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">実数</td><td>$\\mathbb{R}$</td><td><strong>極限</strong>（連続性）</td><td>$\\sqrt{2},\\; \\pi,\\; e$</td>
            </tr>
            <tr>
              <td style="padding:8px">複素数</td><td>$\\mathbb{C}$</td><td><strong>代数方程式の根</strong></td><td>$i,\\; 2+3i$</td>
            </tr>
          </table>
          <div class="formula-block">
            $$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '無理数の存在：$\\sqrt{2}$ の無理数性',
        content: `
          <p>有理数だけでは数直線上に「隙間」があります。$\\sqrt{2}$ が有理数でないことを<strong>背理法</strong>で示しましょう。</p>
          <div class="important">
            <strong>定理：</strong>$\\sqrt{2}$ は無理数である。
          </div>
          <p><strong>証明：</strong></p>
          <ol>
            <li>$\\sqrt{2}$ が有理数だと仮定する。すなわち、$\\sqrt{2} = p/q$（$p, q$ は互いに素な整数、$q \\neq 0$）と書ける。</li>
            <li>両辺を2乗すると $2 = p^2/q^2$、つまり $p^2 = 2q^2$。</li>
            <li>$p^2$ は偶数なので $p$ も偶数。$p = 2k$ とおける。</li>
            <li>代入すると $(2k)^2 = 2q^2$、すなわち $4k^2 = 2q^2$、$q^2 = 2k^2$。</li>
            <li>$q^2$ も偶数なので $q$ も偶数。</li>
            <li>$p$ も $q$ も偶数だから共通因数 $2$ を持ち、「互いに素」という仮定に矛盾。$\\square$</li>
          </ol>
          <p>この証明は古代ギリシャのピタゴラス学派に遡ります。有理数の「隙間」を埋めるために実数 $\\mathbb{R}$ が必要になるのです。</p>
        `
      },
      {
        type: 'lesson',
        title: '可算と非可算：無限の大きさの違い',
        content: `
          <p>無限集合にも「大きさ」の違いがあります。自然数と1対1に対応付けられる集合を<strong>可算</strong>（可算無限）と呼びます。</p>
          <ul>
            <li>$\\mathbb{Z}$（整数）は可算：$0, 1, -1, 2, -2, 3, -3, \\ldots$ と番号をふれる。</li>
            <li>$\\mathbb{Q}$（有理数）も可算（対角線論法で証明可能）。</li>
          </ul>
          <p>一方、実数 $\\mathbb{R}$（あるいは区間 $[0,1]$）は<strong>非可算</strong>です。これはカントールの<strong>対角線論法</strong>で示されます：</p>
          <div class="note">
            <strong>カントールの対角線論法（概要）：</strong>
            $[0,1]$ の実数を小数展開で全て列挙したと仮定する。$n$ 番目の数の第 $n$ 桁と異なる数を各桁で選んで新しい小数を構成すると、リストのどの数とも異なる実数が得られ矛盾する。
          </div>
          <p>したがって $\\mathbb{R}$ は $\\mathbb{Q}$ よりも「真に大きな」無限です。このことは、実数上で定義される関数や空間の豊かさに繋がっています。</p>
        `
      },
      {
        type: 'lesson',
        title: '複素数と代数学の基本定理',
        content: `
          <p>実数の範囲では $x^2 + 1 = 0$ に解がありません。そこで $i^2 = -1$ を満たす<strong>虚数単位</strong> $i$ を導入し、複素数を定義します：</p>
          <div class="formula-block">
            $$z = x + iy \\quad (x, y \\in \\mathbb{R})$$
          </div>
          <p>複素数は<strong>複素平面</strong>上の点 $(x, y)$ として幾何学的に表現できます。横軸が実部、縦軸が虚部です。</p>
          <p>複素数の積の幾何学的意味は「<strong>絶対値の積</strong>」と「<strong>偏角の和</strong>」です：</p>
          <div class="formula-block">
            $$|z_1 z_2| = |z_1||z_2|, \\quad \\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$$
          </div>
          <p>つまり複素数の掛け算は<strong>回転と拡大</strong>の操作に対応します。これは後に学ぶ回転行列やクォータニオンの発想の源です。</p>
          <div class="important">
            <strong>代数学の基本定理：</strong>$n$ 次の複素係数多項式は、重複を含めてちょうど $n$ 個の複素数根を持つ。<br>
            すなわち $\\mathbb{C}$ は<strong>代数的閉体</strong>であり、これ以上の拡張は（代数方程式を解くためには）不要です。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'number-line',
        instructions: '数直線上で $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ の包含関係を確認し、複素平面では $\\mathbb{C}$ が2次元に広がる様子を観察しましょう。',
        config: { width: 600, height: 400, scale: 80 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '整数 $\\mathbb{Z}$ が自然数 $\\mathbb{N}$ から拡張された主な理由は何か？',
            options: [
              '加法を閉じるため',
              '減法を閉じるため',
              '除法を閉じるため',
              '冪根を閉じるため'
            ],
            answer: 1,
            hint: '$3 - 5$ は自然数になるでしょうか？',
            explanation: '自然数は減法で閉じていません（例えば $3-5=-2$ は自然数でない）。減法を閉じるために負の数を加え、整数 $\\mathbb{Z}$ が導入されました。'
          },
          {
            type: 'tf',
            question: '有理数 $\\mathbb{Q}$ は非可算無限集合である。',
            answer: 1,
            hint: '有理数は自然数と1対1に対応付けられるか考えましょう。',
            explanation: '誤りです。有理数 $\\mathbb{Q}$ は可算無限集合です。自然数との間に全単射が構成でき、対角線論法によって列挙可能です。非可算なのは実数 $\\mathbb{R}$ の方です。'
          },
          {
            type: 'mc',
            question: '$\\sqrt{2}$ が無理数であることの証明で用いられる論法は？',
            options: [
              '数学的帰納法',
              '背理法（帰謬法）',
              '構成的証明',
              '対角線論法'
            ],
            answer: 1,
            hint: '「$\\sqrt{2}$ が有理数だと仮定する」と何が起きるか思い出しましょう。',
            explanation: '$\\sqrt{2} = p/q$（互いに素）と仮定すると $p$ も $q$ も偶数となり、「互いに素」に矛盾します。この矛盾により仮定が否定されるのが背理法です。'
          },
          {
            type: 'tf',
            question: '代数学の基本定理により、複素数の範囲では任意の $n$ 次多項式がちょうど $n$ 個の根（重複込み）を持つ。',
            answer: 0,
            hint: '複素数体 $\\mathbb{C}$ は代数的閉体と呼ばれます。',
            explanation: '正しいです。$\\mathbb{C}$ は代数的閉体であり、$n$ 次の複素係数多項式は重複を含めてちょうど $n$ 個の複素数根を持ちます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '数の体系は $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$ と拡張される',
          '各拡張は演算を「閉じる」ために必要：減法→$\\mathbb{Z}$、除法→$\\mathbb{Q}$、極限→$\\mathbb{R}$、多項式の根→$\\mathbb{C}$',
          '$\\sqrt{2}$ の無理数性は背理法で示される（$p/q$ と置くと互いに素に矛盾）',
          '実数は非可算（カントールの対角線論法）、有理数は可算',
          '複素数の積は回転と拡大に対応し、これが線形代数における回転の理解につながる'
        ]
      }
    ]
  },

  // ===== Day 2: 指数・対数関数 (SEGA Lecture 2-2) =====
  2: {
    day: 2,
    title: '指数・対数関数',
    sections: [
      {
        type: 'lesson',
        title: '指数法則の拡張',
        content: `
          <p>指数・対数は線形代数の応用（行列指数関数、固有値の解釈など）で頻出します。まず指数法則を自然数から実数へ拡張する流れを見ましょう。</p>
          <p><strong>自然数の指数：</strong>$a^n = \\underbrace{a \\times a \\times \\cdots \\times a}_{n \\text{ 個}}$</p>
          <p>指数法則を矛盾なく保つため、次のように拡張されます：</p>
          <div class="formula-block">
            $$a^m \\cdot a^n = a^{m+n}$$
          </div>
          <p>この法則を $n = 0$ に適用すると：</p>
          <div class="formula-block">
            $$a^m \\cdot a^0 = a^{m+0} = a^m \\implies a^0 = 1 \\quad (a \\neq 0)$$
          </div>
          <p>同様に $n = -m$ とすると：</p>
          <div class="formula-block">
            $$a^m \\cdot a^{-m} = a^0 = 1 \\implies a^{-m} = \\frac{1}{a^m}$$
          </div>
          <p>有理数への拡張は $a^{p/q} = \\sqrt[q]{a^p}$ として、さらに極限操作により実数全体へ拡張されます。</p>
        `
      },
      {
        type: 'lesson',
        title: '指数関数の性質',
        content: `
          <p>底 $a > 0$、$a \\neq 1$ のとき、指数関数 $f(x) = a^x$ は以下の性質を持ちます：</p>
          <ul>
            <li><strong>定義域：</strong>$\\mathbb{R}$（全ての実数）</li>
            <li><strong>値域：</strong>$(0, \\infty)$（常に正）</li>
            <li><strong>単調性：</strong>$a > 1$ なら単調増加、$0 < a < 1$ なら単調減少</li>
            <li><strong>$f(0) = 1$：</strong>どんな底でもグラフは $(0, 1)$ を通る</li>
          </ul>
          <p><strong>主要な指数法則：</strong></p>
          <div class="formula-block">
            $$a^{m+n} = a^m \\cdot a^n, \\quad a^{m-n} = \\frac{a^m}{a^n}, \\quad (a^m)^n = a^{mn}, \\quad (ab)^n = a^n b^n$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '対数関数',
        content: `
          <p><strong>対数</strong>は指数関数の逆関数です。$a > 0$、$a \\neq 1$ のとき：</p>
          <div class="formula-block">
            $$y = \\log_a x \\iff x = a^y$$
          </div>
          <p>つまり「$a$ を何乗したら $x$ になるか」を表す量です。</p>
          <p><strong>対数の基本性質：</strong></p>
          <div class="formula-block">
            $$\\log_a(MN) = \\log_a M + \\log_a N \\quad \\text{（積 → 和）}$$
            $$\\log_a\\frac{M}{N} = \\log_a M - \\log_a N \\quad \\text{（商 → 差）}$$
            $$\\log_a M^k = k\\log_a M \\quad \\text{（冪 → 係数）}$$
          </div>
          <p><strong>底の変換公式：</strong></p>
          <div class="formula-block">
            $$\\log_a x = \\frac{\\log_b x}{\\log_b a}$$
          </div>
          <p>これにより、任意の底の対数を自然対数 $\\ln$ や常用対数 $\\log_{10}$ で計算できます。</p>
          <div class="note">
            <strong>なぜ対数が便利か：</strong>掛け算を足し算に変換できるため、桁が非常に大きい量や比率を扱うときに威力を発揮します。
            地震のリヒタースケール、音のデシベル、情報のエントロピーなど、対数スケールは至る所に現れます。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ネイピア数 $e$ とテイラー展開',
        content: `
          <p><strong>ネイピア数（自然対数の底）</strong>$e$ は数学全体で最も重要な定数の一つです：</p>
          <div class="formula-block">
            $$e = \\lim_{n \\to \\infty}\\left(1 + \\frac{1}{n}\\right)^n = 2.71828\\ldots$$
          </div>
          <p>$e$ の特別な性質は、<strong>自分自身を微分しても変わらない</strong>ことです：</p>
          <div class="formula-block">
            $$\\frac{d}{dx}e^x = e^x$$
          </div>
          <p>この性質から、$e^x$ は<strong>テイラー展開</strong>で次のように表せます：</p>
          <div class="formula-block">
            $$e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\frac{x^4}{4!} + \\cdots$$
          </div>
          <p>特に $x = 1$ を代入すると：</p>
          <div class="formula-block">
            $$e = 1 + 1 + \\frac{1}{2} + \\frac{1}{6} + \\frac{1}{24} + \\cdots = 2.71828\\ldots$$
          </div>
          <div class="important">
            <strong>線形代数との関連：</strong>このテイラー展開を行列に適用したものが<strong>行列指数関数</strong> $e^A = \\sum_{n=0}^{\\infty} A^n/n!$ です。
            これは微分方程式の解法や回転の記述に欠かせません（Day 4, Day 5 で詳しく扱います）。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'exp-log',
        instructions: '指数関数 $y = a^x$ と対数関数 $y = \\log_a x$ のグラフを観察しましょう。スライダーで底 $a$ を変えたり、テイラー近似の次数を調整して近似精度を確認できます。',
        config: { width: 600, height: 400, scale: 60 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$a^0 = 1$（$a \\neq 0$）が成り立つ理由として最も適切なものは？',
            options: [
              '定義としてそう決めただけ',
              '指数法則 $a^m \\cdot a^n = a^{m+n}$ と矛盾しないため',
              '$0$ 乗は「何も掛けない」から $1$',
              'グラフが $(0,1)$ を通るため'
            ],
            answer: 1,
            hint: '$a^m \\cdot a^0 = a^{m+0} = a^m$ から何が分かるでしょうか。',
            explanation: '指数法則 $a^m \\cdot a^0 = a^{m+0} = a^m$ が成り立つためには $a^0 = 1$ でなければなりません。法則の整合性から導かれます。'
          },
          {
            type: 'numeric',
            question: '$\\log_2 32$ の値を求めよ。',
            answer: 5,
            tolerance: 0.01,
            hint: '$2$ を何乗すると $32$ になりますか？',
            explanation: '$2^5 = 32$ なので $\\log_2 32 = 5$ です。'
          },
          {
            type: 'mc',
            question: '$\\log_a(MN)$ は次のどれに等しいか？',
            options: [
              '$\\log_a M \\cdot \\log_a N$',
              '$\\log_a M + \\log_a N$',
              '$\\log_a M - \\log_a N$',
              '$(\\log_a M)^N$'
            ],
            answer: 1,
            hint: '対数は「掛け算を足し算に変換する」性質を持ちます。',
            explanation: '対数の積の法則より $\\log_a(MN) = \\log_a M + \\log_a N$ です。掛け算が足し算に変換されます。'
          },
          {
            type: 'numeric',
            question: '$e^x$ のテイラー展開で $x=1$ として $n=0$ から $n=4$ まで計算すると、$e$ の近似値はいくつか？（小数第2位まで）',
            answer: 2.71,
            tolerance: 0.01,
            hint: '$1 + 1 + 1/2 + 1/6 + 1/24 = ?$',
            explanation: '$1 + 1 + 0.5 + 0.1\\overline{6} + 0.041\\overline{6} \\approx 2.708$。4次まででも $e \\approx 2.718$ にかなり近い値になります。近似値は $2.71$ です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '指数法則 $a^{m+n} = a^m a^n$ の整合性から $a^0 = 1$、$a^{-n} = 1/a^n$ が導かれる',
          '対数は指数の逆関数：$y = \\log_a x \\iff x = a^y$。掛け算を足し算に変換する',
          'ネイピア数 $e = \\lim(1+1/n)^n \\approx 2.718$ は「微分しても変わらない」特別な底',
          '$e^x$ のテイラー展開 $\\sum x^n/n!$ は行列指数関数 $e^A$ の基礎となる'
        ]
      }
    ]
  },

  // ===== Day 3: 三角関数 (SEGA Lecture 2-3) =====
  3: {
    day: 3,
    title: '三角関数',
    sections: [
      {
        type: 'lesson',
        title: '単位円による定義',
        content: `
          <p>三角関数は線形代数、特に<strong>回転</strong>の記述に不可欠な道具です。</p>
          <p>半径1の<strong>単位円</strong>上の点 $(x, y)$ において、正の $x$ 軸からの反時計回りの角度を $\\theta$ とすると：</p>
          <div class="formula-block">
            $$\\cos\\theta = x, \\quad \\sin\\theta = y, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{y}{x}$$
          </div>
          <div class="note">
            <strong>ラジアン（弧度法）：</strong>角度は常にラジアンで表します。<br>
            $180° = \\pi$ ラジアン。$360° = 2\\pi$、$90° = \\pi/2$、$60° = \\pi/3$、$45° = \\pi/4$、$30° = \\pi/6$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '主要角度の値と基本性質',
        content: `
          <p>以下の値は暗記しておくと計算が楽になります：</p>
          <table style="width:100%; text-align:center; border-collapse:collapse; margin:12px 0;">
            <tr style="border-bottom:2px solid var(--border)">
              <th style="padding:8px">$\\theta$</th><th>$0$</th><th>$\\pi/6$</th><th>$\\pi/4$</th><th>$\\pi/3$</th><th>$\\pi/2$</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px"><strong>$\\sin\\theta$</strong></td><td>$0$</td><td>$1/2$</td><td>$\\sqrt{2}/2$</td><td>$\\sqrt{3}/2$</td><td>$1$</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px"><strong>$\\cos\\theta$</strong></td><td>$1$</td><td>$\\sqrt{3}/2$</td><td>$\\sqrt{2}/2$</td><td>$1/2$</td><td>$0$</td>
            </tr>
            <tr>
              <td style="padding:8px"><strong>$\\tan\\theta$</strong></td><td>$0$</td><td>$1/\\sqrt{3}$</td><td>$1$</td><td>$\\sqrt{3}$</td><td>-</td>
            </tr>
          </table>
          <p><strong>ピタゴラスの恒等式</strong>（最重要の関係式）：</p>
          <div class="formula-block">$$\\sin^2\\theta + \\cos^2\\theta = 1$$</div>
          <p>これは単位円上の点 $(\\cos\\theta, \\sin\\theta)$ が原点から距離1にあることから直ちに導かれます。</p>
          <p><strong>偶奇性：</strong></p>
          <ul>
            <li>$\\sin(-\\theta) = -\\sin\\theta$（<strong>奇関数</strong>：原点対称）</li>
            <li>$\\cos(-\\theta) = \\cos\\theta$（<strong>偶関数</strong>：$y$ 軸対称）</li>
          </ul>
          <p><strong>周期性：</strong>$\\sin\\theta$ と $\\cos\\theta$ は周期 $2\\pi$ の周期関数です。</p>
        `
      },
      {
        type: 'lesson',
        title: '加法定理',
        content: `
          <p><strong>加法定理</strong>は三角関数で最も基本的かつ重要な公式です。回転行列の導出に直結します。</p>
          <div class="formula-block">
            $$\\sin(\\alpha \\pm \\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta$$
          </div>
          <div class="formula-block">
            $$\\cos(\\alpha \\pm \\beta) = \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta$$
          </div>
          <div class="note">
            <strong>なぜ重要か：</strong>角度 $\\alpha$ の回転の後に角度 $\\beta$ の回転を行うと合計 $\\alpha + \\beta$ の回転になります。
            この回転の合成を行列で表現するときに加法定理が使われます。
          </div>
          <p><strong>倍角の公式</strong>（加法定理で $\\alpha = \\beta$ とした特殊な場合）：</p>
          <div class="formula-block">
            $$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$$
            $$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$$
          </div>
          <p><strong>半角の公式</strong>（倍角の公式を変形）：</p>
          <div class="formula-block">
            $$\\sin^2\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{2}, \\quad \\cos^2\\frac{\\theta}{2} = \\frac{1 + \\cos\\theta}{2}$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '合成公式とド・モアブルの定理',
        content: `
          <p><strong>三角関数の合成：</strong>$a\\sin\\theta + b\\cos\\theta$ の形は一つの正弦関数にまとめられます。</p>
          <div class="formula-block">
            $$a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2 + b^2}\\,\\sin(\\theta + \\alpha)$$
          </div>
          <p>ここで $\\alpha$ は $\\cos\\alpha = a/\\sqrt{a^2+b^2}$、$\\sin\\alpha = b/\\sqrt{a^2+b^2}$ を満たす角度です。</p>
          <p>振動の合成や信号処理で頻出する公式です。</p>

          <p><strong>ド・モアブルの定理：</strong>複素数の極形式の累乗を簡潔に表す公式です。</p>
          <div class="formula-block">
            $$(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$$
          </div>
          <p>数学的帰納法と加法定理で証明できます。この定理は Day 4 のオイラーの公式に直結します。</p>
          <div class="note">
            <strong>応用例：</strong>ド・モアブルの定理を展開し、実部と虚部を比較することで $\\cos n\\theta$ や $\\sin n\\theta$ の $\\cos\\theta$, $\\sin\\theta$ による表示が得られます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'unit-circle',
        instructions: '単位円上の点をドラッグして角度を変え、$\\sin$, $\\cos$, $\\tan$ の値がリアルタイムに変化する様子を観察しましょう。',
        config: { width: 600, height: 400, scale: 120 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '加法定理を使って $\\cos 75°$ を計算せよ（$\\cos 75° = \\cos(45° + 30°)$、小数第3位まで）',
            answer: 0.259,
            tolerance: 0.01,
            hint: '$\\cos(45°+30°) = \\cos 45°\\cos 30° - \\sin 45°\\sin 30°$ に値を代入しましょう。',
            explanation: '$\\cos 75° = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\frac{\\sqrt{6}-\\sqrt{2}}{4} \\approx 0.259$'
          },
          {
            type: 'mc',
            question: '$\\sin^2\\theta + \\cos^2\\theta$ の値は常にいくつか？',
            options: ['$0$', '$1$', '$2$', '$\\theta$ に依存する'],
            answer: 1,
            hint: '単位円上の点の原点からの距離を考えましょう。',
            explanation: 'ピタゴラスの恒等式より、任意の $\\theta$ に対して $\\sin^2\\theta + \\cos^2\\theta = 1$ です。'
          },
          {
            type: 'mc',
            question: 'ド・モアブルの定理 $(\\cos\\theta + i\\sin\\theta)^n$ は次のどれに等しいか？',
            options: [
              '$\\cos(n\\theta) + i\\sin(n\\theta)$',
              '$n\\cos\\theta + ni\\sin\\theta$',
              '$\\cos(\\theta^n) + i\\sin(\\theta^n)$',
              '$\\cos\\theta^n + i\\sin\\theta^n$'
            ],
            answer: 0,
            hint: '角度が $n$ 倍されます。',
            explanation: 'ド・モアブルの定理：$(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$。$n$ 乗すると角度が $n$ 倍になります。'
          },
          {
            type: 'numeric',
            question: '$\\sin 2\\theta$ を倍角の公式で計算せよ。$\\theta = \\pi/6$ のとき $\\sin 2\\theta$ の値は？（小数第3位まで）',
            answer: 0.866,
            tolerance: 0.01,
            hint: '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ に $\\theta = \\pi/6$ を代入します。',
            explanation: '$\\sin(\\pi/3) = 2\\sin(\\pi/6)\\cos(\\pi/6) = 2 \\cdot \\frac{1}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{2} \\approx 0.866$'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '三角関数は単位円上の点の座標：$\\cos\\theta = x$, $\\sin\\theta = y$',
          'ピタゴラスの恒等式 $\\sin^2\\theta + \\cos^2\\theta = 1$ は最も基本的な関係式',
          '加法定理は回転の合成の基礎：$\\sin(\\alpha+\\beta)$, $\\cos(\\alpha+\\beta)$',
          '合成公式 $a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2+b^2}\\sin(\\theta+\\alpha)$ で一つの波にまとめられる',
          'ド・モアブルの定理 $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ はオイラーの公式への橋渡し'
        ]
      }
    ]
  },

  // ===== Day 4: 複素数とオイラーの公式 (SEGA Lectures 1-2-5, 2-5) =====
  4: {
    day: 4,
    title: '複素数とオイラーの公式',
    sections: [
      {
        type: 'lesson',
        title: '複素平面と極形式',
        content: `
          <p>Day 1 で導入した複素数をより深く掘り下げます。複素数 $z = x + iy$ は<strong>複素平面</strong>上の点 $(x, y)$ です。</p>
          <p><strong>極形式：</strong>原点からの距離 $r = |z|$ と偏角 $\\theta = \\arg(z)$ を用いて：</p>
          <div class="formula-block">
            $$z = r(\\cos\\theta + i\\sin\\theta)$$
          </div>
          <p>ここで：</p>
          <ul>
            <li>$r = |z| = \\sqrt{x^2 + y^2}$（絶対値、原点からの距離）</li>
            <li>$\\theta = \\arg(z) = \\arctan(y/x)$（偏角、$x$ 軸からの角度）</li>
          </ul>
          <p>直交座標と極座標の変換：$x = r\\cos\\theta$, $y = r\\sin\\theta$</p>
        `
      },
      {
        type: 'lesson',
        title: '複素数の積＝回転と拡大',
        content: `
          <p>複素数の積の幾何学的意味は極めて重要です。2つの複素数の積を極形式で計算すると：</p>
          <div class="formula-block">
            $$z_1 z_2 = r_1(\\cos\\theta_1 + i\\sin\\theta_1) \\cdot r_2(\\cos\\theta_2 + i\\sin\\theta_2)$$
            $$= r_1 r_2(\\cos(\\theta_1+\\theta_2) + i\\sin(\\theta_1+\\theta_2))$$
          </div>
          <p>（ここで加法定理を使っています！）</p>
          <div class="important">
            <strong>幾何学的解釈：</strong>
            <ul>
              <li><strong>絶対値：</strong>$|z_1 z_2| = |z_1| \\cdot |z_2|$（掛け算）</li>
              <li><strong>偏角：</strong>$\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$（足し算）</li>
            </ul>
            つまり複素数の積は「<strong>拡大と回転</strong>」の操作です。
          </div>
          <p><strong>$(-1) \\times (-1) = 1$ の幾何学的理解：</strong></p>
          <p>$-1$ の偏角は $\\pi$ です。$(-1) \\times (-1)$ の偏角は $\\pi + \\pi = 2\\pi$ で、これは元に戻る（$= 0$）回転です。だから結果は正の実数 $1$ になります。</p>
          <div class="formula-block">
            $$(-1) \\times (-1) : \\quad \\text{偏角 } \\pi + \\pi = 2\\pi \\equiv 0 \\quad \\Rightarrow \\quad \\text{結果は正}$$
          </div>
          <p>このように複素数の積を「回転」と見なすことで、符号のルールにも幾何学的な意味が見えてきます。</p>
        `
      },
      {
        type: 'lesson',
        title: 'ド・モアブルからオイラーの公式へ',
        content: `
          <p>Day 3 で学んだド・モアブルの定理を使い、オイラーの公式を導出しましょう。</p>
          <p>$x$ を $n$ 等分した微小角 $x/n$ を考えます。$n$ が十分大きいとき：</p>
          <div class="formula-block">
            $$\\cos\\frac{x}{n} \\approx 1, \\quad \\sin\\frac{x}{n} \\approx \\frac{x}{n}$$
          </div>
          <p>ド・モアブルの定理より：</p>
          <div class="formula-block">
            $$\\cos x + i\\sin x = \\left(\\cos\\frac{x}{n} + i\\sin\\frac{x}{n}\\right)^n \\approx \\left(1 + \\frac{ix}{n}\\right)^n$$
          </div>
          <p>$n \\to \\infty$ のとき、右辺はまさに $e$ の定義の一般化です：</p>
          <div class="formula-block">
            $$\\lim_{n \\to \\infty}\\left(1 + \\frac{ix}{n}\\right)^n = e^{ix}$$
          </div>
          <p>したがって：</p>
          <div class="formula-block important">
            $$\\boxed{e^{i\\theta} = \\cos\\theta + i\\sin\\theta}$$
          </div>
          <p>これが<strong>オイラーの公式</strong>です。</p>
        `
      },
      {
        type: 'lesson',
        title: 'テイラー展開による導出',
        content: `
          <p>もう一つの導出方法として、テイラー展開から直接示すこともできます。</p>
          <p>$e^{ix}$ のテイラー展開：</p>
          <div class="formula-block">
            $$e^{ix} = 1 + (ix) + \\frac{(ix)^2}{2!} + \\frac{(ix)^3}{3!} + \\frac{(ix)^4}{4!} + \\cdots$$
          </div>
          <p>$i^2 = -1$, $i^3 = -i$, $i^4 = 1$ に注意して実部と虚部を分けると：</p>
          <div class="formula-block">
            $$e^{ix} = \\underbrace{\\left(1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots\\right)}_{\\cos x} + i\\underbrace{\\left(x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots\\right)}_{\\sin x}$$
          </div>
          <p>実部は $\\cos x$ のテイラー展開、虚部は $\\sin x$ のテイラー展開にぴったり一致します。</p>
        `
      },
      {
        type: 'lesson',
        title: 'オイラーの公式の応用',
        content: `
          <p><strong>1. 加法定理の再導出：</strong></p>
          <p>指数法則 $e^{i\\alpha} \\cdot e^{i\\beta} = e^{i(\\alpha+\\beta)}$ の左辺を展開すると：</p>
          <div class="formula-block">
            $$(\\cos\\alpha + i\\sin\\alpha)(\\cos\\beta + i\\sin\\beta)$$
            $$= (\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta) + i(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta)$$
          </div>
          <p>右辺は $\\cos(\\alpha+\\beta) + i\\sin(\\alpha+\\beta)$ なので、実部同士・虚部同士を比較すると加法定理が得られます。</p>
          <p>オイラーの公式を知っていれば、加法定理を覚える必要がありません！</p>

          <p><strong>2. オイラーの等式：</strong></p>
          <p>$\\theta = \\pi$ を代入すると、数学で最も美しいとされる等式が得られます：</p>
          <div class="formula-block">
            $$e^{i\\pi} + 1 = 0$$
          </div>
          <p>$e$（解析学）、$i$（代数学）、$\\pi$（幾何学）、$1$（乗法の単位元）、$0$（加法の単位元）という数学の5大定数が一つの等式に集約されています。</p>

          <p><strong>3. 複素数の極形式の簡略化：</strong></p>
          <div class="formula-block">
            $$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$$
          </div>
          <p>これにより複素数の積は：$z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}$ と非常に簡潔に書けます。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'complex-plane',
        instructions: '$z_1$, $z_2$ をドラッグして複素数の積を観察しましょう。$e^{i\\theta}$（単位円上の点）を掛けると回転になることを確認してください。',
        config: { width: 600, height: 400, scale: 80 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$e^{i\\pi/2}$ はどの複素数に等しいか？',
            options: ['$1$', '$i$', '$-1$', '$-i$'],
            answer: 1,
            hint: 'オイラーの公式 $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ に $\\theta = \\pi/2$ を代入しましょう。',
            explanation: '$e^{i\\pi/2} = \\cos(\\pi/2) + i\\sin(\\pi/2) = 0 + i \\cdot 1 = i$'
          },
          {
            type: 'mc',
            question: '$(-1) \\times (-1) = 1$ を偏角で説明すると？',
            options: [
              '偏角 $\\pi$ と偏角 $\\pi$ の和が $2\\pi \\equiv 0$（元に戻る）',
              '偏角 $0$ と偏角 $0$ の和が $0$',
              '偏角 $\\pi/2$ と偏角 $\\pi/2$ の和が $\\pi$',
              '偏角 $-\\pi$ と偏角 $-\\pi$ の和が $-2\\pi$'
            ],
            answer: 0,
            hint: '$-1$ の複素平面上での偏角はいくつでしょうか。',
            explanation: '$-1$ は偏角 $\\pi$ の複素数です。2つの偏角を足すと $\\pi + \\pi = 2\\pi$ で、これは $0$ と同じ（1周して元に戻る）。よって結果は正の実数 $1$ です。'
          },
          {
            type: 'numeric',
            question: '$|3 + 4i|$ の値を求めよ。',
            answer: 5,
            tolerance: 0.01,
            hint: '複素数の絶対値は $|x + iy| = \\sqrt{x^2 + y^2}$ です。',
            explanation: '$|3 + 4i| = \\sqrt{9 + 16} = \\sqrt{25} = 5$'
          },
          {
            type: 'tf',
            question: 'オイラーの公式 $e^{i\\alpha} \\cdot e^{i\\beta} = e^{i(\\alpha+\\beta)}$ を展開すると、三角関数の加法定理が得られる。',
            answer: 0,
            hint: '左辺を $(\\cos\\alpha + i\\sin\\alpha)(\\cos\\beta + i\\sin\\beta)$ と展開してみましょう。',
            explanation: '正しいです。左辺を展開して実部・虚部を右辺と比較すると $\\cos(\\alpha+\\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ と $\\sin(\\alpha+\\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$ が得られます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '複素数の極形式：$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$',
          '複素数の積は「絶対値の積 + 偏角の和」→ 回転と拡大の操作',
          '$(-1)\\times(-1)=1$ は偏角 $\\pi + \\pi = 2\\pi$ の回転として理解できる',
          'オイラーの公式：$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$（ド・モアブルの極限 or テイラー展開で導出）',
          'オイラーの公式から加法定理を再導出でき、$e^{i\\pi} + 1 = 0$ という美しい等式も得られる'
        ]
      }
    ]
  },

  // ===== Day 5: 複素数の行列表現 (SEGA Lectures 5-7, 6-8) =====
  5: {
    day: 5,
    title: '複素数の行列表現',
    sections: [
      {
        type: 'lesson',
        title: '複素数を行列で表す',
        content: `
          <p>この日のテーマは、複素数と $2 \\times 2$ 行列の間の<strong>驚くべき対応関係</strong>です。これが複素数の世界と線形代数の世界をつなぐ橋渡しになります。</p>
          <p>まず2つの基本行列を定義します：</p>
          <div class="formula-block">
            $$E = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\quad \\text{（単位行列）}, \\qquad
            I = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$$
          </div>
          <p>複素数 $z = x + iy$ に対応する行列を次のように定めます：</p>
          <div class="formula-block">
            $$Z = xE + yI = x\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} + y\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} x & -y \\\\ y & x \\end{pmatrix}$$
          </div>
          <div class="important">
            <strong>核心：</strong>行列 $I$ は $I^2 = -E$ を満たします。これは虚数単位の $i^2 = -1$ に対応します。
          </div>
          <p>実際に確認しましょう：</p>
          <div class="formula-block">
            $$I^2 = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -E$$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '行列での複素数演算',
        content: `
          <p>$z_1 = x_1 + iy_1$, $z_2 = x_2 + iy_2$ に対応する行列 $Z_1$, $Z_2$ での演算を見ましょう。</p>
          <p><strong>加法：</strong></p>
          <div class="formula-block">
            $$Z_1 + Z_2 = \\begin{pmatrix} x_1+x_2 & -(y_1+y_2) \\\\ y_1+y_2 & x_1+x_2 \\end{pmatrix}$$
          </div>
          <p>これは $z_1 + z_2 = (x_1+x_2) + i(y_1+y_2)$ に対応します。</p>
          <p><strong>乗法：</strong></p>
          <div class="formula-block">
            $$Z_1 Z_2 = \\begin{pmatrix} x_1 & -y_1 \\\\ y_1 & x_1 \\end{pmatrix}\\begin{pmatrix} x_2 & -y_2 \\\\ y_2 & x_2 \\end{pmatrix} = \\begin{pmatrix} x_1 x_2 - y_1 y_2 & -(x_1 y_2 + y_1 x_2) \\\\ x_1 y_2 + y_1 x_2 & x_1 x_2 - y_1 y_2 \\end{pmatrix}$$
          </div>
          <p>これは $z_1 z_2 = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + y_1 x_2)$ にぴったり一致します。</p>
          <div class="note">
            <strong>可換性：</strong>一般の行列の積は非可換ですが、この形式の行列同士の積は<strong>可換</strong>です：$Z_1 Z_2 = Z_2 Z_1$。これは複素数の積が可換であることに対応しています。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '逆行列と絶対値',
        content: `
          <p>複素数 $z = x + iy$ の行列表現 $Z = \\begin{pmatrix} x & -y \\\\ y & x \\end{pmatrix}$ について：</p>
          <p><strong>行列式（ノルムの2乗）：</strong></p>
          <div class="formula-block">
            $$\\det(Z) = x^2 + y^2 = |z|^2$$
          </div>
          <p>行列式は複素数の絶対値の2乗に等しくなります。</p>
          <p><strong>転置行列と共役複素数：</strong></p>
          <div class="formula-block">
            $$Z^T = \\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix}$$
          </div>
          <p>これは共役複素数 $\\bar{z} = x - iy$ の行列表現に対応します。</p>
          <p><strong>逆行列：</strong>$z \\neq 0$ のとき：</p>
          <div class="formula-block">
            $$Z^{-1} = \\frac{Z^T}{\\det(Z)} = \\frac{1}{x^2 + y^2}\\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix}$$
          </div>
          <p>これは $z^{-1} = \\bar{z}/|z|^2$ という複素数の逆数の公式と一致します。</p>
        `
      },
      {
        type: 'lesson',
        title: '行列指数関数と回転',
        content: `
          <p>Day 4 のオイラーの公式を行列の言葉で書き直しましょう。行列指数関数をテイラー展開で定義します：</p>
          <div class="formula-block">
            $$e^{\\theta I} = \\sum_{n=0}^{\\infty} \\frac{(\\theta I)^n}{n!} = E + \\theta I + \\frac{\\theta^2 I^2}{2!} + \\frac{\\theta^3 I^3}{3!} + \\cdots$$
          </div>
          <p>$I^2 = -E$, $I^3 = -I$, $I^4 = E, \\ldots$ を代入して実部と虚部を分けると：</p>
          <div class="formula-block">
            $$e^{\\theta I} = \\cos\\theta \\cdot E + \\sin\\theta \\cdot I = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
          </div>
          <div class="important">
            <strong>これは2次元の回転行列です！</strong><br>
            オイラーの公式 $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ の行列版が
            $$e^{\\theta I} = \\cos\\theta \\cdot E + \\sin\\theta \\cdot I$$
            であり、これはベクトルを角度 $\\theta$ だけ回転させる行列に他なりません。
          </div>
          <p><strong>ド・モアブルの定理の行列版：</strong></p>
          <div class="formula-block">
            $$(e^{\\theta I})^n = e^{n\\theta I} = \\begin{pmatrix} \\cos n\\theta & -\\sin n\\theta \\\\ \\sin n\\theta & \\cos n\\theta \\end{pmatrix}$$
          </div>
          <p>回転を $n$ 回繰り返す = 角度を $n$ 倍する、という直感とも一致します。</p>
          <div class="note">
            <strong>線形代数への橋渡し：</strong>これで複素数の世界と行列の世界が繋がりました。
            Day 6 以降で本格的に学ぶベクトルや行列は、ここでの考え方の一般化です。
            回転を表す行列は Unit 5 で再び登場します。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '角度 $\\theta$ を変えて $2 \\times 2$ 回転行列がベクトルをどのように回転させるか観察しましょう。複素数の掛け算 $e^{i\\theta} \\cdot z$ との対応を確認してください。',
        config: { width: 600, height: 400, scale: 80 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '行列 $I = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ について $I^2$ は？',
            options: [
              '$E$（単位行列）',
              '$-E$',
              '$I$',
              '$0$（零行列）'
            ],
            answer: 1,
            hint: '$I^2$ を実際に計算してみましょう。これは $i^2 = -1$ に対応します。',
            explanation: '$I^2 = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -E$。虚数単位の $i^2 = -1$ に対応しています。'
          },
          {
            type: 'mc',
            question: '複素数 $z = 3 + 4i$ に対応する行列の行列式は？',
            options: ['$7$', '$25$', '$5$', '$-7$'],
            answer: 1,
            hint: '行列 $\\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$ の行列式 $= x^2 + y^2 = |z|^2$ です。',
            explanation: '$\\det(Z) = 3^2 + 4^2 = 9 + 16 = 25 = |z|^2$。行列式は複素数の絶対値の2乗に等しくなります。'
          },
          {
            type: 'tf',
            question: '$e^{\\theta I} = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ は2次元の回転行列である。',
            answer: 0,
            hint: 'この行列をベクトル $(1, 0)$ に適用すると $(\\cos\\theta, \\sin\\theta)$ になります。',
            explanation: '正しいです。$e^{\\theta I} = \\cos\\theta \\cdot E + \\sin\\theta \\cdot I$ はベクトルを角度 $\\theta$ だけ反時計回りに回転させる行列です。オイラーの公式の行列版です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '複素数 $z = x+iy$ は行列 $Z = xE + yI = \\begin{pmatrix} x & -y \\\\ y & x \\end{pmatrix}$ で表現できる',
          '$I^2 = -E$ は $i^2 = -1$ に対応し、行列の加法・乗法は複素数の演算と完全に一致する',
          '行列式 $\\det(Z) = |z|^2$、転置 $Z^T$ は共役 $\\bar{z}$ に対応、逆行列は $Z^{-1} = Z^T/\\det(Z)$',
          '行列指数関数 $e^{\\theta I} = \\cos\\theta E + \\sin\\theta I$ は2次元回転行列そのもの',
          'この対応が複素数の世界と線形代数の世界をつなぐ橋渡しとなる'
        ]
      }
    ]
  }

};

export { days };
export default days;
