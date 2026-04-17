// ===== Unit 2: ベクトル (Days 6-11) =====
// Based on SEGA「基礎線形代数講座」Lecture 3 - 高校1年生向けに書き直し

const days = {

  // ===== Day 6: ベクトルの基本と演算 =====
  6: {
    day: 6,
    title: 'ベクトルの基本と演算',
    sections: [
      {
        type: 'lesson',
        title: 'ベクトルって何だろう？',
        content: `
          <p>今日から「<strong>ベクトル</strong>（vector）」を学びます。ベクトルは線形代数の主役で、ゲーム開発でも毎日使われています！</p>
          <div class="note">
            <strong>ゲームでのベクトルの使われ方：</strong>
            <ul>
              <li><strong>キャラクターの位置：</strong>「画面の右から200px、上から150px」→ $(200, 150)$ というベクトル</li>
              <li><strong>動く方向と速さ：</strong>「右に3、下に2の速度で動く」→ $(3, 2)$ というベクトル</li>
              <li><strong>照準の方向：</strong>「北東に向かって撃つ」→ 方向を表すベクトル</li>
              <li><strong>重力：</strong>「常に下方向に9.8の力」→ $(0, -9.8)$ というベクトル</li>
            </ul>
          </div>
          <p>ベクトルとは、<strong>大きさ</strong>と<strong>方向</strong>を同時に表す「矢印のような数」です。普通の数（スカラー）が1つの値だけを持つのに対して、ベクトルは複数の値（成分）を持ちます。</p>
          <div class="formula-block">
            $$\\vec{a} = \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} \\quad \\text{（右に3、上に2の矢印）}$$
          </div>
          <p>この $\\vec{a}$ は「右に3進んで、上に2進む」という方向と大きさを表しています。</p>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトルの成分と表し方',
        content: `
          <p>ベクトルは<strong>成分</strong>（せいぶん）という数を縦に並べて表します。</p>
          <div class="formula-block">
            $$\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix} \\quad \\text{（2次元）}, \\quad
            \\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix} \\quad \\text{（3次元）}$$
          </div>
          <p>$a_1, a_2$ は「$x$ 方向にいくつ、$y$ 方向にいくつ進むか」を表す数です。</p>
          <div class="note">
            <strong>具体例で確認しよう：</strong><br>
            ベクトル $\\vec{a} = \\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$ は「右に4、下に3の矢印」です。<br>
            この矢印の長さ（大きさ）は三平方の定理より $|\\vec{a}| = \\sqrt{4^2 + (-3)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$ です。
          </div>
          <p>ベクトルの<strong>大きさ（ノルム）</strong>は次の式で計算します：</p>
          <div class="formula-block">
            $$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2} \\quad \\text{（2次元）}, \\quad |\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2} \\quad \\text{（3次元）}$$
          </div>
          <p>これはピタゴラスの定理（三平方の定理）そのものです！</p>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトルの足し算・引き算',
        content: `
          <p>ベクトルは<strong>成分ごとに</strong>足したり引いたりします。</p>
          <div class="formula-block">
            $$\\vec{a} + \\vec{b} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix} + \\begin{pmatrix} b_1 \\\\ b_2 \\end{pmatrix} = \\begin{pmatrix} a_1 + b_1 \\\\ a_2 + b_2 \\end{pmatrix}$$
          </div>
          <div class="note">
            <strong>イメージしよう：「歩いた道のりを繋げる」</strong><br>
            「東に3歩、北に2歩」と「東に1歩、北に4歩」を足すと？<br>
            $\\begin{pmatrix}3\\\\2\\end{pmatrix} + \\begin{pmatrix}1\\\\4\\end{pmatrix} = \\begin{pmatrix}4\\\\6\\end{pmatrix}$<br>
            答えは「東に4歩、北に6歩」！足し算は2つの移動を連続してやることと同じです。
          </div>
          <p>ベクトルの<strong>スカラー倍</strong>（定数倍）は全ての成分を同じ数で掛けます：</p>
          <div class="formula-block">
            $$c\\vec{a} = c\\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix} = \\begin{pmatrix} ca_1 \\\\ ca_2 \\end{pmatrix}$$
          </div>
          <p>例えば速度ベクトル $\\vec{v} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$ を2倍速にすると $2\\vec{v} = \\begin{pmatrix}4\\\\6\\end{pmatrix}$ です。矢印の向きは同じで、長さが2倍になります。</p>
          <div class="important">
            <strong>ゼロベクトル：</strong> 全成分が0のベクトル $\\vec{0} = \\begin{pmatrix}0\\\\0\\end{pmatrix}$ は「大きさも方向もない」特別なベクトルです。$\\vec{a} + \\vec{0} = \\vec{a}$ が成り立ちます。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'vector-ops',
        instructions: '2つのベクトルを動かして足し算・引き算の結果を観察しましょう。平行四辺形の対角線が足し算の答えになることを確認してみてください。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: 'ベクトル $\\vec{a} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$ の大きさ $|\\vec{a}|$ はいくつ？',
            answer: 5,
            tolerance: 0.01,
            hint: 'ピタゴラスの定理：$|\\vec{a}| = \\sqrt{3^2 + 4^2}$ を計算してみよう',
            explanation: '$|\\vec{a}| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$。3-4-5の直角三角形ですね！'
          },
          {
            type: 'mc',
            question: '$\\vec{a} = \\begin{pmatrix}2\\\\1\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}3\\\\-2\\end{pmatrix}$ のとき、$\\vec{a} + \\vec{b}$ は？',
            options: ['$\\begin{pmatrix}5\\\\3\\end{pmatrix}$', '$\\begin{pmatrix}5\\\\-1\\end{pmatrix}$', '$\\begin{pmatrix}1\\\\3\\end{pmatrix}$', '$\\begin{pmatrix}6\\\\-2\\end{pmatrix}$'],
            answer: 1,
            hint: '成分ごとに足し算：$x$ 成分は $2+3$、$y$ 成分は $1+(-2)$',
            explanation: '$\\vec{a} + \\vec{b} = \\begin{pmatrix}2+3\\\\1+(-2)\\end{pmatrix} = \\begin{pmatrix}5\\\\-1\\end{pmatrix}$'
          },
          {
            type: 'mc',
            question: 'ベクトルが「スカラー（普通の数）」と違う点は何？',
            options: ['ベクトルは必ず正の数', '大きさだけでなく方向も持つ', '整数しか使えない', '計算できない'],
            answer: 1,
            explanation: 'スカラー（例：気温30℃）は大きさだけを表しますが、ベクトルは大きさと方向の両方を持ちます。例えば「時速60kmで北へ」は方向付きなのでベクトルです。'
          },
          {
            type: 'tf',
            question: 'ベクトル $\\vec{a}$ に $2$ を掛けると、大きさが2倍になり、向きは変わらない。',
            answer: 0,
            hint: '$2\\vec{a}$ の各成分は2倍になります。向きはどうなるでしょう？',
            explanation: 'その通りです！スカラー倍では全成分が同じ倍率で変わるので、向きは変わらず大きさだけが変わります（負の数を掛けると向きが逆になります）。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'ベクトル ＝ 大きさと方向を持つ「矢印の数」。成分を縦に並べて表す',
          'ゲームでは位置・速度・方向など、ベクトルが至る所で使われている',
          '足し算：成分ごとに足す。幾何学的には矢印を繋げること',
          'スカラー倍：全成分を同じ数で掛ける。向きは変わらず大きさが変わる',
          '大きさ：$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2}$（ピタゴラスの定理！）'
        ]
      }
    ]
  },

  // ===== Day 7: 内積 =====
  7: {
    day: 7,
    title: '内積（ないせき）',
    sections: [
      {
        type: 'lesson',
        title: '内積って何？なぜ必要なの？',
        content: `
          <p>今日は<strong>内積</strong>（ないせき、dot product）を学びます。内積とは「2つのベクトルがどれくらい同じ方向を向いているか」を1つの数で表したものです。</p>
          <div class="note">
            <strong>ゲームでの内積の使われ方：</strong>
            <ul>
              <li><strong>敵がプレイヤーの方向を向いているか判定：</strong>内積が正 → 同じ方向 → 敵はプレイヤーを見ている！</li>
              <li><strong>光の当たり具合（ライティング）：</strong>光の方向と面の向きの内積で明るさが決まります</li>
              <li><strong>物体の反射：</strong>ボールが壁に当たって跳ね返る計算に内積が必要</li>
              <li><strong>カメラの視野内判定：</strong>カメラの向きと対象への方向の内積で「視野内かどうか」がわかる</li>
            </ul>
          </div>
          <p>内積は1つの数（スカラー）を返します。だから英語で「dot product」（点の積）とも呼ばれます。</p>
        `
      },
      {
        type: 'lesson',
        title: '内積の計算方法',
        content: `
          <p>内積の計算はシンプルです。<strong>成分ごとに掛けて、全部足す</strong>だけ！</p>
          <div class="formula-block">
            $$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 \\quad \\text{（2次元の場合）}$$
            $$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 \\quad \\text{（3次元の場合）}$$
          </div>
          <div class="note">
            <strong>具体例：</strong><br>
            $\\vec{a} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}1\\\\2\\end{pmatrix}$ のとき、<br>
            $\\vec{a} \\cdot \\vec{b} = 3 \\times 1 + 4 \\times 2 = 3 + 8 = 11$<br><br>
            $\\vec{a} = \\begin{pmatrix}1\\\\0\\end{pmatrix}$（右向き）, $\\vec{b} = \\begin{pmatrix}0\\\\1\\end{pmatrix}$（上向き）のとき、<br>
            $\\vec{a} \\cdot \\vec{b} = 1 \\times 0 + 0 \\times 1 = 0$（直角だと0になる！）
          </div>
          <p>重要な性質：内積は<strong>交換法則</strong>が成り立ちます。$\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$</p>
        `
      },
      {
        type: 'lesson',
        title: '内積と角度の関係',
        content: `
          <p>内積には、2つのベクトルのなす角度 $\\theta$（シータ）との関係があります：</p>
          <div class="formula-block">
            $$\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$$
          </div>
          <p>これを使って角度の計算ができます：</p>
          <div class="formula-block">
            $$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}$$
          </div>
          <div class="important">
            <strong>内積の符号の意味：</strong>
            <ul>
              <li>$\\vec{a} \\cdot \\vec{b} > 0$ → $\\cos\\theta > 0$ → 角度が $90°$ 未満 → <strong>大体同じ方向</strong></li>
              <li>$\\vec{a} \\cdot \\vec{b} = 0$ → $\\cos\\theta = 0$ → 角度がちょうど $90°$ → <strong>直角（垂直）</strong></li>
              <li>$\\vec{a} \\cdot \\vec{b} < 0$ → $\\cos\\theta < 0$ → 角度が $90°$ 超 → <strong>大体逆方向</strong></li>
            </ul>
          </div>
          <div class="note">
            <strong>ゲームでの敵の視野判定：</strong><br>
            敵の正面方向ベクトルを $\\vec{f}$、プレイヤーへの方向ベクトルを $\\vec{p}$ とすると、<br>
            $\\vec{f} \\cdot \\vec{p} > 0$ なら「プレイヤーは前方にいる」と判定できます。<br>
            視野角を厳密にしたいときは $\\cos\\theta > 0.7$（約45°以内）などの条件を使います。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'dot-product',
        instructions: '2つのベクトルを動かして内積の値がどう変わるか観察しましょう。垂直（90°）のとき内積が0になることを確認してみてください。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '$\\vec{a} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}4\\\\1\\end{pmatrix}$ の内積 $\\vec{a} \\cdot \\vec{b}$ はいくつ？',
            answer: 11,
            tolerance: 0.01,
            hint: '成分ごとに掛けて足す：$2 \\times 4 + 3 \\times 1$',
            explanation: '$\\vec{a} \\cdot \\vec{b} = 2 \\times 4 + 3 \\times 1 = 8 + 3 = 11$'
          },
          {
            type: 'mc',
            question: '$\\vec{a} \\cdot \\vec{b} = 0$ のとき、2つのベクトルの角度関係は？',
            options: ['平行（同じ方向）', '垂直（90°）', '逆方向（180°）', '45°の角度'],
            answer: 1,
            hint: '$\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = 0$ から $\\cos\\theta = 0$ を考えよう',
            explanation: '$\\cos\\theta = 0$ となるのは $\\theta = 90°$ のとき。だから内積が0なら2つのベクトルは垂直（直交）しています。'
          },
          {
            type: 'tf',
            question: '内積の計算結果はベクトルではなく、ただの数（スカラー）になる。',
            answer: 0,
            hint: '$a_1 b_1 + a_2 b_2$ の計算結果は何でしょう？',
            explanation: 'その通りです！内積は「成分同士を掛けて足す」ので、結果は1つの数（スカラー）になります。だから「スカラー積」とも呼ばれます。'
          },
          {
            type: 'mc',
            question: 'ゲームで「敵がプレイヤーを正面から見ているか」を判定するのに使うのは？',
            options: ['ベクトルの大きさ（ノルム）', '内積', '足し算', 'スカラー倍'],
            answer: 1,
            explanation: '敵の正面方向とプレイヤーへの方向の内積が正なら「正面に見えている」と判定できます。ゲームでよく使うテクニックです！'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '内積 $\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2$：成分ごとに掛けて足す → 結果は数（スカラー）',
          '角度との関係：$\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$',
          '内積の符号：正 → 同じ方向寄り、0 → 垂直、負 → 逆方向寄り',
          'ゲームで活躍：照明計算、視野判定、反射計算など至る所で使われる'
        ]
      }
    ]
  },

  // ===== Day 8: 外積 =====
  8: {
    day: 8,
    title: '外積（がいせき）',
    sections: [
      {
        type: 'lesson',
        title: '外積って何？なぜ必要なの？',
        content: `
          <p>今日は<strong>外積</strong>（がいせき、cross product）を学びます。外積は「2つの矢印に<strong>垂直な</strong>第3の矢印」を作る演算です。</p>
          <div class="note">
            <strong>ゲームでの外積の使われ方：</strong>
            <ul>
              <li><strong>ポリゴンの表裏判定：</strong>3Dモデルの面がこちらを向いているか（表か裏か）を外積で判定</li>
              <li><strong>法線ベクトル：</strong>面に垂直な矢印（法線）を計算してライティングに使う</li>
              <li><strong>回転軸の計算：</strong>2つの方向から回転軸を求める</li>
              <li><strong>面積の計算：</strong>2つのベクトルが作る平行四辺形の面積が求まる</li>
            </ul>
          </div>
          <p>内積が「数（スカラー）」を返したのに対し、外積は「新しいベクトル」を返します。外積は3次元ベクトルの特権的な演算です。</p>
        `
      },
      {
        type: 'lesson',
        title: '外積の計算方法',
        content: `
          <p>3次元ベクトル $\\vec{a} = (a_1, a_2, a_3)$、$\\vec{b} = (b_1, b_2, b_3)$ の外積は：</p>
          <div class="formula-block">
            $$\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}$$
          </div>
          <p>難しく見えますが、パターンを覚えると計算できます。</p>
          <div class="note">
            <strong>具体例で計算：</strong><br>
            $\\vec{a} = \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$（右方向）, $\\vec{b} = \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$（上方向）のとき、<br>
            $\\vec{a} \\times \\vec{b} = \\begin{pmatrix}0\\cdot0 - 0\\cdot1 \\\\ 0\\cdot0 - 1\\cdot0 \\\\ 1\\cdot1 - 0\\cdot0\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$（手前方向）<br><br>
            右と上の外積は「手前方向」になります。これが<strong>右手の法則</strong>です！
          </div>
          <div class="important">
            <strong>外積の重要な性質：</strong>
            <ul>
              <li><strong>結果は垂直：</strong>$\\vec{a} \\times \\vec{b}$ は $\\vec{a}$ にも $\\vec{b}$ にも垂直（$90°$）</li>
              <li><strong>反交換法則：</strong>$\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}$（順序を変えると符号が反転！）</li>
              <li><strong>大きさ＝面積：</strong>$|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$（平行四辺形の面積）</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: '外積と面積',
        content: `
          <p>外積の大きさ $|\\vec{a} \\times \\vec{b}|$ は、2つのベクトルが作る<strong>平行四辺形の面積</strong>に等しいです。</p>
          <div class="formula-block">
            $$|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$$
          </div>
          <p>三角形の面積はその半分：$S_{\\triangle} = \\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|$</p>
          <div class="note">
            <strong>3Dゲームでの活用例：</strong><br>
            ゲームの3Dモデルは三角形（ポリゴン）の集まりです。各ポリゴンには「表の向き」が必要で、<br>
            3頂点 $A, B, C$ から $\\vec{AB} \\times \\vec{AC}$ を計算すると面に垂直な<strong>法線ベクトル</strong>が得られます。<br>
            この法線を使って光の当たり方（ライティング）を計算しています。
          </div>
          <p>2Dの場合は「$z$ 成分だけの外積」が使えます：</p>
          <div class="formula-block">
            $$\\vec{a} \\times \\vec{b} = a_1 b_2 - a_2 b_1 \\quad \\text{（2Dの「外積」= 符号付き面積）}$$
          </div>
          <p>この値の符号が正なら「$\\vec{b}$ は $\\vec{a}$ の左側にある」、負なら「右側にある」という判定にも使えます。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'cross-product',
        instructions: 'ベクトルを動かして外積の方向と大きさを観察しましょう。2つのベクトルが平行に近いと外積が小さくなり、垂直に近いと大きくなります。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '外積 $\\vec{a} \\times \\vec{b}$ の結果はどんなもの？',
            options: ['数（スカラー）', 'ベクトル', '行列', '角度'],
            answer: 1,
            hint: '内積と外積、どちらがベクトルを返すかを思い出して',
            explanation: '外積の結果は元のベクトルに垂直な新しいベクトルです。内積が「数」を返すのに対し、外積は「ベクトル」を返します。'
          },
          {
            type: 'tf',
            question: '$\\vec{a} \\times \\vec{b}$ と $\\vec{b} \\times \\vec{a}$ は同じベクトルである。',
            answer: 1,
            hint: '外積の反交換法則を思い出して：$\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}$',
            explanation: '誤りです！$\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}$、つまり順序を変えると向きが真逆になります。外積では掛ける順番が重要です。'
          },
          {
            type: 'mc',
            question: '外積の大きさ $|\\vec{a} \\times \\vec{b}|$ が表すものは？',
            options: ['2つのベクトルの内積', '2つのベクトルが作る平行四辺形の面積', '2つのベクトルの角度', '2つのベクトルの和の大きさ'],
            answer: 1,
            explanation: '$|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$ は平行四辺形の面積です。三角形の面積はその半分になります。'
          },
          {
            type: 'mc',
            question: '3Dゲームで面の「法線ベクトル」（面に垂直な矢印）を求めるのに使う演算は？',
            options: ['内積', 'ベクトルの足し算', '外積', 'スカラー倍'],
            answer: 2,
            explanation: '法線ベクトル（面に垂直なベクトル）は、面上の2つのベクトルの外積で求まります。ライティング計算に必須の操作です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '外積 $\\vec{a} \\times \\vec{b}$：2つのベクトルに垂直な新しいベクトルを返す（結果はベクトル）',
          '反交換法則：$\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}$（順序を変えると逆向き）',
          '大きさ ＝ 平行四辺形の面積：$|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$',
          '3Dゲームで活躍：法線ベクトル計算、ライティング、ポリゴンの表裏判定'
        ]
      }
    ]
  },

  // ===== Day 9: 一次独立と基底 =====
  9: {
    day: 9,
    title: '一次独立と基底',
    sections: [
      {
        type: 'lesson',
        title: '一次結合ってどういう意味？',
        content: `
          <p>今日は「<strong>一次独立</strong>（いちじどくりつ）」と「<strong>基底</strong>（きてい）」を学びます。これらは「空間をどのベクトルで表現するか」という話です。</p>
          <p>まず<strong>一次結合</strong>（線形結合）の意味から。複数のベクトル $\\vec{v}_1, \\vec{v}_2, \\ldots$ に数を掛けて足し合わせることを一次結合といいます：</p>
          <div class="formula-block">
            $$c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\cdots + c_k\\vec{v}_k$$
          </div>
          <div class="note">
            <strong>身近な例：色の混ぜ合わせ</strong><br>
            赤色ベクトル $\\vec{r}$、青色ベクトル $\\vec{b}$、緑色ベクトル $\\vec{g}$ があるとして、<br>
            $0.5\\vec{r} + 0.3\\vec{b} + 0.2\\vec{g}$ で「赤多め、青少し、緑ちょっと」の色が作れます。<br>
            この「混ぜ合わせ」が一次結合のイメージです。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '一次独立と一次従属',
        content: `
          <p><strong>一次独立</strong>（linearly independent）とは、「どのベクトルも、残りのベクトルの組み合わせでは作れない」状態です。</p>
          <p>逆に、あるベクトルが他のベクトルの組み合わせで作れるとき、<strong>一次従属</strong>（linearly dependent）といいます。</p>
          <div class="important">
            <strong>数学的な定義：</strong><br>
            $c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\cdots + c_k\\vec{v}_k = \\vec{0}$ を満たす数 $c_1, \\ldots, c_k$ が<br>
            「全部 $0$」しかない → <strong>一次独立</strong><br>
            「全部 $0$ ではない解がある」 → <strong>一次従属</strong>
          </div>
          <div class="note">
            <strong>イメージしよう：地図の方向</strong><br>
            「東」と「北」のベクトルは一次独立。東に進んでも北には行けないし、北に進んでも東には行けない。<br>
            でも「東」「北」「北東」は一次従属。北東 ＝ 東 $\\times \\frac{1}{\\sqrt{2}}$ ＋ 北 $\\times \\frac{1}{\\sqrt{2}}$ だから、北東は東と北で作れてしまう。<br>
            → 「北東」という情報は「東・北」があれば不要＝冗長！
          </div>
        `
      },
      {
        type: 'lesson',
        title: '基底（きてい）とは何か',
        content: `
          <p><strong>基底</strong>（basis）とは、ある空間の「座標軸の最小セット」です。</p>
          <p>具体的には、2つの条件を満たすベクトルの集まりが基底です：</p>
          <ol>
            <li><strong>一次独立</strong>である（冗長なベクトルがない）</li>
            <li><strong>空間全体を張る</strong>（その空間の任意のベクトルを一次結合で表せる）</li>
          </ol>
          <div class="note">
            <strong>2次元平面の基底の例：</strong><br>
            標準基底：$\\vec{e}_1 = \\begin{pmatrix}1\\\\0\\end{pmatrix}$（右）と $\\vec{e}_2 = \\begin{pmatrix}0\\\\1\\end{pmatrix}$（上）<br>
            → 平面上のどんなベクトルも $a\\vec{e}_1 + b\\vec{e}_2$ と書ける<br><br>
            別の基底：$\\vec{u} = \\begin{pmatrix}1\\\\1\\end{pmatrix}$ と $\\vec{v} = \\begin{pmatrix}1\\\\-1\\end{pmatrix}$ でもOK<br>
            → 基底は1つではない！色々な選び方がある
          </div>
          <p>基底のベクトルの数が、その空間の<strong>次元</strong>（じげん）です。2次元平面なら基底は2本、3次元空間なら基底は3本。</p>
          <div class="important">
            <strong>ゲームとの関係：</strong>座標系を変える（Day 19の基底変換）、キャラクターのローカル座標系など、基底の考え方はゲーム開発の随所に登場します。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'basis',
        instructions: '2つのベクトルを動かして、一次独立（基底になれる）と一次従属（平行＝基底になれない）の違いを観察しましょう。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '「一次独立」の意味として正しいのはどれ？',
            options: [
              '全てのベクトルが同じ長さを持つ',
              'どのベクトルも、残りのベクトルの組み合わせでは作れない',
              '全てのベクトルが垂直に交わっている',
              'ベクトルの数が空間の次元と等しい'
            ],
            answer: 1,
            hint: '「独立」＝お互いに独立している、つまり他で代替できないということ',
            explanation: '一次独立とは「どのベクトルも、他のベクトルの足し算・定数倍の組み合わせ（一次結合）で表せない」状態です。各ベクトルが独自の情報を持っています。'
          },
          {
            type: 'tf',
            question: '2次元平面（$xy$ 平面）の基底として使えるベクトルの組は必ず $\\vec{e}_1 = (1,0)$ と $\\vec{e}_2 = (0,1)$ でなければならない。',
            answer: 1,
            hint: '基底の定義は「一次独立で空間を張ること」。特定のベクトルである必要はある？',
            explanation: '誤りです！基底は1通りではありません。例えば $(1,1)$ と $(1,-1)$ でも2次元平面の基底になります。一次独立で平面全体を張れればOK。'
          },
          {
            type: 'mc',
            question: '3次元空間の基底には最低いくつのベクトルが必要？',
            options: ['1つ', '2つ', '3つ', '4つ'],
            answer: 2,
            hint: '空間の次元＝基底のベクトルの数',
            explanation: '3次元空間の次元は3なので、基底には3本のベクトルが必要です（かつ十分）。'
          },
          {
            type: 'mc',
            question: '$(1, 0)$, $(0, 1)$, $(2, 3)$ の3つのベクトルは2次元平面で一次独立か？',
            options: ['一次独立', '一次従属（$(2,3)$ が不要）', '基底になれる', '判断できない'],
            answer: 1,
            hint: '$(2,3) = 2(1,0) + 3(0,1)$ と書けませんか？',
            explanation: '$(2, 3) = 2 \\times (1,0) + 3 \\times (0,1)$ なので、$(2,3)$ は残りの2つで作れます。よって一次従属です。2次元平面に3本のベクトルは多すぎて独立にはなれません。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '一次結合：複数のベクトルに数を掛けて足し合わせること',
          '一次独立：どのベクトルも他の組み合わせで作れない（冗長がない）',
          '基底：一次独立で空間全体を張るベクトルの最小セット',
          '次元：基底のベクトルの数（2次元なら2本、3次元なら3本）',
          '基底は1つではない。選び方は無限にある'
        ]
      }
    ]
  },

  // ===== Day 10: n次元体積関数 =====
  10: {
    day: 10,
    title: 'n次元体積関数',
    sections: [
      {
        type: 'lesson',
        title: '面積から体積へ、そしてn次元へ',
        content: `
          <p>今日は「面積や体積をベクトルで計算する」方法を学びます。これが後で学ぶ<strong>行列式</strong>の土台になります。</p>
          <div class="note">
            <strong>なぜこれを学ぶの？</strong><br>
            行列式は「行列がどれだけ面積（体積）を拡大・縮小するか」を1つの数で表します。<br>
            今日はその準備として「面積・体積をベクトルで計算する」方法を学びます。
          </div>
          <p><strong>2次元の場合：平行四辺形の面積</strong></p>
          <p>ベクトル $\\vec{a} = \\begin{pmatrix}a_1\\\\a_2\\end{pmatrix}$ と $\\vec{b} = \\begin{pmatrix}b_1\\\\b_2\\end{pmatrix}$ で作られる平行四辺形の面積は：</p>
          <div class="formula-block">
            $$S = |a_1 b_2 - a_2 b_1|$$
          </div>
          <div class="note">
            <strong>具体例：</strong><br>
            $\\vec{a} = \\begin{pmatrix}3\\\\0\\end{pmatrix}$（右に3）と $\\vec{b} = \\begin{pmatrix}0\\\\2\\end{pmatrix}$（上に2）が作る長方形の面積：<br>
            $S = |3 \\times 2 - 0 \\times 0| = |6| = 6$（縦3 × 横2 = 6 で確かめられる）<br><br>
            $\\vec{a} = \\begin{pmatrix}2\\\\1\\end{pmatrix}$ と $\\vec{b} = \\begin{pmatrix}1\\\\3\\end{pmatrix}$ の場合：<br>
            $S = |2 \\times 3 - 1 \\times 1| = |6 - 1| = 5$
          </div>
        `
      },
      {
        type: 'lesson',
        title: '符号付き面積と向き',
        content: `
          <p>絶対値を外した $a_1 b_2 - a_2 b_1$ を<strong>符号付き面積</strong>と呼びます。これが重要で、Day 8の外積と同じ値です。</p>
          <div class="formula-block">
            $$V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1$$
          </div>
          <p>この値の<strong>符号（正か負か）</strong>は「$\\vec{b}$ が $\\vec{a}$ の左右どちら側にあるか」を表します：</p>
          <div class="important">
            <ul>
              <li>正（$+$）: $\\vec{b}$ は $\\vec{a}$ の<strong>左側（反時計回り）</strong></li>
              <li>負（$-$）: $\\vec{b}$ は $\\vec{a}$ の<strong>右側（時計回り）</strong></li>
              <li>ゼロ（$0$）: 2つのベクトルが<strong>平行</strong>（面積が潰れてゼロ）</li>
            </ul>
          </div>
          <div class="note">
            <strong>この性質は行列式（Day 15）で大活躍：</strong><br>
            $V(\\vec{a}, \\vec{b}) = -V(\\vec{b}, \\vec{a})$（順序を入れ替えると符号が変わる）<br>
            この「<strong>交代性</strong>」が行列式の基本性質の1つです。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '3次元の体積：平行六面体',
        content: `
          <p>3つのベクトルが作る<strong>平行六面体</strong>（平行四辺形を3Dに拡張したもの）の体積は：</p>
          <div class="formula-block">
            $$V(\\vec{a}, \\vec{b}, \\vec{c}) = a_1(b_2 c_3 - b_3 c_2) - a_2(b_1 c_3 - b_3 c_1) + a_3(b_1 c_2 - b_2 c_1)$$
          </div>
          <p>これはちょうど $3 \\times 3$ 行列式の展開式と同じです！つまり<strong>行列式 ＝ 体積を計算する道具</strong>なのです。</p>
          <div class="note">
            <strong>直感的なイメージ：</strong><br>
            正方体（$1 \\times 1 \\times 1$）のベクトルは $\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$, $\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$, $\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$<br>
            体積 ＝ $1$（当然！）<br><br>
            これを2倍に引き伸ばした直方体のベクトルは $\\begin{pmatrix}2\\\\0\\\\0\\end{pmatrix}$, $\\begin{pmatrix}0\\\\2\\\\0\\end{pmatrix}$, $\\begin{pmatrix}0\\\\0\\\\2\\end{pmatrix}$<br>
            体積 ＝ $8$（$= 2^3$）
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'vector-ops',
        instructions: '2つのベクトルを動かして、平行四辺形の面積（$= |a_1 b_2 - a_2 b_1|$）がどう変わるか観察しましょう。平行に近づくと面積が0に近づきます。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'numeric',
            question: '$\\vec{a} = \\begin{pmatrix}4\\\\0\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}0\\\\3\\end{pmatrix}$ が作る平行四辺形の面積は？',
            answer: 12,
            tolerance: 0.01,
            hint: '面積 $= |a_1 b_2 - a_2 b_1| = |4 \\times 3 - 0 \\times 0|$',
            explanation: '$S = |4 \\times 3 - 0 \\times 0| = |12| = 12$。底辺4、高さ3の長方形なので $4 \\times 3 = 12$ と確認できますね！'
          },
          {
            type: 'mc',
            question: '$V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1 = 0$ のとき、$\\vec{a}$ と $\\vec{b}$ の関係は？',
            options: ['直角', '平行（同じ方向or逆方向）', '逆方向', '長さが等しい'],
            answer: 1,
            hint: '面積が0になるのはどんなとき？',
            explanation: '面積が0になるのは平行四辺形が「潰れた」とき、つまり2つのベクトルが平行なときです。'
          },
          {
            type: 'tf',
            question: '$V(\\vec{a}, \\vec{b}) = -V(\\vec{b}, \\vec{a})$ が成り立つ。',
            answer: 0,
            hint: '実際に計算してみよう：$a_1 b_2 - a_2 b_1$ と $b_1 a_2 - b_2 a_1$ を比較',
            explanation: 'その通りです！$V(\\vec{b}, \\vec{a}) = b_1 a_2 - b_2 a_1 = -(a_1 b_2 - a_2 b_1) = -V(\\vec{a}, \\vec{b})$ です。順序を変えると符号が変わる（交代性）。'
          },
          {
            type: 'numeric',
            question: '$\\vec{a} = \\begin{pmatrix}2\\\\1\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}0\\\\3\\end{pmatrix}$ が作る平行四辺形の面積は？',
            answer: 6,
            tolerance: 0.01,
            hint: '$|a_1 b_2 - a_2 b_1| = |2 \\times 3 - 1 \\times 0|$',
            explanation: '$S = |2 \\times 3 - 1 \\times 0| = |6 - 0| = 6$'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '2次元：$V(\\vec{a}, \\vec{b}) = a_1 b_2 - a_2 b_1$（符号付き面積、$= $ 外積の $z$ 成分）',
          '符号の意味：正→反時計回り、負→時計回り、0→平行（面積ゼロ）',
          '順序を変えると符号反転：$V(\\vec{a}, \\vec{b}) = -V(\\vec{b}, \\vec{a})$（交代性）',
          '3次元に拡張すると平行六面体の体積になり、行列式と一致する',
          '行列式とは「ベクトルが作る体積を測る関数」という見方ができる（Day 15で詳しく）'
        ]
      }
    ]
  },

  // ===== Day 11: 部分空間 =====
  11: {
    day: 11,
    title: '部分空間',
    sections: [
      {
        type: 'lesson',
        title: '部分空間ってどんなもの？',
        content: `
          <p><strong>部分空間</strong>（ぶぶんくうかん、subspace）とは、より大きな空間の中にある「小さな空間」のことです。</p>
          <div class="note">
            <strong>身近なイメージ：「街の中の公園」</strong><br>
            街（3次元空間）の中に、公園（2次元平面）があります。公園の中で動き回る限り、公園から外に出ません。<br>
            部分空間とは「ベクトルの足し算やスカラー倍をしても、その集合の外に出ない」という性質を持つ集合です。
          </div>
          <p>部分空間の条件は次の2つです：</p>
          <ol>
            <li><strong>足し算で閉じている：</strong>部分空間内の2つのベクトルを足しても、まだ部分空間内にある</li>
            <li><strong>スカラー倍で閉じている：</strong>部分空間内のベクトルをどんな数で掛けても、まだ部分空間内にある</li>
          </ol>
          <div class="important">
            <strong>自動的に成り立つこと：</strong>これらの条件から、部分空間は必ず<strong>ゼロベクトルを含む</strong>ことがわかります。（$0$ 倍するとゼロベクトルになるので）
          </div>
        `
      },
      {
        type: 'lesson',
        title: '部分空間の例と反例',
        content: `
          <p><strong>部分空間の例（3次元空間 $\\mathbb{R}^3$ の中で）：</strong></p>
          <ul>
            <li>原点を通る<strong>平面</strong>（例：$z = 0$ という $xy$ 平面）→ 平面内のベクトルを足しても、定数倍しても、平面内に収まる</li>
            <li>原点を通る<strong>直線</strong>（例：$x$ 軸）→ $x$ 軸上のベクトルは何倍しても $x$ 軸上</li>
            <li>$\\{\\vec{0}\\}$（ゼロベクトルだけ）→ 最小の部分空間</li>
            <li>$\\mathbb{R}^3$ 全体 → 最大の部分空間</li>
          </ul>
          <div class="important">
            <strong>部分空間でないもの：</strong><br>
            「$z = 1$ という平面」（原点を通らない！）→ 部分空間でない<br>
            なぜなら、$z = 1$ 上のベクトルを2倍すると $z = 2$ になってしまい、集合の外に出てしまうから。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '張る空間（スパン）と行列の列空間',
        content: `
          <p>ベクトルの集合 $\\{\\vec{v}_1, \\vec{v}_2, \\ldots\\}$ の全ての一次結合を集めたものを<strong>スパン（span）</strong>または<strong>生成空間</strong>といいます。</p>
          <div class="formula-block">
            $$\\mathrm{span}\\{\\vec{v}_1, \\vec{v}_2\\} = \\{c_1\\vec{v}_1 + c_2\\vec{v}_2 \\mid c_1, c_2 \\in \\mathbb{R}\\}$$
          </div>
          <p>スパンは常に部分空間になります。</p>
          <div class="note">
            <strong>ゲームとの関係：行列の「列空間」</strong><br>
            行列 $A$ の各列をベクトルとみなすと、それらのスパンが<strong>列空間</strong>（column space）です。<br>
            連立方程式 $A\\vec{x} = \\vec{b}$ が解を持つ ⟺ $\\vec{b}$ が $A$ の列空間に含まれる<br>
            → 「目標点に到達できるか？」という問いが線形代数で解けます。
          </div>
          <p>また、行列 $A$ による変換で $\\vec{0}$ に送られるベクトルの集合を<strong>核（カーネル）</strong>または<strong>零空間</strong>といいます。これも部分空間です。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'vector-ops',
        instructions: '2つのベクトルの一次結合（スパン）を観察しましょう。2つのベクトルが平行でないときは平面全体を張り、平行なときは1本の直線しか張りません。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '集合 $W = \\{\\vec{0}\\}$（ゼロベクトルだけ）は $\\mathbb{R}^2$ の部分空間か？',
            options: ['部分空間である', '部分空間でない（ゼロベクトルを含まないから）', '部分空間でない（閉じていないから）', '部分空間でない（次元が違うから）'],
            answer: 0,
            hint: '$\\vec{0} + \\vec{0} = ?$ と $c \\cdot \\vec{0} = ?$ を考えてみよう',
            explanation: '$\\vec{0} + \\vec{0} = \\vec{0}$ （足し算で閉じている）、$c \\cdot \\vec{0} = \\vec{0}$（スカラー倍で閉じている）なので、$\\{\\vec{0}\\}$ は部分空間です（最小の部分空間）。'
          },
          {
            type: 'tf',
            question: '「$xy$ 平面（$z = 0$）」は $\\mathbb{R}^3$ の部分空間である。',
            answer: 0,
            hint: '$z = 0$ 平面上の2つのベクトルを足したら？スカラー倍したら？',
            explanation: 'その通りです！$z = 0$ の平面上のベクトルは足しても（$z$ 成分は $0+0=0$）、スカラー倍しても（$c \\times 0 = 0$）、$z = 0$ のままです。条件を両方満たすので部分空間です。'
          },
          {
            type: 'tf',
            question: '「$z = 1$ という平面」（$xy$ 平面を $z$ 方向に1つ動かしたもの）は $\\mathbb{R}^3$ の部分空間である。',
            answer: 1,
            hint: '$z = 1$ 上の2つのベクトルを足したら $z$ 成分はどうなる？',
            explanation: '誤りです！$z = 1$ の平面上のベクトル $\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$ と $\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}$ を足すと $\\begin{pmatrix}1\\\\1\\\\2\\end{pmatrix}$（$z = 2$）となり、外に出てしまいます。また、ゼロベクトルを含みません。'
          },
          {
            type: 'mc',
            question: '$\\mathrm{span}\\{\\vec{v}_1, \\vec{v}_2\\}$ が表すものは？',
            options: ['$\\vec{v}_1$ と $\\vec{v}_2$ の足し算だけ', '$\\vec{v}_1$ と $\\vec{v}_2$ の全ての一次結合の集合', '$\\vec{v}_1$ と $\\vec{v}_2$ の内積', '$\\vec{v}_1$ と $\\vec{v}_2$ の外積'],
            answer: 1,
            explanation: 'スパン（span）は「$c_1\\vec{v}_1 + c_2\\vec{v}_2$ という形の全てのベクトルの集まり」です。どんな係数でも使えるので、2つのベクトルが張る平面（や直線）全体になります。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '部分空間：「足し算とスカラー倍で外に出ない」集合。必ずゼロベクトルを含む',
          '例：原点を通る平面・直線、ゼロベクトルのみ、空間全体',
          '原点を通らない平面は部分空間でない（条件を満たさない）',
          'スパン：ベクトルの全ての一次結合の集まり。常に部分空間になる',
          '行列の列空間・零空間（カーネル）も部分空間（Day 17で詳しく）'
        ]
      }
    ]
  }

};

export default days;
