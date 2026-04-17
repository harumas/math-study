// ===== Unit 5: 3D回転 (Days 26-30) =====
// Based on SEGA「基礎線形代数講座」Lectures 7-8

const days = {

  // ===== Day 26: 3D回転行列 =====
  26: {
    day: 26,
    title: '3D回転行列',
    sections: [
      {
        type: 'lesson',
        title: '2D回転の復習 ─ 3Dへの準備',
        content: `
<p>Day 3・Day 18 で学んだ2D回転行列を思い出しましょう。点 $(x, y)$ を角度 $\\theta$ だけ反時計回りに回転すると：</p>
$$R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{pmatrix}$$

<p>この行列の性質：</p>
<ul>
  <li>$R^T R = E$（直交行列）</li>
  <li>$\\det(R) = 1$（面積が変わらない）</li>
  <li>$R(-\\theta) = R^{-1}(\\theta)$（逆回転）</li>
  <li><strong>2D回転は可換</strong>：$R(\\alpha)R(\\beta) = R(\\beta)R(\\alpha) = R(\\alpha + \\beta)$</li>
</ul>

<div class="important">
<p><strong>2Dと3Dの大きな違い：</strong><br>
2Dでは「時計回り or 反時計回り」の1種類しかありませんが、3Dでは「$X$ 軸まわり」「$Y$ 軸まわり」「$Z$ 軸まわり」など複数の軸での回転があります。<br>
そして3D回転は<strong>非可換</strong>です。「右に90°向いてから上を向く」と「上を向いてから右に90°向く」は結果が違います！</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '3D基本回転行列',
        content: `
<p>3次元では各座標軸まわりの回転行列が定義されます：</p>

<p><strong>$X$ 軸まわりの回転</strong>（ピッチ：上下に首を振る）：</p>
$$R_x(\\theta) = \\begin{pmatrix}1&0&0\\\\0&\\cos\\theta&-\\sin\\theta\\\\0&\\sin\\theta&\\cos\\theta\\end{pmatrix}$$

<p><strong>$Y$ 軸まわりの回転</strong>（ヨー：左右に首を振る）：</p>
$$R_y(\\theta) = \\begin{pmatrix}\\cos\\theta&0&\\sin\\theta\\\\0&1&0\\\\-\\sin\\theta&0&\\cos\\theta\\end{pmatrix}$$

<p><strong>$Z$ 軸まわりの回転</strong>（ロール：体を傾ける）：</p>
$$R_z(\\theta) = \\begin{pmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{pmatrix}$$

<div class="note">
<p><strong>パターンの見方：</strong><br>
回転軸の行と列は単位行列と同じ（$1$, 他は $0$）になっています。それ以外の $2\\times2$ 部分が2D回転行列の形になっています。</p>
<p>$R_y$ の $\\sin\\theta$ の位置が他と逆なのは、右手座標系（指を $X$ から $Y$ に向けると親指が $Z$）の規則に合わせているためです。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '能動変換と受動変換（カメラと物体）',
        content: `
<p>ゲームで「カメラを右に動かす」と「世界全体を左に動かす」は見た目が同じですよね。これが能動変換と受動変換の違いです。</p>

<div class="important">
<p><strong>能動変換（Active）：</strong>座標系は固定したまま、物体（ベクトル）を動かす。「キャラクターを右に向かせる」</p>
<p><strong>受動変換（Passive）：</strong>物体は動かず、座標系（カメラ）を動かす。「カメラを左に動かす」</p>
</div>

<p>数学的には、能動変換の行列 $R$ に対して、同じ視覚的結果を得る受動変換の行列は $R^T = R^{-1}$ です（転置するだけ！）。</p>

<p><strong>ゲームでの対応：</strong></p>
<ul>
  <li>Model行列 → 能動変換（オブジェクトを動かす）</li>
  <li>View行列 → 受動変換（カメラを動かす = その逆変換をかける）</li>
</ul>

<p>$R^T$ が逆行列になるのは、直交行列の性質 $R^T R = E$ から自然に来ています。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '2D回転行列を試してみましょう。a₁₁=a₂₂=cosθ, a₁₂=-sinθ, a₂₁=sinθ と設定してみてください。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$R_y(\\theta)$ の $\\sin\\theta$ の位置が $R_x, R_z$ と異なる理由は？',
            options: ['計算ミス', '右手系で巡回順序を取るため', '$y$ 軸が特別だから', '物理法則の制約'],
            answer: 1,
            explanation: '右手座標系の規則（$X \\to Y \\to Z \\to X$ の巡回）に合わせるため、$R_y$ だけ $\\sin\\theta$ の符号が逆になります。'
          },
          {
            type: 'tf',
            question: '3D回転は一般に可換である（順序を入れ替えても結果が同じ）',
            answer: 1,
            explanation: '3D回転は非可換です！$R_x R_y \\neq R_y R_x$ が一般に成り立ちます。2D回転は可換ですが3Dは違います。'
          },
          {
            type: 'mc',
            question: '能動変換で物体を $\\theta$ 回転する行列 $R$ に対し、受動変換で同じ結果を得る行列は？',
            options: ['$R$', '$R^T$', '$R^2$', '$2R$'],
            answer: 1,
            explanation: '受動変換（座標系の回転）は能動変換の逆。直交行列なので $R^{-1} = R^T$（転置するだけ）。'
          },
          {
            type: 'mc',
            question: '回転行列が満たす2つの条件は？',
            options: ['$R^T R = E$ かつ $\\det R = 1$', '$R^T R = E$ かつ $\\det R = -1$', '$R^2 = E$', '$R + R^T = E$'],
            answer: 0,
            explanation: '回転行列は直交行列（$R^T R = E$）で、さらに $\\det R = 1$（向きを保存する変換）を満たします。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '3D基本回転行列 $R_x, R_y, R_z$：各軸まわりの回転。$R_y$ は $\\sin\\theta$ の符号に注意',
          '回転行列：直交行列 $R^T R = E$、$\\det R = 1$、$R^{-1} = R^T$',
          '能動変換（物体を動かす）vs 受動変換（座標系を動かす）：互いに転置の関係',
          '3D回転は非可換：$R_x R_y \\neq R_y R_x$（2D回転は可換）'
        ]
      }
    ]
  },

  // ===== Day 27: オイラー角とジンバルロック =====
  27: {
    day: 27,
    title: 'オイラー角とジンバルロック',
    sections: [
      {
        type: 'lesson',
        title: 'オイラー角 ─ 直感的な回転の表し方',
        content: `
<p>飛行機を操縦するとき「右に30°旋回してから5°上昇する」と言いますよね。3D回転をこのように「3つの角度」で表す方法が<strong>オイラー角</strong>です。</p>

<div class="note">
<p><strong>Tait-Bryan角（ゲーム開発で最もよく使われる規約）：</strong></p>
<ul>
  <li><strong>Yaw（ヨー）$\\psi$</strong>：$Y$ 軸まわりの回転（左右に首を振る）</li>
  <li><strong>Pitch（ピッチ）$\\theta$</strong>：$X$ 軸まわりの回転（上下に首を振る）</li>
  <li><strong>Roll（ロール）$\\phi$</strong>：$Z$ 軸まわりの回転（体を傾ける）</li>
</ul>
$$R = R_y(\\psi) \\cdot R_x(\\theta) \\cdot R_z(\\phi)$$
</div>

<p>オイラー角の利点：</p>
<ul>
  <li>人間が直感的に理解しやすい（「右に30°向いて、上に15°向く」）</li>
  <li>3つのパラメータで表現できる（最小限）</li>
  <li>UnityのインスペクタなどゲームエンジンのUIで表示される</li>
</ul>

<p>しかし、オイラー角には致命的な欠点があります…</p>
`
      },
      {
        type: 'lesson',
        title: 'ジンバルロック ─ 自由度が消える！',
        content: `
<p>ジンバル（gimbal）は飛行機の姿勢を測るジャイロスコープの軸のことです。</p>

<div class="important">
<p><strong>ジンバルロック：</strong>2番目の回転角（Pitchなら $\\theta$）が特定の値（Tait-Bryan規約では $\\pm 90°$）になると、1番目と3番目の回転軸が<strong>同じ方向に重なって</strong>しまい、一方向への自由な回転ができなくなる現象。</p>
</div>

<p><strong>具体的に何が起きるか：</strong><br>
Pitchが $90°$（真上を向いた状態）のとき：</p>
$$R_x(90°) = \\begin{pmatrix}1&0&0\\\\0&0&-1\\\\0&1&0\\end{pmatrix}$$

<p>これを代入すると、Yaw（$\\psi$）とRoll（$\\phi$）の組み合わせが $\\psi + \\phi$ という形にまとまってしまいます。つまり $\\psi$ と $\\phi$ を別々に変えても意味がなく、「横方向への傾き」という1つの自由度しかなくなります。</p>

<p><strong>身近な例：</strong>カメラで真上や真下を撮影しようとしたとき、操作が思うようにいかなくなる現象がこれです。</p>
`
      },
      {
        type: 'lesson',
        title: 'なぜ避けられない？そして解決策',
        content: `
<p><strong>根本的な理由：</strong><br>
トポロジー（位相幾何学）という数学の分野の定理により、3D回転群 $\\text{SO}(3)$ を3つのパラメータで特異点なしに表現することは<strong>数学的に不可能</strong>であることが証明されています。</p>

<p>オイラー角をどのように定義し直しても、必ずジンバルロックが起きる状況が存在します。これは計算ミスでも実装の問題でもなく、数学的な限界です。</p>

<p><strong>実際の事例：</strong><br>
アポロ11号の月面着陸（1969年）でも、ジンバルロックを避けるためパイロットは特定の姿勢を取らないよう訓練されました。</p>

<div class="note">
<p><strong>解決策の比較：</strong></p>
<table>
  <tr><th>表現方法</th><th>パラメータ数</th><th>ジンバルロック</th><th>主な用途</th></tr>
  <tr><td>オイラー角</td><td>3</td><td>あり</td><td>UI表示</td></tr>
  <tr><td>回転行列</td><td>9</td><td>なし</td><td>計算・変換</td></tr>
  <tr><td>クォータニオン</td><td>4</td><td>なし</td><td>内部管理・補間</td></tr>
</table>
</div>

<p>Unity も Unreal Engine も、内部ではクォータニオンで姿勢を管理しています。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '回転行列を設定して回転を確認しましょう。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'ジンバルロックが発生する根本的な原因は？',
            options: ['計算の丸め誤差', '3パラメータでSO(3)を特異点なしにパラメータ化できないこと', '行列の非可換性', 'コンピュータの精度不足'],
            answer: 1,
            explanation: 'トポロジー（位相幾何学）の定理により、3D回転群を3つの角度で特異点なしに覆うことは数学的に不可能です。'
          },
          {
            type: 'mc',
            question: 'ゲームエンジン（Unity, Unreal）が内部的に姿勢管理に使う表現は？',
            options: ['オイラー角', '回転行列', 'クォータニオン', '回転ベクトル'],
            answer: 2,
            explanation: 'クォータニオンは4パラメータで特異点がなく、補間も滑らかなためゲームエンジンの標準です。UIではオイラー角で表示しています。'
          },
          {
            type: 'tf',
            question: 'Tait-Bryan角のジンバルロックはPitchが ±90° のとき発生する',
            answer: 0,
            explanation: '正しいです。Pitch（2番目の回転）が $\\pm 90°$ になると、YawとRollの回転軸が重なりジンバルロックが起きます。'
          },
          {
            type: 'mc',
            question: 'Tait-Bryan角のYaw・Pitch・Rollはそれぞれどの軸まわりの回転？',
            options: ['X-Y-Z軸', 'Y-X-Z軸', 'Z-Y-X軸', 'Z-X-Y軸'],
            answer: 1,
            explanation: 'Yaw = Y軸（左右旋回）、Pitch = X軸（上下）、Roll = Z軸（傾き）なので Y-X-Z です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'オイラー角：Yaw・Pitch・Rollの3角度で3D回転を表現。直感的でUIに使われる',
          'ジンバルロック：Pitch ± 90° で1自由度を失う致命的問題',
          'トポロジー的に3パラメータでの特異点なし表現は数学的に不可能',
          '解決策：クォータニオン（4パラメータ・特異点なし・補間が滑らか）'
        ]
      }
    ]
  },

  // ===== Day 28: 回転ベクトルとロドリゲスの公式 =====
  28: {
    day: 28,
    title: '回転ベクトルとロドリゲスの公式',
    sections: [
      {
        type: 'lesson',
        title: '軸角度表現 ─ 「この軸まわりにこの角度」',
        content: `
<p>Day 24 のオイラーの回転定理から、任意の3D回転は「1本の軸まわりの1つの角度の回転」で表現できます。これを<strong>軸角度表現</strong>といいます。</p>

$$\\text{回転} = \\left(\\underbrace{\\hat{n}}_{\\text{単位回転軸}}, \\; \\underbrace{\\theta}_{\\text{回転角}}\\right)$$

<p>さらに、軸と角度を1つのベクトルにまとめることができます：</p>
$$\\vec{\\omega} = \\theta \\hat{n}$$

<p>このベクトル $\\vec{\\omega}$ を<strong>回転ベクトル</strong>といいます。</p>
<ul>
  <li>方向 → 回転軸の向き</li>
  <li>大きさ → 回転角 $\\theta$</li>
</ul>

<div class="note">
<p>物理で学ぶ<strong>角速度ベクトル</strong>（回転している剛体の速度を表すベクトル）も同じ構造です。回転ベクトルは物理的に自然な表現なんですね。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: 'ロドリゲスの回転公式',
        content: `
<p>単位ベクトル $\\hat{n}$ まわりに角度 $\\theta$ 回転する行列 $R$ の公式が<strong>ロドリゲスの回転公式</strong>です。</p>

<p>まず「歪対称行列」（skew-symmetric matrix）を定義します。ベクトル $\\hat{n} = (n_1, n_2, n_3)^T$ に対して：</p>
$$[\\hat{n}]_\\times = \\begin{pmatrix}0&-n_3&n_2\\\\n_3&0&-n_1\\\\-n_2&n_1&0\\end{pmatrix}$$

<p>この行列は $[\\hat{n}]_\\times \\vec{v} = \\hat{n} \\times \\vec{v}$（外積！）という性質を持ちます。外積を行列の掛け算で表現できるのが便利なポイントです。</p>

<p>この行列を使うとロドリゲスの公式が書けます：</p>
<div class="formula-block">
$$R = E + \\sin\\theta \\cdot [\\hat{n}]_\\times + (1 - \\cos\\theta) \\cdot [\\hat{n}]_\\times^2$$
</div>

<p>各項の意味：</p>
<ul>
  <li>$E$：何もしない（元のベクトルをそのまま保つ）</li>
  <li>$\\sin\\theta \\cdot [\\hat{n}]_\\times$：回転軸に垂直な面内での「横方向」への変位</li>
  <li>$(1-\\cos\\theta) \\cdot [\\hat{n}]_\\times^2$：「奥方向」への補正</li>
</ul>
`
      },
      {
        type: 'lesson',
        title: '行列指数関数との関係',
        content: `
<p>ロドリゲスの公式には実は深い構造があります。</p>

<p>Day 2 で学んだ $e^x$ のテイラー展開を覚えていますか？</p>
$$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$$

<p>行列に対しても同じように定義できます（行列指数関数）：</p>
$$e^A = E + A + \\frac{A^2}{2!} + \\frac{A^3}{3!} + \\cdots$$

<p>この式に $A = \\theta [\\hat{n}]_\\times$ を代入してまとめると（$[\\hat{n}]_\\times^3 = -[\\hat{n}]_\\times$ という性質を使う）、なんとロドリゲスの公式になります：</p>
$$R = e^{\\theta [\\hat{n}]_\\times} = E + \\sin\\theta \\cdot [\\hat{n}]_\\times + (1-\\cos\\theta) \\cdot [\\hat{n}]_\\times^2$$

<div class="note">
<p>これは「歪対称行列の指数写像が回転行列になる」という深い関係を示しています。歪対称行列の集合（リー代数）と回転行列の集合（リー群）を結ぶ重要な対応です。</p>
<p>Day 4 で学んだ $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ のベクトル版とも言えます。</p>
</div>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '回転行列を設定して変換を確認しましょう。例えば45°回転なら cos45°≈0.707 を使います。',
        config: { width: 600, height: 400, initialMatrix: [[0.707, -0.707], [0.707, 0.707]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '歪対称行列 $[\\hat{n}]_\\times$ が表現するのは？',
            options: ['内積演算', '外積演算 $\\hat{n} \\times \\cdot$', '射影演算', '行列式計算'],
            answer: 1,
            explanation: '$[\\hat{n}]_\\times \\vec{v} = \\hat{n} \\times \\vec{v}$ で、外積を行列積として表現できます。'
          },
          {
            type: 'mc',
            question: 'ロドリゲスの公式を行列指数関数で表すと？',
            options: ['$R = \\ln(\\theta[\\hat{n}]_\\times)$', '$R = e^{\\theta[\\hat{n}]_\\times}$', '$R = (\\theta[\\hat{n}]_\\times)^e$', '$R = E + \\theta[\\hat{n}]_\\times$'],
            answer: 1,
            explanation: 'ロドリゲスの公式は行列指数関数 $e^{\\theta [\\hat{n}]_\\times}$ のテイラー展開を $\\sin, \\cos$ でまとめたものです。'
          },
          {
            type: 'tf',
            question: '歪対称行列 $\\Omega$ は $\\Omega^T = -\\Omega$ を満たす',
            answer: 0,
            explanation: '正しいです！歪対称行列（交代行列）の定義で、対角成分は $0$、転置すると全成分の符号が反転します。'
          },
          {
            type: 'numeric',
            question: '$Z$ 軸 $\\hat{n} = (0, 0, 1)^T$ まわりに $90°$ 回転。$R$ の $(1,2)$ 成分（1行2列）は？',
            answer: -1,
            tolerance: 0.01,
            hint: '$R_z(90°)$ を計算してみよう。$(1,2)$ 成分は $-\\sin 90°$',
            explanation: '$R_z(90°) = \\begin{pmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$ の $(1,2)$ 成分は $-\\sin 90° = -1$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '軸角度表現：単位軸 $\\hat{n}$ と角度 $\\theta$ で回転を表す。回転ベクトル $\\vec{\\omega} = \\theta\\hat{n}$',
          '歪対称行列 $[\\hat{n}]_\\times$：外積 $\\hat{n} \\times \\vec{v}$ を行列積として表現',
          'ロドリゲスの公式：$R = E + \\sin\\theta [\\hat{n}]_\\times + (1-\\cos\\theta) [\\hat{n}]_\\times^2$',
          '行列指数関数：$R = e^{\\theta [\\hat{n}]_\\times}$（$e^{i\\theta}$ のベクトル版）'
        ]
      }
    ]
  },

  // ===== Day 29: クォータニオン I =====
  29: {
    day: 29,
    title: 'クォータニオン I',
    sections: [
      {
        type: 'lesson',
        title: 'ハミルトンの発見 ─ 「3Dの複素数」を求めて',
        content: `
<p>Day 4 で学んだように、複素数の掛け算は2D平面での回転を表します。$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ でしたね。</p>

<p>19世紀の数学者<strong>ウィリアム・ローワン・ハミルトン</strong>は「ならば3Dにも同じような数があるはずだ」と考え、10年以上にわたって「3次元の複素数」を探し続けました。</p>

<p><strong>問題：</strong>$(a + bi + cj)$ という3成分の数を作ると、$ij$ をどう定義しても「割り算ができる」「結合法則が成り立つ」という2つの条件を同時に満たせないことが判明しました。</p>

<div class="important">
<p><strong>転換点：ハミルトンの「アハ！」の瞬間（1843年）</strong><br>
ある日の散歩中に突然気づきました：「3次元ではなく<strong>4次元</strong>に拡張すればいい！」</p>
<p>$i^2 = j^2 = k^2 = ijk = -1$</p>
<p>この式を橋の石に刻んだという有名なエピソードがあります（ブルーム橋、ダブリン）。こうして<strong>クォータニオン</strong>（四元数）が誕生しました。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: 'クォータニオンの定義と演算',
        content: `
<p>クォータニオン（quaternion）は4つの成分を持つ数です：</p>
$$q = w + xi + yj + zk = (w, \\vec{v}) \\ \\text{ここで } \\vec{v} = (x, y, z)$$

<p>$w$ を<strong>スカラー部</strong>、$\\vec{v} = (x, y, z)$ を<strong>ベクトル部</strong>といいます。</p>

<p><strong>基本の積の規則（$i, j, k$ の掛け算表）：</strong></p>
$$i^2 = j^2 = k^2 = -1 \\quad ij = k, \\; jk = i, \\; ki = j$$
$$ji = -k, \\; kj = -i, \\; ik = -j$$
<p>（順序を逆にすると符号が反転！→ 非可換）</p>

<p><strong>一般のクォータニオンの積：</strong> $q_1 = (w_1, \\vec{v}_1)$, $q_2 = (w_2, \\vec{v}_2)$ のとき</p>
$$q_1 q_2 = (w_1 w_2 - \\vec{v}_1 \\cdot \\vec{v}_2, \\ w_1\\vec{v}_2 + w_2\\vec{v}_1 + \\vec{v}_1 \\times \\vec{v}_2)$$
<p>スカラー部に内積、ベクトル部に外積が出てきます！</p>

<p><strong>共役・ノルム・逆元：</strong></p>
$$q^* = (w, -\\vec{v}) \\quad |q| = \\sqrt{w^2 + x^2 + y^2 + z^2} \\quad q^{-1} = \\frac{q^*}{|q|^2}$$
<p>$|q| = 1$（単位クォータニオン）のとき $q^{-1} = q^*$ です。</p>
`
      },
      {
        type: 'lesson',
        title: '回転を表す単位クォータニオン',
        content: `
<p>$|q| = 1$ を満たす<strong>単位クォータニオン</strong>が3D回転を表します。</p>

<p>軸 $\\hat{n}$、角度 $\\theta$ の回転を表すクォータニオンは：</p>
$$q = \\left(\\cos\\frac{\\theta}{2}, \\ \\sin\\frac{\\theta}{2} \\cdot \\hat{n}\\right)$$

<div class="note">
<p><strong>なぜ $\\theta/2$？</strong><br>
回転の公式（Day 30 で学ぶ）では $q\\vec{v}q^*$ という「両側から挟む」操作をします。このため、$q$ が角度を「半分ずつ」使います。合計で $\\theta/2 + \\theta/2 = \\theta$ になるわけです。</p>
</div>

<p><strong>具体例：</strong>$Z$ 軸まわりに $90°$ 回転するクォータニオン：</p>
$$q = \\left(\\cos 45°, \\ \\sin 45° \\cdot (0, 0, 1)\\right) = \\left(\\frac{\\sqrt{2}}{2}, \\ 0, \\ 0, \\ \\frac{\\sqrt{2}}{2}\\right)$$

<div class="note">
<p><strong>複素数との対比：</strong><br>
複素数（2D）：$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$（1つの虚数単位）<br>
クォータニオン（3D）：$(\\cos\\frac{\\theta}{2}, \\ \\sin\\frac{\\theta}{2}\\hat{n})$（3つの虚数単位 $i, j, k$）<br>
どちらも「回転を数で表す」という同じ思想です。</p>
</div>
`
      },
      {
        type: 'visualization',
        vizType: 'unit-circle',
        instructions: '単位円上の複素数が2D回転を表すように、単位クォータニオンが3D回転を表します。ここでは複素数の回転を復習しましょう。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'クォータニオンの基本関係式 $i^2 = j^2 = k^2 = ijk$ の値は？',
            options: ['$1$', '$0$', '$-1$', '$i$'],
            answer: 2,
            explanation: 'ハミルトンが橋に刻んだ基本関係式は $i^2 = j^2 = k^2 = ijk = -1$ です。'
          },
          {
            type: 'tf',
            question: 'クォータニオンの積は可換である（$q_1 q_2 = q_2 q_1$）',
            answer: 1,
            explanation: '外積の項 $\\vec{v}_1 \\times \\vec{v}_2$ があるため一般に非可換です。$ij = k$ だが $ji = -k$ のように符号が反転します。'
          },
          {
            type: 'mc',
            question: '単位クォータニオン $q$ の逆元 $q^{-1}$ は？',
            options: ['$q$', '$-q$', '$q^*$（共役）', '$q^2$'],
            answer: 2,
            explanation: '$|q| = 1$ のとき $q^{-1} = q^* / |q|^2 = q^*$（共役）です。共役は $\\vec{v}$ の符号を反転するだけです。'
          },
          {
            type: 'mc',
            question: '軸 $\\hat{n}$、角度 $\\theta$ の回転クォータニオンのスカラー部は？',
            options: ['$\\cos\\theta$', '$\\cos(\\theta/2)$', '$\\sin\\theta$', '$\\theta$'],
            answer: 1,
            explanation: '回転クォータニオンは $(\\cos(\\theta/2), \\sin(\\theta/2)\\hat{n})$ です。半角 $\\theta/2$ を使うことに注意。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'クォータニオン：$q = w + xi + yj + zk$、ハミルトンが1843年に発見',
          '基本関係式：$i^2 = j^2 = k^2 = ijk = -1$、乗法は非可換',
          '積の公式：スカラー部に内積、ベクトル部に外積が登場',
          '単位クォータニオン（$|q|=1$）：$q^{-1} = q^*$',
          '回転の表現：$q = (\\cos\\frac{\\theta}{2}, \\ \\sin\\frac{\\theta}{2}\\hat{n})$（半角に注意！）'
        ]
      }
    ]
  },

  // ===== Day 30: クォータニオン II：回転とSLERP =====
  30: {
    day: 30,
    title: 'クォータニオン II：回転とSLERP',
    sections: [
      {
        type: 'lesson',
        title: 'クォータニオンで回転する公式',
        content: `
<p>3Dベクトル $\\vec{v}$ をクォータニオン $q$ で表した回転に従って動かすには：</p>

<div class="formula-block">
$$\\vec{v}' = q\\vec{v}q^* = q\\vec{v}q^{-1}$$
</div>

<p>ここで $\\vec{v}$ は「スカラー部 $0$、ベクトル部が $\\vec{v}$」という純虚クォータニオン $(0, \\vec{v})$ として扱います。</p>

<p><strong>なぜ両側から挟む形？</strong></p>
<ul>
  <li>$q\\vec{v}$ だけでは結果のスカラー部が $0$ にならない（純虚クォータニオンにならない）</li>
  <li>右から $q^*$ を掛けることでスカラー部がキャンセルされ、純粋な3Dベクトルが得られる</li>
  <li>この「両側から挟む」操作が半角 $\\theta/2$ を使う理由でもある</li>
</ul>

<p><strong>回転の合成：</strong><br>
「まず $q_1$ で回転してから $q_2$ で回転する」合成回転は：</p>
$$q_{\\text{total}} = q_2 q_1$$
<p>ただの積！これがクォータニオンの便利さのひとつです。</p>
`
      },
      {
        type: 'lesson',
        title: '二重被覆 ─ $q$ と $-q$ は同じ回転',
        content: `
<p>クォータニオンには不思議な性質があります：$q$ と $-q$ は全く同じ回転を表します。</p>

$$(-q)\\vec{v}(-q)^* = (-q)\\vec{v}(-q^*) = (+)(-)q\\vec{v}q^* = q\\vec{v}q^*$$

<p>符号の $(-1)$ が2回出てきて打ち消し合うためです。</p>

<p>これは「クォータニオン空間から3D回転群への対応が $2$ 対 $1$」であることを意味します（二重被覆）。</p>

<div class="note">
<p><strong>ベルトトリックで体感しよう：</strong><br>
ベルトの一端を固定して、もう一端を $360°$ ひねってみてください。ベルトはねじれて元に戻せません。でも $720°$（2回転）ひねると、なんとベルトのねじれが解消できます！</p>
<p>数学的に言うと：</p>
<ul>
  <li>$360°$ 回転 → クォータニオンは $(1, \\vec{0})$ から $(-1, \\vec{0})$ へ（元に戻っていない！）</li>
  <li>$720°$ 回転 → クォータニオンは $(1, \\vec{0})$ に戻る</li>
</ul>
<p>3D空間の回転には「一回転でも元に戻る」ものと「二回転しないと元に戻らない」ものがあるという深い事実です。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: 'SLERP ─ 滑らかな回転補間',
        content: `
<p>クォータニオンの最大の実用的メリットが<strong>SLERP</strong>（Spherical Linear Interpolation = 球面線形補間）です。</p>

<p>2つの姿勢（クォータニオン $q_1$ と $q_2$）の間を滑らかに補間したい場面はゲームで頻繁にあります（アニメーション、カメラ回転など）。</p>

<div class="formula-block">
$$\\text{slerp}(q_1, q_2, t) = \\frac{\\sin((1-t)\\Omega)}{\\sin\\Omega}q_1 + \\frac{\\sin(t\\Omega)}{\\sin\\Omega}q_2$$
</div>

<p>ここで $\\cos\\Omega = q_1 \\cdot q_2$（4次元の内積）、$t \\in [0, 1]$ です。$t = 0$ で $q_1$、$t = 1$ で $q_2$ になります。</p>

<div class="important">
<p><strong>SLERPの特長：</strong></p>
<ul>
  <li><strong>等角速度</strong>：$t$ が均一に増えると回転角も均一に増える（一定速度で回転）</li>
  <li><strong>最短経路</strong>：2つの姿勢間の最短ルートを通る（余計な回り道をしない）</li>
  <li>行列の成分を単純に線形補間（LERP）すると回転の速さが途中で変わってしまうが、SLERPはそれを防ぐ</li>
</ul>
</div>

<p><strong>実装の注意：</strong>$q_1 \\cdot q_2 < 0$ のとき、$q_2$ を $-q_2$ に置き換えて最短経路を選ぶ（$q$ と $-q$ は同じ回転）。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'unit-circle',
        instructions: '単位円上の2点間の補間を考えましょう。SLERPは球面上の等速補間です。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'ベクトル $\\vec{v}$ をクォータニオン $q$ で回転する公式は？',
            options: ['$q + \\vec{v}$', '$q\\vec{v}$', '$q\\vec{v}q^*$', '$q^*\\vec{v}q$'],
            answer: 2,
            explanation: '両側から挟む $q\\vec{v}q^*$ が正しい公式です。これにより結果が純虚クォータニオン（= 3Dベクトル）になります。'
          },
          {
            type: 'tf',
            question: 'クォータニオン $q$ と $-q$ は異なる回転を表す',
            answer: 1,
            explanation: '同じ回転を表します！$(-q)\\vec{v}(-q)^* = q\\vec{v}q^*$ となり、符号が相殺されます（二重被覆）。'
          },
          {
            type: 'mc',
            question: 'SLERPの最大の利点は？',
            options: ['計算が最も高速', '等角速度で最短経路を補間する', 'メモリ消費が少ない', '可換性が保証される'],
            answer: 1,
            explanation: 'SLERPは2つの回転間を等角速度・最短経路で補間します。単純なLERPでは速度が一定になりません。'
          },
          {
            type: 'mc',
            question: '回転 $q_1$ の後に $q_2$ を適用する合成クォータニオンは？',
            options: ['$q_1 + q_2$', '$q_1 q_2$', '$q_2 q_1$', '$q_1^* q_2$'],
            answer: 2,
            explanation: '$(q_2(q_1\\vec{v}q_1^*)q_2^*) = (q_2 q_1)\\vec{v}(q_2 q_1)^*$ なので合成は $q_2 q_1$（先の変換が右）。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '回転公式：$\\vec{v}\\,' = q\\vec{v}q^*$（両側から挟む）',
          '二重被覆：$q$ と $-q$ は同じ回転（$360°$ と $720°$ の違い → ベルトトリック）',
          '回転の合成：$q_{\\text{total}} = q_2 q_1$（クォータニオンの積、先の変換が右）',
          'SLERP：等角速度・最短経路の滑らかな補間',
          'ゲーム応用：アニメーション補間、カメラ回転、姿勢ブレンディング'
        ]
      }
    ]
  }

};

export default days;
