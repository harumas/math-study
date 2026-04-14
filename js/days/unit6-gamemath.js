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
        title: '重心座標とは',
        content: `
          <p>三角形 $\\triangle ABC$ 内の任意の点 $P$ は、3つの頂点の<strong>重み付き平均</strong>として表現できます：</p>
          <div class="formula-block">
            $$P = \\alpha A + \\beta B + \\gamma C \\qquad (\\alpha + \\beta + \\gamma = 1)$$
          </div>
          <p>この $(\\alpha, \\beta, \\gamma)$ を点 $P$ の<strong>重心座標</strong>（barycentric coordinates）と呼びます。</p>
          <div class="note">
            <strong>幾何学的意味：</strong>
            <ul>
              <li>$\\alpha = 1, \\beta = \\gamma = 0$ → 点 $A$</li>
              <li>$\\alpha = \\beta = \\gamma = 1/3$ → 三角形の重心</li>
              <li>$\\alpha = 0$ → 辺 $BC$ 上</li>
              <li>すべて $\\geq 0$ → 三角形の内部（または辺上）</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: '重心座標の計算方法',
        content: `
          <p>点 $P$ の重心座標は<strong>面積比</strong>で計算できます：</p>
          <div class="formula-block">
            $$\\alpha = \\frac{S_{\\triangle PBC}}{S_{\\triangle ABC}}, \\quad \\beta = \\frac{S_{\\triangle APC}}{S_{\\triangle ABC}}, \\quad \\gamma = \\frac{S_{\\triangle ABP}}{S_{\\triangle ABC}}$$
          </div>
          <p>2Dでの面積は外積（Day 8）を使って：</p>
          <div class="formula-block">
            $$S_{\\triangle ABC} = \\frac{1}{2}|(B - A) \\times (C - A)|$$
          </div>
          <p>3Dの場合は：</p>
          <div class="formula-block">
            $$S_{\\triangle ABC} = \\frac{1}{2}\\|(B - A) \\times (C - A)\\|$$
          </div>
          <div class="important">
            <strong>Point-in-Triangle テスト：</strong>
            重心座標 $(\\alpha, \\beta, \\gamma)$ を計算し、すべてが $\\geq 0$ なら点は三角形の内部（または辺上）にあります。
            1つでも負なら外部です。これはゲームの当たり判定に広く使われます。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '属性の補間：ラスタライゼーション',
        content: `
          <p>重心座標の最大の応用は<strong>頂点属性の補間</strong>です。GPUのラスタライザーは、三角形内の各ピクセルに対して：</p>
          <ol>
            <li>ピクセルの重心座標 $(\\alpha, \\beta, \\gamma)$ を計算</li>
            <li>頂点の属性（色、UV座標、法線、深度など）を重心座標で補間</li>
          </ol>
          <div class="formula-block">
            $$\\text{color}(P) = \\alpha \\cdot \\text{color}_A + \\beta \\cdot \\text{color}_B + \\gamma \\cdot \\text{color}_C$$
          </div>
          <p>これが<strong>スムースシェーディング</strong>（グーローシェーディング）の原理です。</p>
          <div class="note">
            <strong>透視投影での補正：</strong>実際のGPUでは、透視投影のパースペクティブを考慮した<strong>透視補正補間</strong>
            （perspective-correct interpolation）を行います。スクリーン空間での単純な線形補間ではテクスチャが歪むためです。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '衝突判定への応用',
        content: `
          <p>ゲームの物理エンジンでは、メッシュ（三角形の集合）との衝突判定に重心座標が使われます：</p>
          <ul>
            <li><strong>レイキャスト：</strong>光線と三角形の交点を求め、重心座標で内部判定（Möller-Trumbore アルゴリズム）</li>
            <li><strong>最近接点：</strong>点とメッシュの最短距離を計算する際、各三角形上の最近接点を重心座標で表現</li>
            <li><strong>衝突応答：</strong>衝突点での法線を、重心座標で補間して滑らかな反射を実現</li>
          </ul>
          <div class="note">
            <strong>Möller-Trumboreアルゴリズム：</strong>レイ $\\vec{o} + t\\vec{d}$ と三角形の交差を、
            パラメータ $(t, \\beta, \\gamma)$ の連立方程式として一度に解く高効率な方法です。
            $\\alpha = 1 - \\beta - \\gamma \\geq 0$, $\\beta \\geq 0$, $\\gamma \\geq 0$ で内部判定します。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'vector-ops',
        instructions: 'ベクトルの演算を使って三角形の面積（外積の大きさの半分）を視覚化します。重心座標は面積比として計算されます。',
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
            explanation: '$\\alpha + \\beta + \\gamma = 1$（常に成立）かつ、すべてが $\\geq 0$ なら三角形の内部または辺上。'
          },
          {
            type: 'mc',
            question: '三角形の重心の重心座標は？',
            options: ['$(1, 0, 0)$', '$(1/2, 1/2, 0)$', '$(1/3, 1/3, 1/3)$', '$(0, 0, 0)$'],
            answer: 2,
            explanation: '重心は3頂点の平均点なので、すべての重みが等しく $1/3$ です。'
          },
          {
            type: 'mc',
            question: 'GPUのラスタライザーが重心座標を使う主な目的は？',
            options: ['頂点の座標変換', '三角形内の属性補間（色、UV等）', '行列の乗算', 'テクスチャの圧縮'],
            answer: 1,
            explanation: 'ラスタライザーは三角形内の各ピクセルで重心座標を計算し、頂点属性を補間します。'
          },
          {
            type: 'tf',
            question: '重心座標 $(0.3, -0.2, 0.9)$ の点は三角形の内部にある',
            answer: 1,
            explanation: '$\\beta = -0.2 < 0$ なので三角形の外部です。内部条件はすべての成分が $\\geq 0$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '重心座標：$P = \\alpha A + \\beta B + \\gamma C$（$\\alpha + \\beta + \\gamma = 1$）',
          '面積比で計算：$\\alpha = S_{\\triangle PBC} / S_{\\triangle ABC}$',
          'Point-in-Triangle テスト：全成分 $\\geq 0$ なら内部',
          'GPU ラスタライゼーション：重心座標で頂点属性（色、UV、法線）を補間',
          '衝突判定：Möller-Trumbore アルゴリズム等でレイ-三角形交差に活用'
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
        title: 'SVDとは',
        content: `
          <p>任意の $m \\times n$ 行列 $A$ は次のように分解できます：</p>
          <div class="formula-block">
            $$A = U\\Sigma V^\\top$$
          </div>
          <ul>
            <li>$U$：$m \\times m$ 直交行列（左特異ベクトル）</li>
            <li>$\\Sigma$：$m \\times n$ 対角行列（特異値 $\\sigma_1 \\geq \\sigma_2 \\geq \\cdots \\geq 0$）</li>
            <li>$V$：$n \\times n$ 直交行列（右特異ベクトル）</li>
          </ul>
          <div class="important">
            <strong>対角化との違い：</strong>
            <ul>
              <li>固有値分解 $A = PDP^{-1}$：正方行列のみ、対角化不能な場合あり</li>
              <li>SVD $A = U\\Sigma V^\\top$：<strong>任意の行列</strong>に対して常に存在</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'SVDの幾何学的意味',
        content: `
          <p>SVDの3つの行列は、線形変換 $A$ を3つの単純な操作に分解します：</p>
          <div class="formula-block">
            $$A\\vec{x} = U(\\Sigma(V^\\top\\vec{x}))$$
          </div>
          <ol>
            <li><strong>$V^\\top$（回転）：</strong>入力空間での座標系の回転</li>
            <li><strong>$\\Sigma$（拡大縮小）：</strong>各軸方向にスケーリング（特異値の分だけ伸縮）</li>
            <li><strong>$U$（回転）：</strong>出力空間での座標系の回転</li>
          </ol>
          <p>つまり<strong>任意の線形変換は「回転 → スケール → 回転」に分解できる</strong>のです。</p>
          <div class="note">
            <strong>特異値と固有値の関係：</strong>
            $$\\sigma_i = \\sqrt{\\lambda_i(A^\\top A)}$$
            特異値は $A^\\top A$（対称半正定値行列）の固有値の平方根です。Day 23の実対称行列の理論が土台になっています。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '低ランク近似とデータ圧縮',
        content: `
          <p>SVDの最も強力な応用の一つが<strong>低ランク近似</strong>です。</p>
          <div class="formula-block">
            $$A \\approx A_k = \\sum_{i=1}^{k} \\sigma_i \\vec{u}_i \\vec{v}_i^\\top \\qquad (k \\ll \\min(m, n))$$
          </div>
          <div class="important">
            <strong>Eckart-Young定理：</strong>ランク $k$ の行列の中で、$A_k$ は $A$ にフロベニウスノルムの意味で最も近い行列です。
            つまりSVDによる低ランク近似は<strong>最適な圧縮</strong>を与えます。
          </div>
          <p>応用例：</p>
          <ul>
            <li><strong>画像圧縮：</strong>画像を行列と見なし、上位 $k$ 個の特異値のみ保持</li>
            <li><strong>主成分分析（PCA）：</strong>データの共分散行列のSVDで主成分方向を抽出</li>
            <li><strong>疑似逆行列：</strong>$A^+ = V\\Sigma^+ U^\\top$（最小二乗問題の解）</li>
          </ul>
        `
      },
      {
        type: 'lesson',
        title: 'ゲーム開発での応用',
        content: `
          <p>SVDはゲーム開発でも様々な場面で活用されます：</p>
          <ul>
            <li><strong>メッシュ変形：</strong>変形行列をSVDで分解し、回転とスケールを分離。物理シミュレーションで形状が壊れないよう制御</li>
            <li><strong>アニメーションブレンディング：</strong>複数の変換行列をブレンドする際、SVDで回転を抽出して正しく補間</li>
            <li><strong>ICP（Iterative Closest Point）：</strong>3Dスキャンの位置合わせ。点群間の最適な回転をSVDで計算</li>
            <li><strong>最小二乗フィッティング：</strong>ノイズのあるデータから平面や球を近似する最小二乗解をSVD経由で計算</li>
          </ul>
          <div class="note">
            <strong>極分解：</strong>SVDから $A = (UV^\\top)(V\\Sigma V^\\top) = RS$（回転 $\\times$ 対称）という分解も得られます。
            これは変形から「最も近い回転」を取り出すのに使います。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '任意の2×2行列を設定して、単位円がどう変形されるか確認しましょう。楕円に変形されますが、SVDはこの変形を「回転→スケール→回転」に分解するものです。',
        config: { width: 600, height: 400, initialMatrix: [[2, 1], [0.5, 1.5]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'SVD $A = U\\Sigma V^\\top$ の幾何学的意味は？',
            options: ['拡大 → 回転 → 拡大', '回転 → 拡大 → 回転', '平行移動 → 回転 → 拡大', '射影 → 回転 → 射影'],
            answer: 1,
            explanation: '$V^\\top$ で回転、$\\Sigma$ でスケール、$U$ で回転。「回転 → スケール → 回転」です。'
          },
          {
            type: 'tf',
            question: 'SVDは正方行列にのみ適用できる',
            answer: 1,
            explanation: 'SVDは任意の $m \\times n$ 行列に対して存在します。固有値分解と異なり、正方でなくても可能です。'
          },
          {
            type: 'mc',
            question: 'SVDによる低ランク近似の利点は？',
            options: ['計算が速い', '任意の精度で近似できる', 'フロベニウスノルムで最適な近似を与える', '行列が正定値になる'],
            answer: 2,
            explanation: 'Eckart-Young定理により、SVDのランク $k$ 打ち切りはフロベニウスノルムで最良のランク $k$ 近似です。'
          },
          {
            type: 'mc',
            question: '特異値 $\\sigma_i$ と $A^\\top A$ の固有値 $\\lambda_i$ の関係は？',
            options: ['$\\sigma_i = \\lambda_i$', '$\\sigma_i = \\lambda_i^2$', '$\\sigma_i = \\sqrt{\\lambda_i}$', '$\\sigma_i = 1/\\lambda_i$'],
            answer: 2,
            explanation: '$A = U\\Sigma V^\\top$ から $A^\\top A = V\\Sigma^2 V^\\top$ なので、$\\sigma_i = \\sqrt{\\lambda_i(A^\\top A)}$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'SVD：$A = U\\Sigma V^\\top$。任意の行列に常に存在（固有値分解より汎用的）',
          '幾何学的意味：回転 → スケール → 回転 の分解',
          '低ランク近似：Eckart-Young定理により最適なデータ圧縮',
          '特異値 $= \\sqrt{A^\\top A \\text{ の固有値}}$',
          'ゲーム応用：メッシュ変形、点群位置合わせ（ICP）、最小二乗フィッティング'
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
        title: '線形補間（LERP）の復習',
        content: `
          <p>2点 $P_0, P_1$ 間の<strong>線形補間</strong>（LERP）はすべての補間の基本です：</p>
          <div class="formula-block">
            $$\\mathrm{lerp}(P_0, P_1, t) = (1-t)P_0 + tP_1 \\qquad t \\in [0, 1]$$
          </div>
          <p>$t = 0$ で $P_0$、$t = 1$ で $P_1$、$t = 0.5$ で中点を通ります。直線的で「カクカク」な動きになります。</p>
          <p>滑らかな曲線が欲しい場合、<strong>ベジェ曲線</strong>を使います。ベジェ曲線は線形補間を再帰的に適用する（ド・カステリョのアルゴリズム）ことで構成されます。</p>
        `
      },
      {
        type: 'lesson',
        title: 'ベジェ曲線',
        content: `
          <p><strong>二次ベジェ曲線</strong>（制御点 $P_0, P_1, P_2$）：LERPを2段階で行います。</p>
          <div class="formula-block">
            $$B(t) = (1-t)^2 P_0 + 2t(1-t)P_1 + t^2 P_2$$
          </div>
          <p><strong>三次ベジェ曲線</strong>（制御点 $P_0, P_1, P_2, P_3$）：LERPを3段階で行います。</p>
          <div class="formula-block">
            $$B(t) = (1-t)^3 P_0 + 3t(1-t)^2 P_1 + 3t^2(1-t)P_2 + t^3 P_3$$
          </div>
          <div class="important">
            <strong>ベジェ曲線の性質：</strong>
            <ul>
              <li>端点を通る：$B(0) = P_0$, $B(1) = P_3$</li>
              <li>端点での接線：$B'(0) = 3(P_1 - P_0)$</li>
              <li>凸包性：曲線は制御点の凸包内に収まる</li>
              <li>アフィン不変性：制御点にアフィン変換を適用すれば曲線もアフィン変換される</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: '行列形式とバーンスタイン基底',
        content: `
          <p>三次ベジェ曲線は行列形式で書けます：</p>
          <div class="formula-block">
            $$B(t) = \\begin{pmatrix}1&t&t^2&t^3\\end{pmatrix}\\begin{pmatrix}1&0&0&0\\\\-3&3&0&0\\\\3&-6&3&0\\\\-1&3&-3&1\\end{pmatrix}\\begin{pmatrix}P_0\\\\P_1\\\\P_2\\\\P_3\\end{pmatrix}$$
          </div>
          <p>係数 $(1-t)^3, 3t(1-t)^2, \\ldots$ は<strong>バーンスタイン多項式</strong>（Bernstein basis polynomials）です：</p>
          <div class="formula-block">
            $$B_{i,n}(t) = \\binom{n}{i}t^i(1-t)^{n-i}$$
          </div>
          <div class="note">
            <strong>線形代数との接続：</strong>異なる基底関数（バーンスタイン基底、べき基底 $1, t, t^2, t^3$）間の変換は、関数空間における<strong>基底変換</strong>（Day 19と同じ概念）です。
            上の行列が基底変換行列に対応します。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'Catmull-Romスプラインとゲーム応用',
        content: `
          <p>ベジェ曲線は制御点を<strong>通らない</strong>のが特徴ですが、通過点を指定したい場合は<strong>Catmull-Romスプライン</strong>を使います：</p>
          <div class="formula-block">
            $$B(t) = \\begin{pmatrix}1&t&t^2&t^3\\end{pmatrix}\\frac{1}{2}\\begin{pmatrix}0&2&0&0\\\\-1&0&1&0\\\\2&-5&4&-1\\\\-1&3&-3&1\\end{pmatrix}\\begin{pmatrix}P_{i-1}\\\\P_i\\\\P_{i+1}\\\\P_{i+2}\\end{pmatrix}$$
          </div>
          <p>4つの通過点から、$P_i$ と $P_{i+1}$ 間を滑らかに補間します。前後の点が接線方向を決めます。</p>
          <p><strong>ゲームでの活用：</strong></p>
          <ul>
            <li><strong>カメラパス：</strong>キーフレーム間をCatmull-Romで補間し、映画的なカメラワーク</li>
            <li><strong>アニメーションカーブ：</strong>UnityのAnimationCurve、UnrealのRichCurveは三次ベジェベース</li>
            <li><strong>UIイージング：</strong>CSS cubic-bezier() と同じ仕組み</li>
            <li><strong>道路・線路の生成：</strong>プロシージャルなパス生成にスプラインを活用</li>
          </ul>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: 'ベジェ曲線は制御点の重み付き平均です。行列変換の視覚化で、線形変換が点をどう動かすか確認しましょう。',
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
            explanation: '三次ベジェ曲線は $P_0, P_1, P_2, P_3$ の4個の制御点で定義されます。'
          },
          {
            type: 'tf',
            question: 'ベジェ曲線はすべての制御点を通過する',
            answer: 1,
            explanation: 'ベジェ曲線は始点 $P_0$ と終点 $P_n$ のみを通り、中間の制御点は通りません。'
          },
          {
            type: 'mc',
            question: 'すべての制御点を通過するスプラインは？',
            options: ['ベジェスプライン', 'B-スプライン', 'Catmull-Romスプライン', 'エルミートスプライン'],
            answer: 2,
            explanation: 'Catmull-Romスプラインは指定した通過点を必ず通ります。'
          },
          {
            type: 'mc',
            question: 'ド・カステリョのアルゴリズムの本質は？',
            options: ['行列の掃き出し法', '線形補間（LERP）の再帰的適用', '固有値分解', 'ニュートン法'],
            answer: 1,
            explanation: '各段階でLERPを適用し、最終的に1つの点に収束させるのがド・カステリョのアルゴリズムです。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '三次ベジェ曲線：4制御点、端点を通過、中間制御点は通過しない',
          'ド・カステリョのアルゴリズム：LERPの再帰的適用でベジェ曲線を構成',
          'バーンスタイン基底 ↔ べき基底の変換 ＝ 関数空間の基底変換',
          'Catmull-Romスプライン：通過点を指定でき、ゲームのパス生成に多用',
          'ゲーム応用：カメラパス、アニメーションカーブ、UIイージング、道路生成'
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
        title: '双対数',
        content: `
          <p>双対クォータニオンを理解するために、まず<strong>双対数</strong>（dual numbers）を導入します：</p>
          <div class="formula-block">
            $$\\hat{a} = a + \\varepsilon b \\qquad (\\varepsilon^2 = 0, \\; \\varepsilon \\neq 0)$$
          </div>
          <p>$\\varepsilon$ は「無限小」的な性質を持つ特別な数です。$\\varepsilon^2 = 0$ なので、$\\varepsilon$ の2次以上の項は全て消えます。</p>
          <p><strong>双対数の演算：</strong></p>
          <div class="formula-block">
            $$(a + \\varepsilon b)(c + \\varepsilon d) = ac + \\varepsilon(ad + bc)$$
          </div>
          <div class="note">
            <strong>自動微分との関係：</strong>$f(a + \\varepsilon) = f(a) + \\varepsilon f'(a)$。
            テイラー展開で $\\varepsilon^2 = 0$ により二次以上が消えるため、導関数が自動的に計算されます。
            これが<strong>自動微分</strong>（forward mode AD）の数学的基盤です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '双対クォータニオンの定義',
        content: `
          <p>双対クォータニオンは、クォータニオンの係数を双対数に拡張したものです：</p>
          <div class="formula-block">
            $$\\hat{q} = q_r + \\varepsilon q_d$$
          </div>
          <ul>
            <li>$q_r$：<strong>実部</strong>（real part）→ 回転を表すクォータニオン</li>
            <li>$q_d$：<strong>双対部</strong>（dual part）→ 平行移動の情報を含む</li>
          </ul>
          <p>軸 $\\hat{n}$ まわり角度 $\\theta$ の回転 + 平行移動ベクトル $\\vec{t}$ を表す双対クォータニオン：</p>
          <div class="formula-block">
            $$q_r = \\cos\\frac{\\theta}{2} + \\sin\\frac{\\theta}{2}\\hat{n}, \\qquad q_d = \\frac{1}{2}t \\cdot q_r$$
          </div>
          <p>ここで $t = (0, \\vec{t})$ は平行移動ベクトルの純虚クォータニオンです。</p>
          <div class="important">
            <strong>8パラメータで剛体変換を表現：</strong>
            4×4行列（16要素、12自由度を6制約で）に対し、双対クォータニオンは8パラメータ（2つの正規化条件 → 6自由度）で剛体変換を表現します。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '双対クォータニオンの演算と合成',
        content: `
          <p>双対クォータニオンの合成は、通常のクォータニオンと同様に<strong>積</strong>で行います：</p>
          <div class="formula-block">
            $$\\hat{q}_1 \\hat{q}_2 = (q_{r1}q_{r2}) + \\varepsilon(q_{r1}q_{d2} + q_{d1}q_{r2})$$
          </div>
          <p>変換の適用：点 $\\vec{p}$ を双対クォータニオン $\\hat{q}$ で変換するには：</p>
          <div class="formula-block">
            $$\\hat{p}' = \\hat{q}\\hat{p}\\hat{q}^*$$
          </div>
          <p>ここで $\\hat{p} = 1 + \\varepsilon(0, \\vec{p})$ と点を双対クォータニオンに埋め込みます。</p>
          <div class="note">
            <strong>4×4行列との変換：</strong>双対クォータニオン $\\hat{q} = q_r + \\varepsilon q_d$ から回転行列 $R$ と平行移動 $\\vec{t}$ を取り出す：
            <ul>
              <li>$R$：$q_r$ から回転行列を計算（Day 30の公式）</li>
              <li>$\\vec{t}$：$2q_d q_r^*$ のベクトル部</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'スキニングへの応用：DLB vs LBS',
        content: `
          <p>ゲームのキャラクターアニメーションでは<strong>スキニング</strong>（骨格に基づくメッシュ変形）が不可欠です。</p>
          <div class="important">
            <strong>Linear Blend Skinning（LBS）の問題：</strong>
            各ボーンの4×4変換行列を重み付き平均する方法。
            しかし行列の線形補間は回転を正しく補間しない → 関節が潰れる「<strong>キャンディーラッパーアーティファクト</strong>」が発生。
          </div>
          <p><strong>Dual Quaternion Linear Blending（DLB）：</strong></p>
          <div class="formula-block">
            $$\\hat{q}_{\\text{blend}} = \\frac{w_1 \\hat{q}_1 + w_2 \\hat{q}_2 + \\cdots}{\\|w_1 \\hat{q}_1 + w_2 \\hat{q}_2 + \\cdots\\|}$$
          </div>
          <p>双対クォータニオンの線形ブレンドは、回転と平行移動を<strong>同時に正しく補間</strong>します。</p>
          <ul>
            <li>LBS：計算が速いが関節でアーティファクトが出る</li>
            <li>DLB：わずかに遅いが、関節の変形が自然で体積が保存される</li>
          </ul>
          <p>多くの現代ゲームエンジンはDLBをサポートしています。GPUシェーダーでの実装も容易です。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '行列変換を確認しましょう。双対クォータニオンは4×4行列と同等の剛体変換を、より少ないパラメータで表現し、補間が自然になります。',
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
            explanation: '双対数の基本性質は $\\varepsilon^2 = 0$（$\\varepsilon \\neq 0$）。これにより高次項が自動的に消えます。'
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
            explanation: '双対クォータニオン $\\hat{q} = q_r + \\varepsilon q_d$ の実部が回転、双対部が平行移動情報を持ちます。'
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
          '双対数：$\\hat{a} = a + \\varepsilon b$、$\\varepsilon^2 = 0$。自動微分の基盤',
          '双対クォータニオン：$\\hat{q} = q_r + \\varepsilon q_d$。8パラメータで剛体変換（回転+平行移動）を表現',
          '合成は積、適用は $\\hat{q}\\hat{p}\\hat{q}^*$',
          'DLB（Dual Quaternion Linear Blending）：LBSのキャンディーラッパー問題を解決',
          'ゲーム応用：キャラクタースキニング、ロボットアーム制御、モーションブレンディング'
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
        title: '35日間の学習を振り返る',
        content: `
          <p>35日間で、数の体系から始まり、ベクトル、行列、固有値、回転、そしてゲーム応用まで一貫した数学体系を学びました。ここで全体を俯瞰し、現代のゲームエンジンでどう使われているかを整理します。</p>
          <div class="important">
            <strong>35日間のカリキュラム：</strong>
            <ul>
              <li><strong>Unit 1（Day 1-5）：</strong>数の拡張、指数・対数、三角関数、オイラーの公式、複素数の行列表現</li>
              <li><strong>Unit 2（Day 6-11）：</strong>ベクトル基本、内積、外積、一次独立、体積、部分空間</li>
              <li><strong>Unit 3（Day 12-19）：</strong>行列、行列積、掃き出し法、行列式、線形変換、逆行列、直交行列、基底変換</li>
              <li><strong>Unit 4（Day 20-25）：</strong>固有値、対角化、対称行列、二次形式、アフィン変換</li>
              <li><strong>Unit 5（Day 26-30）：</strong>3D回転、オイラー角、ロドリゲス、クォータニオン、SLERP</li>
              <li><strong>Unit 6（Day 31-35）：</strong>重心座標、SVD、ベジェ曲線、双対クォータニオン、まとめ</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ゲームエンジンでの数学の使われ方',
        content: `
          <p>ゲームエンジン（Unity, Unreal Engine, Godot等）の各システムと対応する数学を整理します：</p>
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
              <td>4×4行列、TRS、クォータニオン</td>
              <td>Day 25, 29-30</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">アニメーション</td>
              <td>SLERP、ベジェ曲線、DLBスキニング</td>
              <td>Day 30, 33-34</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">衝突判定</td>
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
        title: '変換の階層構造：シーングラフ',
        content: `
          <p>ゲームエンジンの核心的なデータ構造が<strong>シーングラフ</strong>（Transform Hierarchy）です：</p>
          <ul>
            <li>各オブジェクトがローカル変換（TRS）を持つ</li>
            <li>親子関係でツリー構造を形成</li>
            <li>ワールド変換 = 親のワールド変換 × 自分のローカル変換</li>
          </ul>
          <div class="formula-block">
            $$M_{\\text{world}} = M_{\\text{parent}} \\cdot M_{\\text{local}} = M_{\\text{root}} \\cdot M_{1} \\cdot M_{2} \\cdots M_{\\text{self}}$$
          </div>
          <p>例えば、車（親）の上のアンテナ（子）は、車が移動・回転すると一緒に動きます。行列の積による変換の合成が、この自然な階層構造を可能にしています。</p>
          <div class="note">
            <strong>実装上のTip：</strong>
            <ul>
              <li>姿勢はクォータニオンで保持（ジンバルロック回避、補間の品質）</li>
              <li>最終的な描画時に4×4行列に変換してGPUに渡す</li>
              <li>シーングラフのトラバーサル時に行列を累積</li>
            </ul>
          </div>
        `
      },
      {
        type: 'lesson',
        title: '表現の選択ガイドと次のステップ',
        content: `
          <p><strong>回転の表現方法の選択：</strong></p>
          <table style="width:100%; border-collapse:collapse; margin:12px 0;">
            <tr style="border-bottom:2px solid var(--border)">
              <th style="padding:8px; text-align:left">表現</th>
              <th style="padding:8px; text-align:left">利点</th>
              <th style="padding:8px; text-align:left">欠点</th>
              <th style="padding:8px; text-align:left">用途</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">オイラー角</td>
              <td>直感的、3パラメータ</td>
              <td>ジンバルロック</td>
              <td>UI表示、入力</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">回転行列</td>
              <td>ベクトル変換が直接的</td>
              <td>9要素、正規化ドリフト</td>
              <td>GPU描画、物理計算</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border)">
              <td style="padding:8px">クォータニオン</td>
              <td>SLERP、コンパクト</td>
              <td>直感的でない</td>
              <td>姿勢保存、補間</td>
            </tr>
            <tr>
              <td style="padding:8px">双対クォータニオン</td>
              <td>回転+平行移動を統一</td>
              <td>やや複雑</td>
              <td>スキニング</td>
            </tr>
          </table>
          <p><strong>さらに学ぶべきトピック：</strong></p>
          <ul>
            <li><strong>テンソル代数：</strong>応力・歪み、一般相対性理論、機械学習</li>
            <li><strong>リー群・リー代数：</strong>ロボティクスの運動学、SLAM</li>
            <li><strong>幾何代数（Geometric Algebra）：</strong>クォータニオンの一般化、統一的な幾何学の枠組み</li>
            <li><strong>数値線形代数：</strong>大規模疎行列、反復法（CG法等）、GPU上の線形代数</li>
          </ul>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '最後に、行列変換を自由に探索しましょう。これまで学んだすべての変換（回転、拡大、せん断、反転）を試してみてください。',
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
            explanation: 'クォータニオンは4パラメータでコンパクト、ジンバルロックなし、SLERP可能で、姿勢保存に最適です。'
          },
          {
            type: 'mc',
            question: 'MVPパイプラインの正しい順序は？',
            options: ['View → Model → Projection', 'Model → View → Projection', 'Projection → View → Model', 'Model → Projection → View'],
            answer: 1,
            explanation: 'ローカル座標にModel行列 → ワールド座標にView行列 → カメラ座標にProjection行列 → クリップ座標。'
          },
          {
            type: 'mc',
            question: '内積 $\\vec{n} \\cdot \\vec{l}$ がゲームのレンダリングで使われる場面は？',
            options: ['テクスチャ圧縮', 'ランバート拡散反射のライティング計算', '音声処理', 'AI経路探索'],
            answer: 1,
            explanation: 'ランバートの余弦法則：拡散反射の明るさは法線と光方向の内積 $\\max(0, \\vec{n} \\cdot \\vec{l})$ に比例します。'
          },
          {
            type: 'mc',
            question: '以下のうち、線形変換でないものは？',
            options: ['回転', '拡大縮小', '平行移動', 'せん断'],
            answer: 2,
            explanation: '平行移動は $f(\\vec{0}) \\neq \\vec{0}$ なので線形変換ではありません。ホモジニアス座標で行列に埋め込みます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '35日間で数の拡張からゲーム応用まで、線形代数の全体像を学習',
          'ゲームエンジンの各システム（物理、レンダリング、アニメーション）は線形代数が基盤',
          'シーングラフ：行列の積による変換の階層的合成',
          '表現の選択：用途に応じてオイラー角/行列/クォータニオン/双対クォータニオンを使い分ける',
          '次のステップ：テンソル代数、リー群、幾何代数、数値線形代数へ'
        ]
      }
    ]
  }

};

export default days;
