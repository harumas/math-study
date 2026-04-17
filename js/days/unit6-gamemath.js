// ===== Unit 6: ゲーム数学応用 (Days 31-35) =====
// Game development mathematics applications

const days = {

  // ===== Day 31: 重心座標と補間 =====
  31: {
    day: 31,
    title: '重心座標と補間',
    sections: [
      {
        type: 'lesson',
        title: '重心座標 ─ 三角形の中の「住所」',
        content: `
<p>3Dゲームの画面に表示される三角形（ポリゴン）の中の各ピクセルに色を塗るとき、GPUは何をしているのでしょう？その答えが<strong>重心座標</strong>（barycentric coordinates）です。</p>

<p>三角形 $\\triangle ABC$ の3頂点に、それぞれ違う色が設定されているとします。三角形内部のある点 $P$ の色は、3頂点の色を「どれくらい近いか」で混ぜます。これが重心座標の役割です。</p>

<div class="note">
<p><strong>重心座標の定義：</strong><br>
三角形 $\\triangle ABC$ 内の任意の点 $P$ は、3頂点の重み付き平均で表せます：</p>
$$P = \\alpha A + \\beta B + \\gamma C \\qquad (\\alpha + \\beta + \\gamma = 1)$$
<p>この $\\alpha, \\beta, \\gamma$ を点 $P$ の<strong>重心座標</strong>といいます。</p>
</div>

<p><strong>直感的な意味：</strong></p>
<ul>
  <li>$\\alpha = 1, \\beta = 0, \\gamma = 0$ → 点 $A$ そのもの（$A$ の影響が100%）</li>
  <li>$\\alpha = \\beta = \\gamma = \\frac{1}{3}$ → 三角形の「重心」（3頂点から等距離）</li>
  <li>$\\alpha = 0$ → 辺 $BC$ 上の点（$A$ の影響なし）</li>
  <li>すべて $\\geq 0$ → 三角形の内部にある</li>
</ul>
`
      },
      {
        type: 'lesson',
        title: '重心座標の計算方法 ─ 面積比',
        content: `
<p>点 $P$ の重心座標を計算するには<strong>面積比</strong>を使います。</p>

<p>$P$ と各辺で小さな三角形を作ると：</p>
$$\\alpha = \\frac{\\text{三角形 PBC の面積}}{\\text{三角形 ABC の面積}}, \\quad \\beta = \\frac{\\text{三角形 APC の面積}}{\\text{三角形 ABC の面積}}, \\quad \\gamma = \\frac{\\text{三角形 ABP の面積}}{\\text{三角形 ABC の面積}}$$

<p>三角形の面積は Day 8 で学んだ外積で計算できます：</p>
$$S_{\\triangle ABC} = \\frac{1}{2}|(B - A) \\times (C - A)|$$

<div class="important">
<p><strong>Point-in-Triangle テスト（当たり判定）：</strong><br>
ある点が三角形の中にあるかどうかを判定するには、重心座標を計算して<strong>すべてが $\\geq 0$</strong> かどうかを確認するだけです。</p>
<ul>
  <li>すべて $\\geq 0$ → 内部（または辺上）</li>
  <li>どれかが $< 0$ → 外部</li>
</ul>
<p>これはゲームの当たり判定に広く使われる効率的な方法です。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '属性の補間 ─ GPUの仕事',
        content: `
<p>重心座標の最も重要な応用が<strong>頂点属性の補間</strong>です。</p>

<p>GPUのラスタライザー（三角形をピクセルに変換するユニット）は、三角形内の各ピクセルに対して：</p>
<ol>
  <li>ピクセルの位置の重心座標 $(\\alpha, \\beta, \\gamma)$ を計算</li>
  <li>頂点の属性（色・テクスチャ座標・法線など）を重心座標で補間</li>
</ol>

$$\\text{ピクセルの色} = \\alpha \\cdot \\text{色}_A + \\beta \\cdot \\text{色}_B + \\gamma \\cdot \\text{色}_C$$

<div class="note">
<p><strong>具体例：</strong><br>
$A$ が赤（1,0,0）、$B$ が緑（0,1,0）、$C$ が青（0,0,1）の三角形の重心（$\\alpha = \\beta = \\gamma = 1/3$）の色は：</p>
$$\\frac{1}{3}(1,0,0) + \\frac{1}{3}(0,1,0) + \\frac{1}{3}(0,0,1) = (0.33, 0.33, 0.33) = \\text{グレー}$$
<p>これが「スムースシェーディング」の仕組みです！</p>
</div>

<p>色だけでなく、テクスチャのUV座標や法線ベクトルも同じ方法で補間します。これにより、ポリゴン数が少なくても滑らかに見える3Dグラフィクスが実現できます。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'vector-ops',
        instructions: '外積を使って三角形の面積（外積の大きさの半分）を視覚化します。',
        config: { width: 600, height: 400 }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '重心座標 $(\\alpha, \\beta, \\gamma)$ で点が三角形の内部にある条件は？',
            options: ['$\\alpha + \\beta + \\gamma > 1$', '$\\alpha, \\beta, \\gamma$ がすべて $\\geq 0$', '$\\alpha = \\beta = \\gamma$', '$\\alpha > \\beta > \\gamma$'],
            answer: 1,
            explanation: '$\\alpha + \\beta + \\gamma = 1$（常に成立）かつ、すべてが $\\geq 0$ なら三角形の内部または辺上です。どれかが負なら外部。'
          },
          {
            type: 'mc',
            question: '三角形の重心の重心座標は？',
            options: ['$(1, 0, 0)$', '$(1/2, 1/2, 0)$', '$(1/3, 1/3, 1/3)$', '$(0, 0, 0)$'],
            answer: 2,
            explanation: '重心は3頂点から等距離にある点なので、3つの重みが等しく $(1/3, 1/3, 1/3)$ です。'
          },
          {
            type: 'mc',
            question: 'GPUのラスタライザーが重心座標を使う主な目的は？',
            options: ['頂点の座標変換', '三角形内の属性補間（色、UV等）', '行列の乗算', 'テクスチャの圧縮'],
            answer: 1,
            explanation: 'ラスタライザーは三角形内の各ピクセルで重心座標を計算し、頂点の色・テクスチャ座標などを補間します。'
          },
          {
            type: 'tf',
            question: '重心座標 $(0.3, -0.2, 0.9)$ の点は三角形の内部にある',
            answer: 1,
            explanation: '$\\beta = -0.2 < 0$ なので三角形の外部です。全成分 $\\geq 0$ が内部の条件です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '重心座標：$P = \\alpha A + \\beta B + \\gamma C$（$\\alpha + \\beta + \\gamma = 1$）',
          '面積比で計算：$\\alpha = S_{\\triangle PBC} / S_{\\triangle ABC}$（外積で面積計算）',
          '当たり判定：全成分 $\\geq 0$ なら三角形の内部',
          'GPU ラスタライゼーション：重心座標で頂点の色・UV・法線を滑らかに補間',
          'スムースシェーディングはこの補間で実現'
        ]
      }
    ]
  },

  // ===== Day 32: 特異値分解（SVD） =====
  32: {
    day: 32,
    title: '特異値分解（SVD）',
    sections: [
      {
        type: 'lesson',
        title: 'SVD ─ 任意の行列を「回転+伸縮+回転」に分解',
        content: `
<p>Day 22 で「固有値分解（対角化）」を学びましたね。$A = PDP^{-1}$ という分解でしたが、これは正方行列のみで、しかも対角化できない場合がありました。</p>

<p>もっと強力な分解が<strong>特異値分解</strong>（SVD: Singular Value Decomposition）です。</p>

<div class="important">
<p><strong>SVDの定理：</strong><br>
どんな $m \\times n$ 行列 $A$ でも（正方でなくてもOK！）次のように分解できます：</p>
$$A = U \\Sigma V^T$$
<ul>
  <li>$U$：$m \\times m$ の直交行列（回転）</li>
  <li>$\\Sigma$：$m \\times n$ の対角行列。対角成分 $\\sigma_1 \\geq \\sigma_2 \\geq \\cdots \\geq 0$ を<strong>特異値</strong>という</li>
  <li>$V$：$n \\times n$ の直交行列（回転）</li>
</ul>
</div>

<p><strong>幾何学的な意味：</strong><br>
行列 $A$ による変換を3段階に分解します：</p>
<ol>
  <li>$V^T$（回転）：入力空間での回転</li>
  <li>$\\Sigma$（伸縮）：各軸方向に $\\sigma_i$ 倍に伸縮</li>
  <li>$U$（回転）：出力空間での回転</li>
</ol>
<p>つまり<strong>任意の線形変換は「回転 → 伸縮 → 回転」に分解できる</strong>のです！</p>
`
      },
      {
        type: 'lesson',
        title: '特異値の意味と低ランク近似',
        content: `
<p><strong>特異値 $\\sigma_i$ の意味：</strong><br>
特異値は行列が「どれくらい大きくスケーリングするか」を表します。特異値が大きいほど、その方向への変換が大きい（情報量が多い）です。</p>

<p>特異値と固有値の関係：$\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$（$A^T A$ の固有値の平方根）</p>

<div class="note">
<p><strong>低ランク近似 ─ 画像圧縮の仕組み：</strong><br>
画像を行列と見なすと（各ピクセルが行列の成分）、特異値の大きい上位 $k$ 個だけを使って近似できます：</p>
$$A \\approx A_k = \\sigma_1 \\vec{u}_1 \\vec{v}_1^T + \\sigma_2 \\vec{u}_2 \\vec{v}_2^T + \\cdots + \\sigma_k \\vec{u}_k \\vec{v}_k^T$$
<p>$k$ が小さいほど圧縮率が上がり、$k$ が大きいほど元の画像に近づきます。<br>
重要な定理：このランク $k$ 近似は「ランク $k$ の行列の中で最も元の行列に近い」（最適な近似）ことが証明されています。</p>
</div>

<p><strong>固有値分解との違い：</strong></p>
<ul>
  <li>固有値分解 $A = PDP^{-1}$：正方行列のみ、対角化できない場合あり</li>
  <li>SVD $A = U\\Sigma V^T$：どんな行列でも必ず存在する（汎用的！）</li>
</ul>
`
      },
      {
        type: 'lesson',
        title: 'ゲームでのSVD活用',
        content: `
<p>SVDはゲーム開発でも実は多くの場面で使われています：</p>

<div class="note">
<p><strong>メッシュ変形（物理シミュレーション）：</strong><br>
変形行列 $A$ を SVD で分解すると $A = U\\Sigma V^T$ から「回転成分 $R = UV^T$」と「拡大縮小成分 $S$」が分離できます（極分解）。物理シミュレーションで「形は変えず方向だけ変える」操作が自然にできます。</p>
</div>

<div class="note">
<p><strong>3D点群の位置合わせ（ICP）：</strong><br>
2つの3Dスキャンデータを重ね合わせるとき、最適な回転行列をSVDで計算できます。ゲームのモーションキャプチャ処理などで使われます。</p>
</div>

<div class="note">
<p><strong>アニメーションブレンディング：</strong><br>
複数のボーン変換行列を混ぜるとき、SVDで回転と拡大縮小を分離してそれぞれ正しく補間します。</p>
</div>

<p>また機械学習（AI）では、膨大なデータから「重要な方向」を見つけるPCA（主成分分析）もSVDが基礎です。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '任意の2×2行列を設定して、変換の効果を確認しましょう。SVDはこの変換を「回転→スケール→回転」に分解するものです。',
        config: { width: 600, height: 400, initialMatrix: [[2, 1], [0.5, 1.5]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'SVD $A = U\\Sigma V^T$ の幾何学的意味は？',
            options: ['拡大 → 回転 → 拡大', '回転 → スケール → 回転', '平行移動 → 回転 → 拡大', '射影 → 回転 → 射影'],
            answer: 1,
            explanation: '$V^T$ で回転、$\\Sigma$ でスケール、$U$ で回転。「回転 → スケール → 回転」の3段階です。'
          },
          {
            type: 'tf',
            question: 'SVDは正方行列にのみ適用できる',
            answer: 1,
            explanation: 'SVDは任意の $m \\times n$ 行列に対して存在します。固有値分解と異なり、正方でなくても適用できます。'
          },
          {
            type: 'mc',
            question: 'SVDによる低ランク近似の利点は？',
            options: ['計算が最も速い', '任意の精度で近似できる', '最適な（最も近い）ランク $k$ 近似を与える', '行列が正定値になる'],
            answer: 2,
            explanation: 'Eckart-Young定理により、SVDのランク $k$ 打ち切りはフロベニウスノルムの意味で最良のランク $k$ 近似です。'
          },
          {
            type: 'mc',
            question: '特異値 $\\sigma_i$ と $A^T A$ の固有値 $\\lambda_i$ の関係は？',
            options: ['$\\sigma_i = \\lambda_i$', '$\\sigma_i = \\lambda_i^2$', '$\\sigma_i = \\sqrt{\\lambda_i}$', '$\\sigma_i = 1/\\lambda_i$'],
            answer: 2,
            explanation: '$A = U\\Sigma V^T$ から $A^T A = V\\Sigma^2 V^T$ なので、$\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$ です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'SVD：$A = U\\Sigma V^T$。任意の行列に常に存在（固有値分解より汎用的）',
          '幾何学的意味：回転 → スケール → 回転 の3段階分解',
          '特異値 $\\sigma_i$：その方向への変換の「大きさ」。大きいほど情報量が多い',
          '低ランク近似：上位 $k$ 特異値のみ使用で最適な圧縮（画像圧縮の原理）',
          'ゲーム応用：メッシュ変形、点群位置合わせ（ICP）、アニメーションブレンディング'
        ]
      }
    ]
  },

  // ===== Day 33: スプライン・ベジェ曲線 =====
  33: {
    day: 33,
    title: 'スプライン・ベジェ曲線',
    sections: [
      {
        type: 'lesson',
        title: '滑らかな曲線はどう作る？',
        content: `
<p>ゲームのカメラパス、キャラクターのアニメーション曲線、UIのアニメーション…これらすべてで「滑らかな曲線」が必要です。</p>

<p>まず最も基本的な補間である<strong>線形補間（LERP）</strong>から始めましょう：</p>
$$\\text{lerp}(P_0, P_1, t) = (1-t)P_0 + tP_1 \\qquad t \\in [0, 1]$$

<p>$t = 0$ で点 $P_0$、$t = 1$ で点 $P_1$、$t = 0.5$ で中点を通る直線補間です。ただしこれだと動きが「カクカク」してしまいます。</p>

<p>滑らかな曲線を作るには、LERPを<strong>繰り返し適用</strong>します。この考え方が<strong>ベジェ曲線</strong>（Bézier curve）の本質です。</p>
`
      },
      {
        type: 'lesson',
        title: 'ベジェ曲線 ─ LERPを重ねる',
        content: `
<p><strong>二次ベジェ曲線</strong>（制御点 $P_0, P_1, P_2$）：LERPを2段階で行います。</p>
<p>まず $P_0$ と $P_1$ を LERP、$P_1$ と $P_2$ を LERP、そしてその2点をまた LERP すると：</p>
$$B(t) = (1-t)^2 P_0 + 2t(1-t)P_1 + t^2 P_2$$

<p><strong>三次ベジェ曲線</strong>（制御点 $P_0, P_1, P_2, P_3$）：LERPを3段階。</p>
$$B(t) = (1-t)^3 P_0 + 3t(1-t)^2 P_1 + 3t^2(1-t)P_2 + t^3 P_3$$

<div class="note">
<p><strong>大事な性質：</strong></p>
<ul>
  <li><strong>端点は通る：</strong>$B(0) = P_0$, $B(1) = P_3$</li>
  <li><strong>中間の制御点は通らない：</strong>$P_1, P_2$ は「引っ張り」の方向を決める</li>
  <li><strong>接線方向：</strong>スタート時の速度の向きは $P_1 - P_0$ 方向、ゴール時は $P_3 - P_2$ 方向</li>
</ul>
</div>

<p>CSSの `cubic-bezier()` も Unity の AnimationCurve も、この三次ベジェ曲線を使っています！</p>
`
      },
      {
        type: 'lesson',
        title: 'Catmull-Romスプライン ─ 通過点を指定する',
        content: `
<p>ベジェ曲線の欠点は「制御点を通らない」ことです。カメラに「この点を必ず通ってほしい」という場合には不便です。</p>

<p><strong>Catmull-Romスプライン</strong>は指定した点を必ず通ります。前後の点が「勢い（接線方向）」を自動計算してくれます：</p>
$$B(t) = \\begin{pmatrix}1&t&t^2&t^3\\end{pmatrix}\\frac{1}{2}\\begin{pmatrix}0&2&0&0\\\\-1&0&1&0\\\\2&-5&4&-1\\\\-1&3&-3&1\\end{pmatrix}\\begin{pmatrix}P_{i-1}\\\\P_i\\\\P_{i+1}\\\\P_{i+2}\\end{pmatrix}$$

<p>4つの隣接する通過点から、$P_i$ と $P_{i+1}$ の間を滑らかに補間します。</p>

<div class="note">
<p><strong>行列形式の意味：</strong><br>
上の行列（Catmull-Rom 行列）は、「べき乗基底 $(1, t, t^2, t^3)$」から「スプライン基底」への<strong>基底変換行列</strong>（Day 19）です。関数の世界でも基底変換が活躍しています！</p>
</div>

<p><strong>ゲームでの活用：</strong></p>
<ul>
  <li>カメラパス（映画的なカメラワーク）</li>
  <li>Unityの AnimationCurve、Unreal の Rich Curve</li>
  <li>UIのイージング（ふわっと動く感じ）</li>
  <li>道路・線路などのプロシージャル生成</li>
</ul>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列変換の視覚化を確認しましょう。ベジェ曲線の制御点の変換もこうした線形変換がベースです。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '三次ベジェ曲線の制御点は何個？',
            options: ['2個', '3個', '4個', '5個'],
            answer: 2,
            explanation: '三次ベジェ曲線は $P_0, P_1, P_2, P_3$ の4個の制御点で定義されます。二次は3個、一次は2個です。'
          },
          {
            type: 'tf',
            question: 'ベジェ曲線はすべての制御点を通過する',
            answer: 1,
            explanation: 'ベジェ曲線は始点 $P_0$ と終点 $P_n$ のみを通過します。中間の制御点は「引っ張り」の方向を決めるだけで、曲線は通りません。'
          },
          {
            type: 'mc',
            question: 'すべての制御点を通過するスプラインは？',
            options: ['ベジェスプライン', 'B-スプライン', 'Catmull-Romスプライン', 'エルミートスプライン'],
            answer: 2,
            explanation: 'Catmull-Romスプラインは指定した通過点を必ず通ります。前後の点から接線方向を自動計算します。'
          },
          {
            type: 'mc',
            question: '線形補間（LERP）を繰り返し適用してベジェ曲線を構築するアルゴリズムは？',
            options: ['ガウスの消去法', 'ド・カステリョのアルゴリズム', 'ニュートン法', 'グラム・シュミット法'],
            answer: 1,
            explanation: '各段階でLERPを適用し最終的に1点に絞るのがド・カステリョのアルゴリズムです。ベジェ曲線の数値的に安定な計算方法です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '三次ベジェ曲線：4制御点。端点のみ通過、中間制御点は通らない',
          'ド・カステリョのアルゴリズム：LERPを繰り返し適用でベジェ曲線を構成',
          'Catmull-Romスプライン：通過点を指定でき、前後の点から接線を自動計算',
          'スプライン行列 = 関数空間における基底変換行列（Day 19 の応用！）',
          'ゲーム応用：カメラパス・アニメーションカーブ・UIイージング・プロシージャル生成'
        ]
      }
    ]
  },

  // ===== Day 34: 双対クォータニオン =====
  34: {
    day: 34,
    title: '双対クォータニオン',
    sections: [
      {
        type: 'lesson',
        title: 'スキニングの問題 ─ 関節が潰れる！',
        content: `
<p>3Dゲームのキャラクターが腕を曲げるとき、骨格（ボーン）の動きに合わせてメッシュ（皮膚）が変形します。これを<strong>スキニング</strong>といいます。</p>

<p>最も単純な方法（LBS: Linear Blend Skinning）は、複数のボーンの変換行列を重み付き平均します：</p>
$$M_{\\text{blend}} = w_1 M_1 + w_2 M_2$$

<div class="important">
<p><strong>LBSの問題点 ─ キャンディーラッパーアーティファクト：</strong><br>
行列の線形補間は回転を正しく補間しません！例えば2つの回転行列を平均すると、中間の値が「正規の回転行列」でなくなり（行列式が1になない）、肘や手首の部分がつぶれたり、ねじれて縮んでしまいます。</p>
</div>

<p>この問題を解決するのが<strong>双対クォータニオン</strong>（Dual Quaternion）です。</p>
`
      },
      {
        type: 'lesson',
        title: '双対数 ─ 新しい数の拡張',
        content: `
<p>双対クォータニオンを理解するために、まず<strong>双対数</strong>（dual numbers）という概念を学びます。</p>

<p>複素数は $i^2 = -1$ という特別な数 $i$ を追加しました。双対数は $\\varepsilon^2 = 0$（でも $\\varepsilon \\neq 0$）という特別な数を追加します：</p>
$$\\hat{a} = a + \\varepsilon b$$

<p><strong>双対数の掛け算：</strong></p>
$$(a + \\varepsilon b)(c + \\varepsilon d) = ac + \\varepsilon(ad + bc) + \\underbrace{\\varepsilon^2}_{=0} bd = ac + \\varepsilon(ad + bc)$$

<p>$\\varepsilon^2 = 0$ なので2次の項が消えます。</p>

<div class="note">
<p><strong>面白い応用 ─ 自動微分：</strong><br>
$f(a + \\varepsilon) = f(a) + \\varepsilon f'(a)$ という関係が成り立ちます（テイラー展開の $\\varepsilon^2$ 以上が消えるため）。つまり双対数で計算すると<strong>自動的に微分値も得られる</strong>んです！AIの学習（誤差逆伝播法）でも活用されています。</p>
</div>
`
      },
      {
        type: 'lesson',
        title: '双対クォータニオンと DLB スキニング',
        content: `
<p><strong>双対クォータニオン</strong>は、クォータニオンを双対数に拡張したものです：</p>
$$\\hat{q} = q_r + \\varepsilon q_d$$
<ul>
  <li>$q_r$：<strong>実部</strong>（real part）→ 回転を表す単位クォータニオン</li>
  <li>$q_d$：<strong>双対部</strong>（dual part）→ 平行移動の情報</li>
</ul>

<p>軸 $\\hat{n}$ まわり角度 $\\theta$ の回転 + 平行移動ベクトル $\\vec{t}$ を表す双対クォータニオン：</p>
$$q_r = \\left(\\cos\\frac{\\theta}{2}, \\sin\\frac{\\theta}{2}\\hat{n}\\right), \\quad q_d = \\frac{1}{2}(0, \\vec{t}) \\cdot q_r$$

<p><strong>変換の合成</strong>はクォータニオンと同様に積で：$\\hat{q}_1 \\hat{q}_2 = (q_{r1}q_{r2}) + \\varepsilon(q_{r1}q_{d2} + q_{d1}q_{r2})$</p>

<div class="important">
<p><strong>DLB（Dual Quaternion Linear Blending）：</strong></p>
$$\\hat{q}_{\\text{blend}} = \\frac{w_1 \\hat{q}_1 + w_2 \\hat{q}_2 + \\cdots}{\\|w_1 \\hat{q}_1 + w_2 \\hat{q}_2 + \\cdots\\|}$$
<p>双対クォータニオンを線形ブレンドして正規化するだけです。これにより回転と平行移動を<strong>同時に正しく補間</strong>でき、キャンディーラッパーアーティファクトが解消します。</p>
<p>処理速度の違いはわずかで、現代のGPUなら十分高速です。</p>
</div>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列変換を確認しましょう。双対クォータニオンは4×4行列と同等の剛体変換をより自然に表現します。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '双対数 $\\varepsilon$ の特別な性質は？',
            options: ['$\\varepsilon = 0$', '$\\varepsilon^2 = 1$', '$\\varepsilon^2 = 0$ かつ $\\varepsilon \\neq 0$', '$\\varepsilon^2 = -1$'],
            answer: 2,
            explanation: '双対数の基本性質は $\\varepsilon^2 = 0$（$\\varepsilon \\neq 0$）です。この性質により2次以上の項が消えます。複素数（$i^2 = -1$）と比較してみましょう。'
          },
          {
            type: 'mc',
            question: 'LBS（Linear Blend Skinning）の欠点は？',
            options: ['計算が遅い', 'メモリ消費が大きい', '関節でキャンディーラッパーアーティファクトが出る', '平行移動ができない'],
            answer: 2,
            explanation: '行列の線形補間は回転を正しく補間しないため、関節でメッシュが潰れるアーティファクトが発生します。'
          },
          {
            type: 'tf',
            question: '双対クォータニオンは回転と平行移動の両方を1つの代数的オブジェクトで表現できる',
            answer: 0,
            explanation: '正しいです！$\\hat{q} = q_r + \\varepsilon q_d$ の実部 $q_r$ が回転、双対部 $q_d$ が平行移動情報を持ちます。'
          },
          {
            type: 'mc',
            question: '双対クォータニオンの合成（2つの変換を連結）は？',
            options: ['加算', '積', '外積', '内積'],
            answer: 1,
            explanation: 'クォータニオンと同様に、双対クォータニオンの積で変換を合成します。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '双対数：$\\hat{a} = a + \\varepsilon b$、$\\varepsilon^2 = 0$。自動微分の数学的基盤',
          '双対クォータニオン：$\\hat{q} = q_r + \\varepsilon q_d$。回転 + 平行移動を1つで表現',
          'DLB：双対クォータニオンのブレンドはLBSのキャンディーラッパー問題を解決',
          'ゲーム応用：キャラクタースキニング・ロボットアーム制御・モーションブレンディング'
        ]
      }
    ]
  },

  // ===== Day 35: まとめ：ゲームエンジンの数学 =====
  35: {
    day: 35,
    title: 'まとめ：ゲームエンジンの数学',
    sections: [
      {
        type: 'lesson',
        title: '35日間の旅を振り返る',
        content: `
<p>35日間、本当によく頑張りました！数の体系から始まり、ベクトル・行列・固有値・回転・ゲーム応用まで、一つの大きな数学体系を学び通しました。</p>

<div class="note">
<p><strong>35日間のカリキュラム：</strong></p>
<ul>
  <li><strong>Unit 1（Day 1-5）：</strong>数の拡張・指数対数・三角関数・複素数・オイラーの公式</li>
  <li><strong>Unit 2（Day 6-11）：</strong>ベクトルの基本・内積・外積・一次独立・基底・部分空間</li>
  <li><strong>Unit 3（Day 12-19）：</strong>行列・行列積・掃き出し法・行列式・線形変換・逆行列・直交行列・基底変換</li>
  <li><strong>Unit 4（Day 20-25）：</strong>固有値・固有ベクトル・対角化・対称行列・二次形式・アフィン変換</li>
  <li><strong>Unit 5（Day 26-30）：</strong>3D回転行列・オイラー角・ロドリゲスの公式・クォータニオン・SLERP</li>
  <li><strong>Unit 6（Day 31-35）：</strong>重心座標・SVD・ベジェ曲線・双対クォータニオン・まとめ</li>
</ul>
</div>

<p>最初は難しく感じた概念も、ゲーム開発との結びつきを通して少しずつ理解できてきたのではないでしょうか。</p>
`
      },
      {
        type: 'lesson',
        title: 'ゲームエンジンと数学の対応表',
        content: `
<p>ゲームエンジン（Unity・Unreal Engine・Godot等）の各システムと、対応する数学を整理します：</p>
<table style="width:100%; border-collapse:collapse; margin:12px 0;">
  <tr style="border-bottom:2px solid var(--border)">
    <th style="padding:8px; text-align:left">エンジンのシステム</th>
    <th style="padding:8px; text-align:left">使われる数学</th>
    <th style="padding:8px; text-align:left">対応Day</th>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">物理エンジン</td>
    <td>ベクトル、内積・外積、行列</td>
    <td>Day 6-8</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">レンダリング（シェーダー）</td>
    <td>内積（ライティング）、MVP行列、重心座標</td>
    <td>Day 7, 25, 31</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">トランスフォーム</td>
    <td>4×4行列、TRS合成、クォータニオン</td>
    <td>Day 25, 29-30</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">アニメーション</td>
    <td>SLERP、ベジェ曲線、DLBスキニング</td>
    <td>Day 30, 33-34</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">当たり判定（コリジョン）</td>
    <td>内積（分離軸定理）、外積、重心座標</td>
    <td>Day 7-8, 31</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">カメラシステム</td>
    <td>ビュー行列、射影行列、クォータニオン</td>
    <td>Day 25, 29-30</td>
  </tr>
  <tr>
    <td style="padding:8px">プロシージャル生成</td>
    <td>スプライン、行列変換、SVD</td>
    <td>Day 32-33</td>
  </tr>
</table>
`
      },
      {
        type: 'lesson',
        title: 'シーングラフ ─ 行列の合成が支える階層構造',
        content: `
<p>ゲームエンジンの根幹を支えるデータ構造が<strong>シーングラフ</strong>（Transform Hierarchy）です。</p>

<p>例えば「車の上のアンテナ」を考えると：</p>
<ul>
  <li>アンテナ（子）はローカル座標で「車の上部の少し右」にある</li>
  <li>車（親）がワールド座標で移動・回転する</li>
  <li>アンテナのワールド座標 = 車のワールド変換 × アンテナのローカル変換</li>
</ul>

$$M_{\\text{world}} = M_{\\text{親}} \\cdot M_{\\text{ローカル}}$$

<p>これを木構造で再帰的に計算すると、どんなに複雑な連結したキャラクター（ボーン付き）や乗り物も正しく変換できます。</p>

<div class="note">
<p><strong>実装のポイント：</strong></p>
<ul>
  <li>姿勢はクォータニオンで保存（ジンバルロック回避、補間の品質）</li>
  <li>GPU に渡すときだけ4×4行列に変換</li>
  <li>シーングラフを木構造で巡回しながら行列を累積</li>
</ul>
</div>
`
      },
      {
        type: 'lesson',
        title: '回転の表現方法まとめと次のステップ',
        content: `
<p><strong>回転の表現方法：どれを使うべきか？</strong></p>
<table style="width:100%; border-collapse:collapse; margin:12px 0;">
  <tr style="border-bottom:2px solid var(--border)">
    <th style="padding:8px">表現</th>
    <th style="padding:8px">利点</th>
    <th style="padding:8px">欠点</th>
    <th style="padding:8px">使いどころ</th>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">オイラー角</td>
    <td>直感的、3パラメータ</td>
    <td>ジンバルロック</td>
    <td>UI表示・入力</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">回転行列</td>
    <td>変換が直接的</td>
    <td>9要素、正規化が必要</td>
    <td>GPU描画・物理計算</td>
  </tr>
  <tr style="border-bottom:1px solid var(--border)">
    <td style="padding:8px">クォータニオン</td>
    <td>SLERP・コンパクト</td>
    <td>直感的でない</td>
    <td>姿勢保存・補間</td>
  </tr>
  <tr>
    <td style="padding:8px">双対クォータニオン</td>
    <td>回転+平行移動を統一</td>
    <td>やや複雑</td>
    <td>スキニング</td>
  </tr>
</table>

<p><strong>さらに学ぶための道筋：</strong></p>
<ul>
  <li><strong>幾何代数（Geometric Algebra）：</strong>クォータニオンを含む統一的な幾何学の枠組み</li>
  <li><strong>リー群・リー代数：</strong>回転行列とロドリゲスの公式をさらに深く理解する</li>
  <li><strong>数値線形代数：</strong>コンピュータで大規模な行列計算を効率的に行う</li>
  <li><strong>機械学習の数学：</strong>固有値分解・SVD・微分・統計の応用</li>
</ul>
<p>この35日間で学んだ数学は、これらすべての土台になっています。</p>
`
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '最後に、行列変換を自由に探索しましょう。これまで学んだすべての変換（回転、拡大縮小、せん断、反転）を試してみてください！',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'ゲームエンジンが内部的に姿勢を保存するのに最適な表現は？',
            options: ['オイラー角', '回転行列', 'クォータニオン', '回転ベクトル'],
            answer: 2,
            explanation: 'クォータニオンは4パラメータでコンパクト、ジンバルロックなし、SLERP可能で、姿勢保存に最適です。UnityもUnrealも内部ではクォータニオンを使っています。'
          },
          {
            type: 'mc',
            question: 'MVPパイプラインの正しい処理の流れは？',
            options: ['View → Model → Projection', 'Model → View → Projection', 'Projection → View → Model', 'Model → Projection → View'],
            answer: 1,
            explanation: 'ローカル座標 → Model行列 → ワールド座標 → View行列 → カメラ座標 → Projection行列 → クリップ座標の順です。'
          },
          {
            type: 'mc',
            question: '内積 $\\vec{n} \\cdot \\vec{l}$ がゲームのレンダリングで使われる場面は？',
            options: ['テクスチャ圧縮', 'ランバート拡散反射（光の明るさの計算）', '音声処理', 'AI経路探索'],
            answer: 1,
            explanation: 'ランバートの余弦法則：拡散反射の明るさは法線 $\\vec{n}$ と光方向 $\\vec{l}$ の内積 $\\max(0, \\vec{n} \\cdot \\vec{l})$ に比例します。Day 7 で学んだ内積の活用です！'
          },
          {
            type: 'mc',
            question: '以下のうち、線形変換でないものは？',
            options: ['回転', '拡大縮小', '平行移動', 'せん断'],
            answer: 2,
            explanation: '平行移動は $f(\\vec{0}) = \\vec{t} \\neq \\vec{0}$ なので線形変換ではありません。ホモジニアス座標を使って行列に埋め込みます（Day 25）。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '35日間で数の拡張からゲーム応用まで、線形代数の全体像を完走！',
          'ゲームエンジンの全システム（物理・レンダリング・アニメーション）は線形代数が基盤',
          'シーングラフ：行列の積による変換の階層的合成',
          '表現の選択：用途に応じてオイラー角/行列/クォータニオン/双対クォータニオンを使い分ける',
          '次のステップ：幾何代数・リー群・数値線形代数・機械学習の数学へ！'
        ]
      }
    ]
  }

};

export default days;
