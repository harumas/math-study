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
        title: '2D回転行列の復習',
        content: `
          <p>Day 3で学んだ加法定理から2D回転行列を導出しました。点 $(x, y) = (r\\cos\\alpha, r\\sin\\alpha)$ を角度 $\\theta$ 回転すると：</p>
          <div class="formula-block">
            $$R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{pmatrix}$$
          </div>
          <p>この行列は<strong>直交行列</strong>（$R^\\top R = I$）で、$\\det(R) = 1$ です。</p>
          <p>2D回転の性質：</p>
          <ul>
            <li>$R(\\theta_1)R(\\theta_2) = R(\\theta_1 + \\theta_2)$（回転の合成は角度の加算）</li>
            <li>$R^{-1}(\\theta) = R(-\\theta) = R^\\top(\\theta)$</li>
            <li>2D回転は<strong>可換</strong>：$R(\\theta_1)R(\\theta_2) = R(\\theta_2)R(\\theta_1)$</li>
          </ul>
          <div class="note">
            2D回転が可換であることは自明に思えますが、3D回転は<strong>一般に非可換</strong>です。これが3D回転を難しくする根本的な理由です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '3D基本回転行列',
        content: `
          <p>3次元では各座標軸まわりの回転行列が定義されます：</p>
          <div class="formula-block">
            $$R_x(\\theta) = \\begin{pmatrix}1&0&0\\\\0&\\cos\\theta&-\\sin\\theta\\\\0&\\sin\\theta&\\cos\\theta\\end{pmatrix}$$
          </div>
          <div class="formula-block">
            $$R_y(\\theta) = \\begin{pmatrix}\\cos\\theta&0&\\sin\\theta\\\\0&1&0\\\\-\\sin\\theta&0&\\cos\\theta\\end{pmatrix}$$
          </div>
          <div class="formula-block">
            $$R_z(\\theta) = \\begin{pmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{pmatrix}$$
          </div>
          <div class="important">
            <strong>構造のパターン：</strong>回転軸に対応する行と列は単位行列と同じ。
            残りの2×2部分が2D回転行列になっています。<br>
            <strong>注意：</strong>$R_y$ の符号が他と異なる（$\\sin\\theta$ の位置が逆）のは、右手系の座標で巡回的に $(y, z), (z, x), (x, y)$ と取るためです。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '能動変換と受動変換',
        content: `
          <p>SEGAの教材で強調されている重要な区別です：</p>
          <div class="important">
            <strong>能動変換（Active）：</strong>座標系は固定して、物体（ベクトル）を回転させる。<br>
            <strong>受動変換（Passive）：</strong>物体は固定して、座標系（基底）を回転させる。
          </div>
          <p>数学的には、能動変換の行列 $R$ に対して、受動変換は $R^\\top = R^{-1}$（逆回転）になります。つまり：</p>
          <ul>
            <li>物体を反時計回りに $\\theta$ 回す ＝ 座標系を時計回りに $\\theta$ 回す</li>
            <li>同じ結果を得るための行列が転置の関係</li>
          </ul>
          <p>ゲームエンジンでは、Model行列は能動変換（オブジェクトを動かす）、View行列は受動変換（カメラ＝座標系を動かす → カメラの逆行列）です。</p>
        `
      },
      {
        type: 'lesson',
        title: '回転の非可換性',
        content: `
          <p>3D回転の最も重要な性質は<strong>非可換性</strong>です。つまり一般に $R_x R_y \\neq R_y R_x$ です。</p>
          <p><strong>具体例：</strong>本を手に持って試してみましょう：</p>
          <ol>
            <li>X軸（左右）まわりに90°回転 → Y軸（上下）まわりに90°回転</li>
            <li>Y軸まわりに90°回転 → X軸まわりに90°回転</li>
          </ol>
          <p>結果が異なります！これは行列の積が非可換であることの直接的な帰結です。</p>
          <div class="note">
            <strong>数学的背景：</strong>3D回転群 $\\mathrm{SO}(3)$ は非可換群（非アーベル群）です。
            2D回転群 $\\mathrm{SO}(2)$ は可換群です。
            この非可換性が、ジンバルロック（Day 27）や、クォータニオン（Day 29-30）が必要になる本質的な理由です。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '2D回転行列を試してみましょう。a₁₁=a₂₂=cosθ, a₁₂=-sinθ, a₂₁=sinθ と設定して、角度を変化させてみてください。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: '$R_y(\\theta)$ で $\\sin\\theta$ の符号が $R_x, R_z$ と異なる理由は？',
            options: ['計算ミス', '右手系で巡回順序 $(y,z),(z,x),(x,y)$ を取るため', '$y$ 軸が特別だから', '物理法則の制約'],
            answer: 1,
            explanation: '右手系の座標で各軸を巡回的に取ると、$R_y$ は $(z, x)$ 平面の回転なので符号が反転します。'
          },
          {
            type: 'tf',
            question: '3D回転は一般に可換である（順序を入れ替えても結果が同じ）',
            answer: 1,
            explanation: '3D回転は非可換です。$R_x R_y \\neq R_y R_x$ が一般に成り立ちます。'
          },
          {
            type: 'mc',
            question: '能動変換で物体を $\\theta$ 回転する行列 $R$ に対し、同じ結果を受動変換で得る行列は？',
            options: ['$R$', '$R^\\top$', '$R^2$', '$2R$'],
            answer: 1,
            explanation: '受動変換（座標系の回転）は能動変換の逆。直交行列なので $R^{-1} = R^\\top$。'
          },
          {
            type: 'mc',
            question: '回転行列が満たす条件の組み合わせは？',
            options: ['$R^\\top R = I$ かつ $\\det R = 1$', '$R^\\top R = I$ かつ $\\det R = -1$', '$R^2 = I$', '$R + R^\\top = I$'],
            answer: 0,
            explanation: '回転行列は直交行列 ($R^\\top R = I$) で $\\det R = 1$（向き保存）。$\\det = -1$ は鏡映を含みます。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '3D基本回転行列 $R_x, R_y, R_z$：各軸まわりの回転。$R_y$ は符号に注意',
          '回転行列の性質：直交行列 $R^\\top R = I$、$\\det R = 1$、$R^{-1} = R^\\top$',
          '能動変換（物体を回す）vs 受動変換（座標系を回す）：行列は互いに転置',
          '3D回転は<strong>非可換</strong>：順序が結果に影響する（2D回転は可換）',
          '非可換性がジンバルロック・クォータニオン導入の本質的理由'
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
        title: 'オイラー角の定義',
        content: `
          <p><strong>オイラー角</strong>は、3つの角度の組で任意の3D回転を表す方法です。いくつかの規約がありますが、代表的なものを紹介します。</p>
          <div class="important">
            <strong>ZYZ規約（古典的オイラー角）：</strong>
            <ol>
              <li>$Z$ 軸まわりに角度 $\\alpha$ 回転</li>
              <li>（新しい）$Y'$ 軸まわりに角度 $\\beta$ 回転</li>
              <li>（新しい）$Z''$ 軸まわりに角度 $\\gamma$ 回転</li>
            </ol>
            $$R = R_z(\\alpha)R_y(\\beta)R_z(\\gamma)$$
          </div>
          <div class="important">
            <strong>Tait-Bryan角（航空宇宙規約）：</strong>ゲーム開発ではこちらが一般的：
            <ul>
              <li><strong>Yaw（ヨー）$\\psi$</strong>：$Y$ 軸まわり（左右旋回）</li>
              <li><strong>Pitch（ピッチ）$\\theta$</strong>：$X$ 軸まわり（上下首振り）</li>
              <li><strong>Roll（ロール）$\\phi$</strong>：$Z$ 軸まわり（傾き）</li>
            </ul>
            $$R = R_y(\\psi)R_x(\\theta)R_z(\\phi)$$
          </div>
          <p>オイラー角は人間にとって直感的（「右に30°向いて、上に15°向く」）で、パラメータが3つと最小限なのが利点です。</p>
        `
      },
      {
        type: 'lesson',
        title: 'ジンバルロック',
        content: `
          <p><strong>ジンバルロック</strong>（Gimbal Lock）は、オイラー角の致命的な欠点です。</p>
          <div class="important">
            <strong>ジンバルロックとは：</strong>2番目の回転角が特定の値（Tait-Bryanでは $\\theta = \\pm 90°$）になると、
            1番目と3番目の回転軸が重なり、<strong>1自由度を失う</strong>現象。
          </div>
          <p>Tait-Bryan角で $\\theta = 90°$（真上を向いた状態）のとき：</p>
          <div class="formula-block">
            $$R = R_y(\\psi)R_x(90°)R_z(\\phi)$$
          </div>
          <p>$R_x(90°) = \\begin{pmatrix}1&0&0\\\\0&0&-1\\\\0&1&0\\end{pmatrix}$ を代入して計算すると、結果は $\\psi + \\phi$ にしか依存しなくなります。つまり $\\psi$ と $\\phi$ を個別に変えても効果が同じ方向の回転にしかならず、ある方向への回転が表現できなくなります。</p>
          <div class="note">
            <strong>なぜ避けられない？</strong>位相幾何学（トポロジー）的に、3D回転群 $\\mathrm{SO}(3)$ を3つの角度パラメータで<strong>特異点なしに</strong>パラメトライズすることは不可能です。
            これは「毛玉の定理」（hairy ball theorem）と関連する深い数学的事実です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ジンバルロックの実例と回避',
        content: `
          <p><strong>歴史的事例：</strong></p>
          <ul>
            <li>アポロ11号：ジャイロスコープのジンバルロックを避けるため、パイロットは特定の姿勢を回避する必要があった</li>
            <li>初期の3Dゲーム：カメラが真上/真下を向くと操作が破綻する問題</li>
          </ul>
          <p><strong>回避策：</strong></p>
          <ul>
            <li><strong>クォータニオン</strong>（Day 29-30）：4パラメータで特異点なし → 最も一般的な解</li>
            <li><strong>回転行列</strong>：9パラメータ（6つの拘束条件）→ 特異点なしだが冗長</li>
            <li><strong>回転ベクトル</strong>（Day 28）：3パラメータだが $\\theta = 0$ 付近で特異</li>
          </ul>
          <div class="note">
            <strong>ゲームエンジンの実装：</strong>Unity も Unreal Engine も内部的にはクォータニオンで姿勢を管理し、ユーザーインターフェースではオイラー角を表示しています。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '2D回転行列を設定して回転を確認しましょう。ジンバルロックは3D特有の問題ですが、回転行列の性質を2Dで体感できます。',
        config: { width: 600, height: 400, initialMatrix: [[1, 0], [0, 1]] }
      },
      {
        type: 'quiz',
        questions: [
          {
            type: 'mc',
            question: 'ジンバルロックが発生する根本的な原因は？',
            options: ['計算の丸め誤差', '3パラメータでSO(3)を特異点なしにパラメトライズできないこと', '行列の非可換性', 'コンピュータの浮動小数点精度'],
            answer: 1,
            explanation: '位相幾何学的に、3D回転群を3つの角度で特異点なしに覆うことは不可能です。'
          },
          {
            type: 'mc',
            question: 'ゲームエンジン（Unity, Unreal）が内部的に姿勢管理に使う表現は？',
            options: ['オイラー角', '回転行列', 'クォータニオン', '回転ベクトル'],
            answer: 2,
            explanation: 'クォータニオンは4パラメータで特異点がなく、補間も滑らかなため、ゲームエンジンの標準です。'
          },
          {
            type: 'tf',
            question: 'Tait-Bryan角のジンバルロックは Pitch が ±90° のとき発生する',
            answer: 0,
            explanation: '2番目の回転角（Pitch）が $\\pm 90°$ になると、YawとRollの回転軸が重なりジンバルロックが起きます。'
          },
          {
            type: 'mc',
            question: 'Tait-Bryan角の Yaw-Pitch-Roll はそれぞれどの軸まわり？',
            options: ['X-Y-Z', 'Y-X-Z', 'Z-Y-X', 'Z-X-Y'],
            answer: 1,
            explanation: 'Yaw = Y軸（左右旋回）、Pitch = X軸（上下）、Roll = Z軸（傾き）で Y-X-Z です。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'オイラー角：3つの角度で3D回転を表現。人間にとって直感的',
          'Tait-Bryan角（Yaw-Pitch-Roll）がゲーム開発で一般的',
          'ジンバルロック：2番目の角が特定値で1自由度を失う致命的問題',
          'トポロジー的に3パラメータでの特異点回避は不可能',
          '解決策：クォータニオン（4パラメータ、特異点なし）'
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
        title: '軸角度表現',
        content: `
          <p>Day 24のオイラーの回転定理から、任意の3D回転は<strong>1つの軸</strong>まわりの<strong>1つの角度</strong>の回転で表現できます。</p>
          <div class="formula-block">
            $$\\text{回転} = (\\hat{n}, \\theta) \\qquad \\hat{n}: \\text{単位回転軸}, \\; \\theta: \\text{回転角}$$
          </div>
          <p>これを1つのベクトルにまとめたものが<strong>回転ベクトル</strong>です：</p>
          <div class="formula-block">
            $$\\vec{\\omega} = \\theta\\hat{n}$$
          </div>
          <p>方向が回転軸、大きさが回転角を表します。3パラメータで回転を表現でき、物理的に自然な表現です（角速度ベクトルと同じ構造）。</p>
        `
      },
      {
        type: 'lesson',
        title: '歪対称行列（交代行列）',
        content: `
          <p>ロドリゲスの公式には<strong>歪対称行列</strong>（skew-symmetric matrix）が登場します。ベクトル $\\hat{n} = (n_1, n_2, n_3)^\\top$ に対して：</p>
          <div class="formula-block">
            $$[\\hat{n}]_\\times = \\begin{pmatrix}0&-n_3&n_2\\\\n_3&0&-n_1\\\\-n_2&n_1&0\\end{pmatrix}$$
          </div>
          <p>この行列は外積を行列積として表現するためのものです：</p>
          <div class="formula-block">
            $$\\hat{n} \\times \\vec{v} = [\\hat{n}]_\\times \\vec{v}$$
          </div>
          <div class="note">
            <strong>歪対称行列の性質：</strong>
            $[\\hat{n}]_\\times^\\top = -[\\hat{n}]_\\times$（転置が負号）、トレースは0、固有値は純虚数（$0, \\pm i|\\hat{n}|$）。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ロドリゲスの回転公式',
        content: `
          <p>単位ベクトル $\\hat{n}$ まわりに角度 $\\theta$ 回転する行列 $R$ は：</p>
          <div class="formula-block">
            $$R = I + \\sin\\theta\\,[\\hat{n}]_\\times + (1 - \\cos\\theta)\\,[\\hat{n}]_\\times^2$$
          </div>
          <p>これが<strong>ロドリゲスの回転公式</strong>です。各項の幾何学的意味：</p>
          <ul>
            <li>$I$：元のベクトルをそのまま保持する成分</li>
            <li>$\\sin\\theta\\,[\\hat{n}]_\\times$：回転軸に垂直な面内での「正弦」方向の変位</li>
            <li>$(1 - \\cos\\theta)\\,[\\hat{n}]_\\times^2$：「余弦」方向の補正</li>
          </ul>
          <div class="important">
            <strong>行列指数関数との関係：</strong>
            $$R = e^{\\theta[\\hat{n}]_\\times} = \\sum_{k=0}^{\\infty}\\frac{(\\theta[\\hat{n}]_\\times)^k}{k!}$$
            テイラー展開を $\\sin, \\cos$ でまとめるとロドリゲスの公式が得られます。
            これは回転群 $\\mathrm{SO}(3)$（リー群）とその接空間（リー代数）$\\mathfrak{so}(3)$（歪対称行列の集合）を結ぶ<strong>指数写像</strong>です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'ベクトルの回転の直接計算',
        content: `
          <p>行列を作らずに、ベクトル $\\vec{v}$ を軸 $\\hat{n}$ まわりに $\\theta$ 回転した結果を直接計算する公式もあります：</p>
          <div class="formula-block">
            $$\\vec{v}' = \\vec{v}\\cos\\theta + (\\hat{n} \\times \\vec{v})\\sin\\theta + \\hat{n}(\\hat{n} \\cdot \\vec{v})(1 - \\cos\\theta)$$
          </div>
          <p>各項の意味：</p>
          <ul>
            <li>$\\hat{n}(\\hat{n} \\cdot \\vec{v})$：$\\vec{v}$ の回転軸方向成分（これは回転しない）</li>
            <li>残りの2項：軸に垂直な面内での回転</li>
          </ul>
          <div class="note">
            <strong>計算コスト：</strong>回転行列（9要素の行列積 → 9乗算 + 6加算 per ベクトル）に対し、
            ロドリゲスのベクトル形式は外積2回 + 内積1回。少数のベクトルを回転するなら行列を作らない方が効率的です。
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'matrix-transform',
        instructions: '回転行列を設定して変換を確認しましょう。例えば45°回転なら a₁₁=a₂₂=0.707, a₁₂=-0.707, a₂₁=0.707 です。',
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
            explanation: '$[\\hat{n}]_\\times \\vec{v} = \\hat{n} \\times \\vec{v}$ で、外積を行列積として表現します。'
          },
          {
            type: 'mc',
            question: 'ロドリゲスの公式 $R = I + \\sin\\theta[\\hat{n}]_\\times + (1-\\cos\\theta)[\\hat{n}]_\\times^2$ の行列指数表現は？',
            options: ['$R = \\ln(\\theta[\\hat{n}]_\\times)$', '$R = e^{\\theta[\\hat{n}]_\\times}$', '$R = (\\theta[\\hat{n}]_\\times)^e$', '$R = I + \\theta[\\hat{n}]_\\times$'],
            answer: 1,
            explanation: 'ロドリゲスの公式は行列指数関数 $e^{\\theta\\Omega}$ のテイラー展開を $\\sin, \\cos$ でまとめたものです。'
          },
          {
            type: 'tf',
            question: '歪対称行列 $\\Omega$ は $\\Omega^\\top = -\\Omega$ を満たす',
            answer: 0,
            explanation: '歪対称行列（交代行列）の定義そのものです。対角成分は0で、転置すると符号が反転します。'
          },
          {
            type: 'numeric',
            question: '$Z$ 軸 $\\hat{n} = (0, 0, 1)^\\top$ まわりに $90°$ 回転。$R$ の $(1,2)$ 成分（1行2列）は？',
            answer: -1,
            tolerance: 0.01,
            hint: '$R_z(90°)$ の $(1,2)$ 成分は $-\\sin 90° = -1$',
            explanation: '$R_z(90°) = \\begin{pmatrix}0&-1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$ の (1,2) 成分は $-1$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '軸角度表現：単位軸 $\\hat{n}$ と角度 $\\theta$ で回転を表す。回転ベクトル $\\vec{\\omega} = \\theta\\hat{n}$',
          '歪対称行列 $[\\hat{n}]_\\times$：外積 $\\hat{n} \\times \\vec{v}$ を行列積 $[\\hat{n}]_\\times\\vec{v}$ として表現',
          'ロドリゲスの公式：$R = I + \\sin\\theta[\\hat{n}]_\\times + (1-\\cos\\theta)[\\hat{n}]_\\times^2$',
          '行列指数関数：$R = e^{\\theta[\\hat{n}]_\\times}$ → リー群とリー代数の橋渡し',
          'ベクトル直接回転：行列を作らない公式もある（少数ベクトルで効率的）'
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
        title: 'ハミルトンの発見',
        content: `
          <p>SEGAの教材では「ハミルトンの劇場」として紹介されるエピソードです。</p>
          <p>1843年、アイルランドの数学者<strong>ウィリアム・ローワン・ハミルトン</strong>は、複素数（2次元の数）を3次元に拡張しようとしていました。複素数の掛け算が2D回転を表すなら、「3D版の複素数」で3D回転が表せるはずだと考えたのです。</p>
          <p>しかし、3次元の数（トリプレット）では<strong>乗法の結合法則と除法の両立が不可能</strong>であることに気づきました。</p>
          <div class="important">
            <strong>転換点：</strong>ハミルトンは4次元に拡張する必要があると悟りました。
            散歩中にブルーム橋で $i^2 = j^2 = k^2 = ijk = -1$ という関係式を発見し、
            興奮のあまり橋の石に刻み込んだという有名なエピソードがあります。
          </div>
          <p>こうして<strong>クォータニオン</strong>（四元数）が誕生しました。</p>
        `
      },
      {
        type: 'lesson',
        title: 'クォータニオンの定義',
        content: `
          <p>クォータニオンは4つの成分を持つ数です：</p>
          <div class="formula-block">
            $$q = w + xi + yj + zk$$
          </div>
          <p>$w$ を<strong>スカラー部</strong>（実部）、$(x, y, z)$ を<strong>ベクトル部</strong>（虚部）と呼びます。簡潔に：</p>
          <div class="formula-block">
            $$q = (w, \\vec{v}) \\qquad \\vec{v} = (x, y, z)$$
          </div>
          <p>基本単位の乗法規則：</p>
          <div class="formula-block">
            $$i^2 = j^2 = k^2 = ijk = -1$$
          </div>
          <p>ここから導かれる積の規則：</p>
          <div class="formula-block">
            $$ij = k, \\; jk = i, \\; ki = j \\qquad ji = -k, \\; kj = -i, \\; ik = -j$$
          </div>
          <div class="note">
            <strong>外積との関係：</strong>$i, j, k$ の積の規則は、標準基底ベクトルの外積 $\\vec{e}_1 \\times \\vec{e}_2 = \\vec{e}_3$ と同じ循環構造です。
            ただしクォータニオン積は<strong>非可換</strong>（$ij = k$ だが $ji = -k$）です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'クォータニオンの演算',
        content: `
          <p>$q_1 = (w_1, \\vec{v}_1)$, $q_2 = (w_2, \\vec{v}_2)$ に対して：</p>
          <p><strong>加法：</strong></p>
          <div class="formula-block">
            $$q_1 + q_2 = (w_1 + w_2, \\vec{v}_1 + \\vec{v}_2)$$
          </div>
          <p><strong>乗法（グラスマン積）：</strong></p>
          <div class="formula-block">
            $$q_1 q_2 = (w_1 w_2 - \\vec{v}_1 \\cdot \\vec{v}_2, \\; w_1\\vec{v}_2 + w_2\\vec{v}_1 + \\vec{v}_1 \\times \\vec{v}_2)$$
          </div>
          <div class="important">
            <strong>非可換性：</strong>外積 $\\vec{v}_1 \\times \\vec{v}_2$ の項があるため、一般に $q_1 q_2 \\neq q_2 q_1$。
            これは3D回転の非可換性を正確に反映しています。
          </div>
          <p><strong>共役・ノルム・逆元：</strong></p>
          <div class="formula-block">
            $$q^* = (w, -\\vec{v}) \\qquad |q| = \\sqrt{w^2 + x^2 + y^2 + z^2} \\qquad q^{-1} = \\frac{q^*}{|q|^2}$$
          </div>
          <p>$|q| = 1$ の場合（単位クォータニオン）、$q^{-1} = q^*$ と簡単になります。</p>
        `
      },
      {
        type: 'lesson',
        title: '単位クォータニオンと回転の表現',
        content: `
          <p>$|q| = 1$ を満たすクォータニオンを<strong>単位クォータニオン</strong>と呼びます。軸 $\\hat{n}$、角度 $\\theta$ の回転は：</p>
          <div class="formula-block">
            $$q = \\cos\\frac{\\theta}{2} + \\sin\\frac{\\theta}{2}(n_x i + n_y j + n_z k) = \\left(\\cos\\frac{\\theta}{2}, \\; \\sin\\frac{\\theta}{2}\\hat{n}\\right)$$
          </div>
          <div class="note">
            <strong>なぜ $\\theta/2$ ？</strong>これは Day 30 で学ぶ回転公式 $\\vec{v}' = q\\vec{v}q^{-1}$ から必然的に出てきます。
            $q$ が両側から作用するため、角度が半分ずつ「使われる」のです。
          </div>
          <p><strong>例：</strong>$Z$ 軸まわりに $90°$ 回転するクォータニオン：</p>
          <div class="formula-block">
            $$q = \\cos 45° + \\sin 45°\\,k = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}k = \\left(\\frac{\\sqrt{2}}{2}, \\; 0, 0, \\frac{\\sqrt{2}}{2}\\right)$$
          </div>
        `
      },
      {
        type: 'visualization',
        vizType: 'unit-circle',
        instructions: '単位円上の複素数が2D回転を表すように、単位クォータニオン（4D単位球面 S³ 上）が3D回転を表します。ここでは複素数の回転を復習しましょう。',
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
            explanation: 'ハミルトンが発見した基本関係式は $i^2 = j^2 = k^2 = ijk = -1$ です。'
          },
          {
            type: 'tf',
            question: 'クォータニオンの積は可換である（$q_1 q_2 = q_2 q_1$）',
            answer: 1,
            explanation: '外積の項があるため一般に非可換です。例えば $ij = k$ だが $ji = -k$。'
          },
          {
            type: 'mc',
            question: '単位クォータニオン $q$ の逆元 $q^{-1}$ は？',
            options: ['$q$', '$-q$', '$q^*$（共役）', '$q^2$'],
            answer: 2,
            explanation: '$|q| = 1$ のとき $q^{-1} = q^* / |q|^2 = q^*$（共役）です。'
          },
          {
            type: 'mc',
            question: '軸 $\\hat{n}$、角度 $\\theta$ の回転を表す単位クォータニオンの角度部分は？',
            options: ['$\\cos\\theta + \\sin\\theta\\hat{n}$', '$\\cos(\\theta/2) + \\sin(\\theta/2)\\hat{n}$', '$\\theta\\hat{n}$', '$\\hat{n}/\\theta$'],
            answer: 1,
            explanation: '回転公式 $q\\vec{v}q^{-1}$ で両側から作用するため、半角 $\\theta/2$ を使います。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          'クォータニオン：$q = w + xi + yj + zk$、ハミルトンが1843年に発見',
          '基本関係式：$i^2 = j^2 = k^2 = ijk = -1$、乗法は<strong>非可換</strong>',
          '積の公式：スカラー部に内積、ベクトル部に外積が出現',
          '単位クォータニオン：$|q| = 1$、逆元 $= $ 共役 $q^*$',
          '回転の表現：$q = (\\cos\\frac{\\theta}{2}, \\sin\\frac{\\theta}{2}\\hat{n})$（半角に注意）'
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
        title: 'クォータニオンによる回転公式',
        content: `
          <p>3Dベクトル $\\vec{v}$ をクォータニオン $q$ で回転する公式：</p>
          <div class="formula-block">
            $$\\vec{v}' = q\\vec{v}q^{-1} = q\\vec{v}q^*$$
          </div>
          <p>ここでベクトル $\\vec{v}$ は「純虚クォータニオン」$(0, \\vec{v})$ として扱います。結果も純虚クォータニオンになり、そのベクトル部が回転後のベクトルです。</p>
          <div class="note">
            <strong>なぜ $q\\vec{v}q^*$ の形？</strong>
            <ul>
              <li>$q\\vec{v}$ だけでは結果が純虚クォータニオンにならない（スカラー部が残る）</li>
              <li>右から $q^*$ を掛けることでスカラー部がキャンセルされる</li>
              <li>この「両側から挟む」操作が自然に角度を半分ずつ使う理由</li>
            </ul>
          </div>
          <p><strong>回転の合成：</strong>回転 $q_1$ の後に $q_2$ を適用するには：</p>
          <div class="formula-block">
            $$\\vec{v}'' = q_2(q_1\\vec{v}q_1^*)q_2^* = (q_2 q_1)\\vec{v}(q_2 q_1)^*$$
          </div>
          <p>つまり合成回転のクォータニオンは $q_{\\text{total}} = q_2 q_1$（積！）です。</p>
        `
      },
      {
        type: 'lesson',
        title: '二重被覆とベルトトリック',
        content: `
          <p>クォータニオンの重要な性質：$q$ と $-q$ は<strong>同じ回転</strong>を表します。</p>
          <div class="formula-block">
            $$(-q)\\vec{v}(-q)^* = (-q)\\vec{v}(-q^*) = q\\vec{v}q^*$$
          </div>
          <p>符号が2つ打ち消し合うので同じ結果になります。つまり、単位クォータニオン空間 $S^3$（4次元球面）から回転群 $\\mathrm{SO}(3)$ への写像は<strong>2対1</strong>です。これを<strong>二重被覆</strong>と呼びます。</p>
          <div class="important">
            <strong>ベルトトリック（SEGA教材で紹介）：</strong>
            ベルトの一端を固定し、他端を $360°$ 回転するとベルトがねじれます（元に戻せない）。
            しかし $720°$ 回転すると、ベルトのねじれが解消できます。
            これは $\\mathrm{SO}(3)$ で $360°$ 回転が単位元に戻らないが、$720°$ で戻ることを示しています。
            クォータニオンでは $360°$ → $q = (-1, \\vec{0}) \\neq (1, \\vec{0})$、$720°$ → $q = (1, \\vec{0})$ です。
          </div>
        `
      },
      {
        type: 'lesson',
        title: '回転行列との変換',
        content: `
          <p>クォータニオン $q = (w, x, y, z)$ から回転行列への変換：</p>
          <div class="formula-block">
            $$R = \\begin{pmatrix}1-2(y^2+z^2) & 2(xy-wz) & 2(xz+wy)\\\\2(xy+wz) & 1-2(x^2+z^2) & 2(yz-wx)\\\\2(xz-wy) & 2(yz+wx) & 1-2(x^2+y^2)\\end{pmatrix}$$
          </div>
          <p>逆変換（回転行列 → クォータニオン）はShepperdの方法が数値的に安定です：</p>
          <ol>
            <li>$\\mathrm{tr}(R) = 3 - 4(x^2+y^2+z^2)$ から $w$ を求めるか、</li>
            <li>対角成分が最大の要素から対応する成分を先に計算</li>
          </ol>
          <div class="note">
            <strong>実装上の注意：</strong>$w \\approx 0$（$180°$ に近い回転）のとき $w$ から計算すると精度が落ちるため、
            最も大きい成分から計算を始めます。
          </div>
        `
      },
      {
        type: 'lesson',
        title: 'SLERP：球面線形補間',
        content: `
          <p>クォータニオンの最大の実用的利点は<strong>滑らかな補間</strong>です。</p>
          <div class="formula-block">
            $$\\mathrm{slerp}(q_1, q_2, t) = \\frac{\\sin((1-t)\\Omega)}{\\sin\\Omega}q_1 + \\frac{\\sin(t\\Omega)}{\\sin\\Omega}q_2$$
          </div>
          <p>ここで $\\cos\\Omega = q_1 \\cdot q_2$（4次元内積）、$t \\in [0, 1]$。</p>
          <div class="important">
            <strong>SLERPの利点：</strong>
            <ul>
              <li><strong>等角速度</strong>：$t$ に対して回転角が線形に変化（一定の角速度で回転）</li>
              <li><strong>最短経路</strong>：2つの姿勢間の最短の大円弧上を補間</li>
              <li>行列の線形補間（LERP）では回転の「大きさ」が歪む</li>
            </ul>
          </div>
          <p><strong>実装上の注意点：</strong></p>
          <ul>
            <li>$q_1 \\cdot q_2 < 0$ のとき、$q_2$ を $-q_2$ に置き換える（最短経路を選ぶ）</li>
            <li>$\\Omega \\approx 0$ のとき、$\\sin\\Omega \\approx 0$ で除算が不安定 → 線形補間（NLERP: 正規化LERP）で代替</li>
          </ul>
          <p><strong>ゲームでの活用：</strong>キャラクターのアニメーション補間、カメラの滑らかな回転、姿勢間のブレンディングに使われます。</p>
        `
      },
      {
        type: 'visualization',
        vizType: 'unit-circle',
        instructions: '単位円上の2点間の補間を考えましょう。SLERP は大円に沿った等速補間で、LERP（直線補間+正規化）よりも一定速度を保ちます。',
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
            explanation: '両側から挟む $q\\vec{v}q^*$ が正しい公式。これにより結果が純虚クォータニオンになります。'
          },
          {
            type: 'tf',
            question: 'クォータニオン $q$ と $-q$ は異なる回転を表す',
            answer: 1,
            explanation: '$(-q)\\vec{v}(-q)^* = q\\vec{v}q^*$ なので同じ回転です（二重被覆）。'
          },
          {
            type: 'mc',
            question: 'SLERPの最大の利点は？',
            options: ['計算が高速', '等角速度で最短経路を補間', 'メモリ消費が少ない', '可換である'],
            answer: 1,
            explanation: 'SLERPは大円弧に沿って等角速度で補間し、2つの回転間の最短経路を通ります。'
          },
          {
            type: 'mc',
            question: '回転 $q_1$ の後に $q_2$ を適用する合成クォータニオンは？',
            options: ['$q_1 + q_2$', '$q_1 q_2$', '$q_2 q_1$', '$q_1^* q_2$'],
            answer: 2,
            explanation: '$q_2(q_1 \\vec{v} q_1^*)q_2^* = (q_2 q_1)\\vec{v}(q_2 q_1)^*$ なので $q_{\\text{total}} = q_2 q_1$。'
          }
        ]
      },
      {
        type: 'summary',
        points: [
          '回転公式：$\\vec{v}\\,\' = q\\vec{v}q^*$（両側から挟む）',
          '二重被覆：$q$ と $-q$ は同じ回転（$360°$ と $720°$ の違い → ベルトトリック）',
          '回転の合成：$q_{\\text{total}} = q_2 q_1$（クォータニオンの積）',
          'SLERP：$\\mathrm{slerp}(q_1, q_2, t)$ で等角速度・最短経路の滑らかな補間',
          'ゲーム応用：アニメーション補間、カメラ回転、姿勢ブレンディング'
        ]
      }
    ]
  }

};

export default days;
