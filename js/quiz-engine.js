import { markDayCompleted } from './progress.js';

export function buildQuiz(section, dayNumber) {
  const el = document.createElement('div');
  el.className = 'quiz-section';

  const h3 = document.createElement('h3');
  h3.textContent = '練習問題';
  el.appendChild(h3);

  const questions = section.questions;
  const state = { answers: new Array(questions.length).fill(null), submitted: false };

  questions.forEach((q, qi) => {
    const qEl = document.createElement('div');
    qEl.className = 'quiz-question';
    qEl.dataset.index = qi;

    const qText = document.createElement('div');
    qText.className = 'quiz-question-text';
    qText.innerHTML = `<strong>Q${qi + 1}.</strong> ${q.question}`;
    qEl.appendChild(qText);

    switch (q.type) {
      case 'mc':
        qEl.appendChild(buildMC(q, qi, state));
        break;
      case 'tf':
        qEl.appendChild(buildTF(q, qi, state));
        break;
      case 'numeric':
        qEl.appendChild(buildNumeric(q, qi, state));
        break;
      case 'matrix':
        qEl.appendChild(buildMatrix(q, qi, state));
        break;
      default:
        qEl.appendChild(buildMC(q, qi, state));
    }

    // Hint button
    if (q.hint) {
      const hintBtn = document.createElement('button');
      hintBtn.className = 'quiz-hint-btn';
      hintBtn.textContent = 'ヒントを見る';
      const hintDiv = document.createElement('div');
      hintDiv.className = 'quiz-hint hidden';
      hintDiv.innerHTML = q.hint;
      hintBtn.addEventListener('click', () => {
        hintDiv.classList.toggle('hidden');
        hintBtn.textContent = hintDiv.classList.contains('hidden') ? 'ヒントを見る' : 'ヒントを隠す';
      });
      qEl.appendChild(hintBtn);
      qEl.appendChild(hintDiv);
    }

    // Explanation placeholder
    const explDiv = document.createElement('div');
    explDiv.className = 'quiz-explanation hidden';
    explDiv.dataset.index = qi;
    qEl.appendChild(explDiv);

    el.appendChild(qEl);
  });

  // Submit button
  const submitBtn = document.createElement('button');
  submitBtn.className = 'quiz-submit';
  submitBtn.textContent = '回答を確認する';
  submitBtn.addEventListener('click', () => {
    if (state.submitted) return;
    state.submitted = true;
    submitBtn.disabled = true;

    let score = 0;
    questions.forEach((q, qi) => {
      const correct = checkAnswer(q, state.answers[qi]);
      if (correct) score++;
      showFeedback(el, q, qi, correct);
    });

    // Score display
    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'quiz-score ' + (score >= questions.length * 0.6 ? 'pass' : 'fail');
    scoreDiv.textContent = `スコア: ${score} / ${questions.length}`;
    el.appendChild(scoreDiv);

    markDayCompleted(dayNumber, score, questions.length);

    // Re-render math in explanations
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    }
  });
  el.appendChild(submitBtn);

  return el;
}

function buildMC(q, qi, state) {
  const ul = document.createElement('ul');
  ul.className = 'quiz-options';
  q.options.forEach((opt, oi) => {
    const li = document.createElement('li');
    li.className = 'quiz-option';
    li.dataset.qi = qi;
    li.dataset.oi = oi;

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = `q${qi}`;
    radio.value = oi;

    const label = document.createElement('span');
    label.innerHTML = opt;

    li.append(radio, label);
    li.addEventListener('click', () => {
      if (state.submitted) return;
      ul.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
      li.classList.add('selected');
      radio.checked = true;
      state.answers[qi] = oi;
    });
    ul.appendChild(li);
  });
  return ul;
}

function buildTF(q, qi, state) {
  const opts = ['正しい (True)', '誤り (False)'];
  q.options = opts;
  q._tfMode = true;
  return buildMC({ ...q, options: opts }, qi, state);
}

function buildNumeric(q, qi, state) {
  const div = document.createElement('div');
  const input = document.createElement('input');
  input.type = 'number';
  input.step = 'any';
  input.className = 'quiz-input';
  input.placeholder = '数値を入力';
  input.addEventListener('input', () => {
    state.answers[qi] = parseFloat(input.value);
  });
  div.appendChild(input);
  return div;
}

function buildMatrix(q, qi, state) {
  const div = document.createElement('div');
  const rows = q.rows || 2;
  const cols = q.cols || 2;
  const grid = document.createElement('div');
  grid.className = 'matrix-input-grid';
  grid.style.gridTemplateColumns = `repeat(${cols}, 60px)`;

  const values = Array.from({ length: rows }, () => new Array(cols).fill(0));
  state.answers[qi] = values;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const input = document.createElement('input');
      input.type = 'number';
      input.step = 'any';
      input.value = '';
      input.placeholder = '0';
      const rr = r, cc = c;
      input.addEventListener('input', () => {
        values[rr][cc] = parseFloat(input.value) || 0;
      });
      grid.appendChild(input);
    }
  }
  div.appendChild(grid);
  return div;
}

function checkAnswer(q, answer) {
  if (answer === null || answer === undefined) return false;

  switch (q.type) {
    case 'mc':
    case 'tf':
      return answer === q.answer;
    case 'numeric': {
      const tol = q.tolerance || 0.01;
      return Math.abs(answer - q.answer) <= tol;
    }
    case 'matrix': {
      if (!Array.isArray(answer) || !Array.isArray(q.answer)) return false;
      const tol = q.tolerance || 0.01;
      for (let r = 0; r < q.answer.length; r++) {
        for (let c = 0; c < q.answer[r].length; c++) {
          if (Math.abs((answer[r]?.[c] || 0) - q.answer[r][c]) > tol) return false;
        }
      }
      return true;
    }
    default:
      return answer === q.answer;
  }
}

function showFeedback(container, q, qi, correct) {
  const explDiv = container.querySelector(`.quiz-explanation[data-index="${qi}"]`);
  if (!explDiv) return;
  explDiv.classList.remove('hidden');
  explDiv.className = `quiz-explanation ${correct ? 'correct' : 'incorrect'}`;
  const icon = correct ? '&#10004;' : '&#10008;';
  const label = correct ? '正解!' : '不正解';
  explDiv.innerHTML = `<strong>${icon} ${label}</strong>` +
    (q.explanation ? `<br>${q.explanation}` : '');

  // Highlight MC options
  if (q.type === 'mc' || q.type === 'tf') {
    const qEl = container.querySelector(`.quiz-question[data-index="${qi}"]`);
    if (!qEl) return;
    qEl.querySelectorAll('.quiz-option').forEach((opt, oi) => {
      if (oi === q.answer) opt.classList.add('correct');
      else if (opt.classList.contains('selected')) opt.classList.add('incorrect');
    });
  }

  // Highlight numeric/matrix inputs
  if (q.type === 'numeric') {
    const input = container.querySelector(`.quiz-question[data-index="${qi}"] .quiz-input`);
    if (input) input.classList.add(correct ? 'correct' : 'incorrect');
  }
}
