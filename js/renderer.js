import { createVisualization } from './viz-2d.js';
import { buildQuiz } from './quiz-engine.js';

export function renderDay(dayData, container) {
  container.innerHTML = '';

  // Destroy any existing visualizations
  if (container._vizCleanups) {
    container._vizCleanups.forEach(fn => fn());
  }
  container._vizCleanups = [];

  for (const section of dayData.sections) {
    switch (section.type) {
      case 'lesson':
        container.appendChild(renderLesson(section));
        break;
      case 'visualization':
        const vizEl = renderVisualization(section, container._vizCleanups);
        container.appendChild(vizEl);
        break;
      case 'quiz':
        container.appendChild(buildQuiz(section, dayData.day));
        break;
      case 'summary':
        container.appendChild(renderSummary(section));
        break;
    }
  }

  // Render math in all content
  if (window.renderMathInElement) {
    renderMathInElement(container, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
    });
  }
}

function renderLesson(section) {
  const el = document.createElement('div');
  el.className = 'lesson-section';
  if (section.title) {
    const h3 = document.createElement('h3');
    h3.textContent = section.title;
    el.appendChild(h3);
  }
  const content = document.createElement('div');
  content.innerHTML = section.content;
  el.appendChild(content);
  return el;
}

function renderVisualization(section, cleanups) {
  const wrapper = document.createElement('div');
  wrapper.className = 'viz-container';

  if (section.instructions) {
    const inst = document.createElement('p');
    inst.className = 'viz-instructions';
    inst.textContent = section.instructions;
    wrapper.appendChild(inst);
  }

  const canvas = document.createElement('canvas');
  canvas.width = section.config?.width || 600;
  canvas.height = section.config?.height || 400;
  wrapper.appendChild(canvas);

  const controlsDiv = document.createElement('div');
  controlsDiv.className = 'viz-controls';
  wrapper.appendChild(controlsDiv);

  const infoDiv = document.createElement('div');
  infoDiv.className = 'viz-info';
  wrapper.appendChild(infoDiv);

  // Defer viz creation to after DOM insertion
  requestAnimationFrame(() => {
    try {
      const viz = createVisualization(section.vizType, canvas, {
        ...section.config,
        controlsEl: controlsDiv,
        infoEl: infoDiv,
      });
      if (viz && viz.destroy) {
        cleanups.push(() => viz.destroy());
      }
    } catch (e) {
      console.warn('Visualization not available:', section.vizType, e);
      infoDiv.textContent = `可視化「${section.vizType}」を読み込み中...`;
    }
  });

  return wrapper;
}

function renderSummary(section) {
  const el = document.createElement('div');
  el.className = 'summary-section';
  const h3 = document.createElement('h3');
  h3.textContent = 'まとめ';
  el.appendChild(h3);
  const ul = document.createElement('ul');
  for (const point of section.points) {
    const li = document.createElement('li');
    li.innerHTML = point;
    ul.appendChild(li);
  }
  el.appendChild(ul);
  return el;
}
