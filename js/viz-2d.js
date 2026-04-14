// ===== 2D Canvas Visualization Engine =====

const vizRegistry = {};

export function registerViz(name, factory) {
  vizRegistry[name] = factory;
}

export function createVisualization(name, canvas, config) {
  const factory = vizRegistry[name];
  if (!factory) {
    console.warn(`Visualization "${name}" not registered`);
    return null;
  }
  return factory(canvas, config);
}

// ===== Shared Drawing Utilities =====
export class Canvas2D {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.originX = options.originX ?? canvas.width / 2;
    this.originY = options.originY ?? canvas.height / 2;
    this.scale = options.scale ?? 60; // pixels per unit
    this.bgColor = options.bgColor ?? '#0f1626';
    this.gridColor = options.gridColor ?? '#1a2a44';
    this.axisColor = options.axisColor ?? '#3a4a6c';
    this.textColor = options.textColor ?? '#a0a0b0';
    this._animId = null;
    this._pointerHandlers = [];
  }

  // Convert math coords to canvas coords
  toCanvas(x, y) {
    return [this.originX + x * this.scale, this.originY - y * this.scale];
  }

  // Convert canvas coords to math coords
  toMath(cx, cy) {
    return [(cx - this.originX) / this.scale, (this.originY - cy) / this.scale];
  }

  clear() {
    this.ctx.fillStyle = this.bgColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawGrid(step = 1) {
    const ctx = this.ctx;
    const w = this.canvas.width, h = this.canvas.height;
    ctx.strokeStyle = this.gridColor;
    ctx.lineWidth = 1;

    // Vertical lines
    const xMin = Math.floor(-this.originX / this.scale / step) * step;
    const xMax = Math.ceil((w - this.originX) / this.scale / step) * step;
    for (let x = xMin; x <= xMax; x += step) {
      const [cx] = this.toCanvas(x, 0);
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();
    }

    // Horizontal lines
    const yMin = Math.floor(-(h - this.originY) / this.scale / step) * step;
    const yMax = Math.ceil(this.originY / this.scale / step) * step;
    for (let y = yMin; y <= yMax; y += step) {
      const [, cy] = this.toCanvas(0, y);
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();
    }
  }

  drawAxes() {
    const ctx = this.ctx;
    const w = this.canvas.width, h = this.canvas.height;
    ctx.strokeStyle = this.axisColor;
    ctx.lineWidth = 1.5;

    // X axis
    ctx.beginPath();
    ctx.moveTo(0, this.originY);
    ctx.lineTo(w, this.originY);
    ctx.stroke();

    // Y axis
    ctx.beginPath();
    ctx.moveTo(this.originX, 0);
    ctx.lineTo(this.originX, h);
    ctx.stroke();

    // Tick labels
    ctx.fillStyle = this.textColor;
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    const xMin = Math.ceil(-this.originX / this.scale);
    const xMax = Math.floor((w - this.originX) / this.scale);
    for (let x = xMin; x <= xMax; x++) {
      if (x === 0) continue;
      const [cx] = this.toCanvas(x, 0);
      ctx.fillText(x, cx, this.originY + 4);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const yMin = Math.ceil(-(h - this.originY) / this.scale);
    const yMax = Math.floor(this.originY / this.scale);
    for (let y = yMin; y <= yMax; y++) {
      if (y === 0) continue;
      const [, cy] = this.toCanvas(0, y);
      ctx.fillText(y, this.originX - 6, cy);
    }

    // Origin
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('O', this.originX - 4, this.originY + 4);
  }

  drawArrow(x1, y1, x2, y2, color = '#4fc3f7', lineWidth = 2.5, headSize = 10) {
    const ctx = this.ctx;
    const [cx1, cy1] = this.toCanvas(x1, y1);
    const [cx2, cy2] = this.toCanvas(x2, y2);
    const angle = Math.atan2(cy2 - cy1, cx2 - cx1);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';

    // Line
    ctx.beginPath();
    ctx.moveTo(cx1, cy1);
    ctx.lineTo(cx2, cy2);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(cx2, cy2);
    ctx.lineTo(cx2 - headSize * Math.cos(angle - 0.4), cy2 - headSize * Math.sin(angle - 0.4));
    ctx.lineTo(cx2 - headSize * Math.cos(angle + 0.4), cy2 - headSize * Math.sin(angle + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  drawPoint(x, y, radius = 5, color = '#ff7043') {
    const ctx = this.ctx;
    const [cx, cy] = this.toCanvas(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  drawCircle(x, y, r, color = '#4fc3f7', lineWidth = 1.5) {
    const ctx = this.ctx;
    const [cx, cy] = this.toCanvas(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.arc(cx, cy, r * this.scale, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawLine(x1, y1, x2, y2, color = '#4fc3f7', lineWidth = 1, dash = []) {
    const ctx = this.ctx;
    const [cx1, cy1] = this.toCanvas(x1, y1);
    const [cx2, cy2] = this.toCanvas(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(cx1, cy1);
    ctx.lineTo(cx2, cy2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawPolygon(points, fillColor = 'rgba(79,195,247,0.15)', strokeColor = '#4fc3f7', lineWidth = 1) {
    if (points.length < 2) return;
    const ctx = this.ctx;
    ctx.fillStyle = fillColor;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    const [sx, sy] = this.toCanvas(points[0][0], points[0][1]);
    ctx.moveTo(sx, sy);
    for (let i = 1; i < points.length; i++) {
      const [px, py] = this.toCanvas(points[i][0], points[i][1]);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  drawLabel(x, y, text, color = '#e0e0e0', offsetX = 8, offsetY = -8) {
    const ctx = this.ctx;
    const [cx, cy] = this.toCanvas(x, y);
    ctx.fillStyle = color;
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(text, cx + offsetX, cy + offsetY);
  }

  drawArc(cx, cy, radius, startAngle, endAngle, color = '#ffa726', lineWidth = 2) {
    const ctx = this.ctx;
    const [canvasX, canvasY] = this.toCanvas(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    // Canvas arcs go clockwise, math goes counter-clockwise
    ctx.arc(canvasX, canvasY, radius, -startAngle, -endAngle, true);
    ctx.stroke();
  }

  // Pointer event helpers
  onPointerMove(callback) {
    const handler = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const cx = (e.clientX - rect.left) * scaleX;
      const cy = (e.clientY - rect.top) * scaleY;
      const [mx, my] = this.toMath(cx, cy);
      callback(mx, my, e);
    };
    this.canvas.addEventListener('pointermove', handler);
    this._pointerHandlers.push(['pointermove', handler]);
    return handler;
  }

  onPointerDown(callback) {
    const handler = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const cx = (e.clientX - rect.left) * scaleX;
      const cy = (e.clientY - rect.top) * scaleY;
      const [mx, my] = this.toMath(cx, cy);
      callback(mx, my, e);
    };
    this.canvas.addEventListener('pointerdown', handler);
    this._pointerHandlers.push(['pointerdown', handler]);
    return handler;
  }

  onPointerUp(callback) {
    const handler = (e) => callback(e);
    this.canvas.addEventListener('pointerup', handler);
    this._pointerHandlers.push(['pointerup', handler]);
    return handler;
  }

  destroy() {
    if (this._animId) cancelAnimationFrame(this._animId);
    for (const [event, handler] of this._pointerHandlers) {
      this.canvas.removeEventListener(event, handler);
    }
    this._pointerHandlers = [];
  }

  // Distance in math coords between two points
  dist(x1, y1, x2, y2) {
    return Math.sqrt((x1-x2)**2 + (y1-y2)**2);
  }
}

// ===== Unit Circle Visualization =====
registerViz('unit-circle', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 120 });
  let angle = Math.PI / 4;
  let dragging = false;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();
    c.drawCircle(0, 0, 1, '#4a5a7c');

    const x = Math.cos(angle), y = Math.sin(angle);

    // Projections
    c.drawLine(x, y, x, 0, '#66bb6a', 1, [4, 4]);
    c.drawLine(x, y, 0, y, '#ef5350', 1, [4, 4]);

    // Angle arc
    c.drawArc(0, 0, 25, 0, angle, '#ffa726', 2);

    // Radius
    c.drawLine(0, 0, x, y, '#ffffff', 1.5);
    c.drawPoint(x, y, 7, '#ff7043');

    // Labels
    c.drawLabel(x, 0, `cos θ = ${x.toFixed(3)}`, '#66bb6a', x > 0 ? 8 : -80, 16);
    c.drawLabel(0, y, `sin θ = ${y.toFixed(3)}`, '#ef5350', -110, y > 0 ? -4 : 16);

    const deg = (angle * 180 / Math.PI).toFixed(1);
    const rad = (angle / Math.PI).toFixed(3);
    if (config.infoEl) {
      config.infoEl.textContent = `θ = ${deg}° = ${rad}π rad | sin θ = ${y.toFixed(4)} | cos θ = ${x.toFixed(4)} | tan θ = ${(y/x).toFixed(4)}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, Math.cos(angle), Math.sin(angle)) < 0.2) dragging = true;
  });
  c.onPointerMove((mx, my) => {
    if (!dragging) return;
    angle = Math.atan2(my, mx);
    draw();
  });
  c.onPointerUp(() => { dragging = false; });

  draw();
  return { destroy: () => c.destroy(), update: draw };
});

// ===== Complex Plane =====
registerViz('complex-plane', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 80 });
  let z1 = [1.5, 1], z2 = [0.5, 1.5];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();
    c.drawCircle(0, 0, 1, '#3a4a5c', 1);

    // z1
    c.drawArrow(0, 0, z1[0], z1[1], '#4fc3f7');
    c.drawPoint(z1[0], z1[1], 6, '#4fc3f7');
    c.drawLabel(z1[0], z1[1], `z₁ = ${z1[0].toFixed(1)} + ${z1[1].toFixed(1)}i`, '#4fc3f7');

    // z2
    c.drawArrow(0, 0, z2[0], z2[1], '#ff7043');
    c.drawPoint(z2[0], z2[1], 6, '#ff7043');
    c.drawLabel(z2[0], z2[1], `z₂ = ${z2[0].toFixed(1)} + ${z2[1].toFixed(1)}i`, '#ff7043');

    // z1 + z2
    const sum = [z1[0]+z2[0], z1[1]+z2[1]];
    c.drawArrow(0, 0, sum[0], sum[1], '#66bb6a');
    c.drawPoint(sum[0], sum[1], 5, '#66bb6a');
    c.drawLabel(sum[0], sum[1], `z₁+z₂`, '#66bb6a');

    // Parallelogram
    c.drawLine(z1[0], z1[1], sum[0], sum[1], '#66bb6a', 1, [4, 4]);
    c.drawLine(z2[0], z2[1], sum[0], sum[1], '#66bb6a', 1, [4, 4]);

    // z1 * z2
    const prod = [z1[0]*z2[0]-z1[1]*z2[1], z1[0]*z2[1]+z1[1]*z2[0]];
    c.drawArrow(0, 0, prod[0], prod[1], '#ce93d8');
    c.drawPoint(prod[0], prod[1], 5, '#ce93d8');
    c.drawLabel(prod[0], prod[1], `z₁·z₂`, '#ce93d8');

    if (config.infoEl) {
      const r1 = Math.sqrt(z1[0]**2+z1[1]**2).toFixed(2);
      const r2 = Math.sqrt(z2[0]**2+z2[1]**2).toFixed(2);
      const rp = Math.sqrt(prod[0]**2+prod[1]**2).toFixed(2);
      config.infoEl.textContent = `|z₁|=${r1}  |z₂|=${r2}  |z₁·z₂|=${rp} (= ${r1}×${r2} = ${(r1*r2).toFixed(2)})`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, z1[0], z1[1]) < 0.25) dragTarget = z1;
    else if (c.dist(mx, my, z2[0], z2[1]) < 0.25) dragTarget = z2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = mx; dragTarget[1] = my;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Vector Components =====
registerViz('vector-components', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 70 });
  let vec = [3, 2];
  let dragging = false;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    // Component projections
    c.drawLine(vec[0], vec[1], vec[0], 0, '#66bb6a', 1.5, [5, 5]);
    c.drawLine(vec[0], vec[1], 0, vec[1], '#ef5350', 1.5, [5, 5]);

    // Vector
    c.drawArrow(0, 0, vec[0], vec[1], '#4fc3f7', 3);
    c.drawPoint(vec[0], vec[1], 7, '#ff7043');

    // Labels
    c.drawLabel(vec[0]/2, -0.1, `x = ${vec[0].toFixed(1)}`, '#66bb6a', -15, 18);
    c.drawLabel(-0.1, vec[1]/2, `y = ${vec[1].toFixed(1)}`, '#ef5350', -60, 0);

    const len = Math.sqrt(vec[0]**2 + vec[1]**2);
    c.drawLabel(vec[0], vec[1], `a = (${vec[0].toFixed(1)}, ${vec[1].toFixed(1)})`, '#4fc3f7');

    if (config.infoEl) {
      const angle = Math.atan2(vec[1], vec[0]) * 180 / Math.PI;
      config.infoEl.textContent = `a = (${vec[0].toFixed(2)}, ${vec[1].toFixed(2)}) | |a| = ${len.toFixed(3)} | θ = ${angle.toFixed(1)}°`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, vec[0], vec[1]) < 0.3) dragging = true;
  });
  c.onPointerMove((mx, my) => {
    if (!dragging) return;
    vec[0] = Math.round(mx * 4) / 4;
    vec[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragging = false; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Vector Addition =====
registerViz('vector-addition', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let v1 = [2, 1], v2 = [1, 2.5];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    const sum = [v1[0]+v2[0], v1[1]+v2[1]];

    // Parallelogram
    c.drawPolygon([[0,0], v1, sum, v2], 'rgba(79,195,247,0.08)');

    // v2 shifted to tip of v1
    c.drawArrow(v1[0], v1[1], sum[0], sum[1], '#ff7043', 2, 8);
    // v1 shifted to tip of v2
    c.drawArrow(v2[0], v2[1], sum[0], sum[1], '#4fc3f7', 2, 8);

    // Original vectors
    c.drawArrow(0, 0, v1[0], v1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, v2[0], v2[1], '#ff7043', 3);
    // Sum
    c.drawArrow(0, 0, sum[0], sum[1], '#66bb6a', 3);

    c.drawPoint(v1[0], v1[1], 6, '#4fc3f7');
    c.drawPoint(v2[0], v2[1], 6, '#ff7043');
    c.drawPoint(sum[0], sum[1], 6, '#66bb6a');

    c.drawLabel(v1[0], v1[1], 'a', '#4fc3f7');
    c.drawLabel(v2[0], v2[1], 'b', '#ff7043');
    c.drawLabel(sum[0], sum[1], 'a+b', '#66bb6a');

    if (config.infoEl) {
      config.infoEl.textContent = `a = (${v1[0].toFixed(1)}, ${v1[1].toFixed(1)})  b = (${v2[0].toFixed(1)}, ${v2[1].toFixed(1)})  a+b = (${sum[0].toFixed(1)}, ${sum[1].toFixed(1)})`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, v1[0], v1[1]) < 0.3) dragTarget = v1;
    else if (c.dist(mx, my, v2[0], v2[1]) < 0.3) dragTarget = v2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Dot Product =====
registerViz('dot-product', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 70 });
  let v1 = [3, 1], v2 = [1, 3];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    // Projection of v1 onto v2
    const dot = v1[0]*v2[0] + v1[1]*v2[1];
    const v2len2 = v2[0]**2 + v2[1]**2;
    if (v2len2 > 0.01) {
      const projScale = dot / v2len2;
      const proj = [projScale * v2[0], projScale * v2[1]];
      c.drawLine(v1[0], v1[1], proj[0], proj[1], '#ffa726', 1.5, [4, 4]);
      c.drawArrow(0, 0, proj[0], proj[1], '#ffa726', 2, 8);
      c.drawLabel(proj[0], proj[1], 'proj', '#ffa726');
    }

    // Angle arc
    const a1 = Math.atan2(v1[1], v1[0]);
    const a2 = Math.atan2(v2[1], v2[0]);
    c.drawArc(0, 0, 20, Math.min(a1,a2), Math.max(a1,a2), '#ffa726', 2);

    c.drawArrow(0, 0, v1[0], v1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, v2[0], v2[1], '#ff7043', 3);

    c.drawPoint(v1[0], v1[1], 6, '#4fc3f7');
    c.drawPoint(v2[0], v2[1], 6, '#ff7043');
    c.drawLabel(v1[0], v1[1], 'a', '#4fc3f7');
    c.drawLabel(v2[0], v2[1], 'b', '#ff7043');

    const len1 = Math.sqrt(v1[0]**2+v1[1]**2);
    const len2 = Math.sqrt(v2[0]**2+v2[1]**2);
    const cosA = len1*len2 > 0 ? dot/(len1*len2) : 0;
    const angleDeg = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;

    if (config.infoEl) {
      config.infoEl.textContent = `a·b = ${dot.toFixed(2)} | |a|=${len1.toFixed(2)} |b|=${len2.toFixed(2)} | θ = ${angleDeg.toFixed(1)}° | ${Math.abs(dot) < 0.05 ? '⊥ 直交!' : ''}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, v1[0], v1[1]) < 0.3) dragTarget = v1;
    else if (c.dist(mx, my, v2[0], v2[1]) < 0.3) dragTarget = v2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Cross Product (2D view of 3D) =====
registerViz('cross-product', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let v1 = [3, 0, 0], v2 = [1, 2, 0];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    // Show parallelogram area = |cross product z-component|
    const crossZ = v1[0]*v2[1] - v1[1]*v2[0];
    const sum = [v1[0]+v2[0], v1[1]+v2[1]];

    // Parallelogram
    const fillColor = crossZ >= 0 ? 'rgba(102,187,106,0.2)' : 'rgba(239,83,80,0.2)';
    c.drawPolygon([[0,0], [v1[0],v1[1]], [sum[0],sum[1]], [v2[0],v2[1]]], fillColor, crossZ >= 0 ? '#66bb6a' : '#ef5350');

    c.drawArrow(0, 0, v1[0], v1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, v2[0], v2[1], '#ff7043', 3);
    c.drawPoint(v1[0], v1[1], 6, '#4fc3f7');
    c.drawPoint(v2[0], v2[1], 6, '#ff7043');
    c.drawLabel(v1[0], v1[1], 'a', '#4fc3f7');
    c.drawLabel(v2[0], v2[1], 'b', '#ff7043');

    if (config.infoEl) {
      config.infoEl.textContent = `a×b の z成分 = ${crossZ.toFixed(2)} | 平行四辺形の面積 = |${crossZ.toFixed(2)}| = ${Math.abs(crossZ).toFixed(2)} | ${crossZ > 0 ? '反時計回り' : crossZ < 0 ? '時計回り' : '平行'}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, v1[0], v1[1]) < 0.3) dragTarget = v1;
    else if (c.dist(mx, my, v2[0], v2[1]) < 0.3) dragTarget = v2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Linear Independence =====
registerViz('linear-independence', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let v1 = [2, 1], v2 = [1, 3];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    const det = v1[0]*v2[1] - v1[1]*v2[0];
    const independent = Math.abs(det) > 0.05;

    // Show span area if independent
    if (independent) {
      c.drawPolygon([[0,0], v1, [v1[0]+v2[0],v1[1]+v2[1]], v2], 'rgba(79,195,247,0.1)', '#4a5a7c');
    }

    c.drawArrow(0, 0, v1[0], v1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, v2[0], v2[1], '#ff7043', 3);
    c.drawPoint(v1[0], v1[1], 6, '#4fc3f7');
    c.drawPoint(v2[0], v2[1], 6, '#ff7043');
    c.drawLabel(v1[0], v1[1], 'a', '#4fc3f7');
    c.drawLabel(v2[0], v2[1], 'b', '#ff7043');

    const status = independent ? '一次独立' : '一次従属（平行）';
    const statusColor = independent ? '#66bb6a' : '#ef5350';

    // Status badge
    const ctx = c.ctx;
    ctx.fillStyle = statusColor;
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(status, canvas.width - 12, 12);

    if (config.infoEl) {
      config.infoEl.textContent = `det = ${det.toFixed(2)} | ${status} | ${independent ? 'R² 全体を張る' : '同一直線上'}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, v1[0], v1[1]) < 0.3) dragTarget = v1;
    else if (c.dist(mx, my, v2[0], v2[1]) < 0.3) dragTarget = v2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Basis & Grid =====
registerViz('basis-grid', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 50 });
  let e1 = [1, 0], e2 = [0, 1];
  let dragTarget = null;

  function draw() {
    c.clear();

    // Draw transformed grid
    const ctx = c.ctx;
    ctx.strokeStyle = '#1a3a5c';
    ctx.lineWidth = 0.5;
    for (let i = -5; i <= 5; i++) {
      // Lines along e1 direction
      const [x1, y1] = c.toCanvas(i*e2[0]-5*e1[0], i*e2[1]-5*e1[1]);
      const [x2, y2] = c.toCanvas(i*e2[0]+5*e1[0], i*e2[1]+5*e1[1]);
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
      // Lines along e2 direction
      const [x3, y3] = c.toCanvas(i*e1[0]-5*e2[0], i*e1[1]-5*e2[1]);
      const [x4, y4] = c.toCanvas(i*e1[0]+5*e2[0], i*e1[1]+5*e2[1]);
      ctx.beginPath(); ctx.moveTo(x3,y3); ctx.lineTo(x4,y4); ctx.stroke();
    }

    c.drawAxes();

    // Basis vectors
    c.drawArrow(0, 0, e1[0], e1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, e2[0], e2[1], '#ff7043', 3);
    c.drawPoint(e1[0], e1[1], 6, '#4fc3f7');
    c.drawPoint(e2[0], e2[1], 6, '#ff7043');
    c.drawLabel(e1[0], e1[1], 'e₁', '#4fc3f7');
    c.drawLabel(e2[0], e2[1], 'e₂', '#ff7043');

    const det = e1[0]*e2[1] - e1[1]*e2[0];

    if (config.infoEl) {
      config.infoEl.textContent = `e₁ = (${e1[0].toFixed(1)}, ${e1[1].toFixed(1)})  e₂ = (${e2[0].toFixed(1)}, ${e2[1].toFixed(1)})  det = ${det.toFixed(2)}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, e1[0], e1[1]) < 0.3) dragTarget = e1;
    else if (c.dist(mx, my, e2[0], e2[1]) < 0.3) dragTarget = e2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Matrix Transform =====
registerViz('matrix-transform', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let matrix = config.initialMatrix || [[1, 0], [0, 1]];

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    // Draw transformed grid
    const ctx = c.ctx;
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = '#4fc3f7';
    ctx.lineWidth = 0.5;
    const [a, b] = [matrix[0], matrix[1]]; // matrix rows
    for (let i = -5; i <= 5; i++) {
      // Transform vertical lines: (i, t) -> matrix * (i, t)
      const [x1, y1] = c.toCanvas(a[0]*i + a[1]*(-5), b[0]*i + b[1]*(-5));
      const [x2, y2] = c.toCanvas(a[0]*i + a[1]*5, b[0]*i + b[1]*5);
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
      // Transform horizontal lines: (t, i) -> matrix * (t, i)
      const [x3, y3] = c.toCanvas(a[0]*(-5) + a[1]*i, b[0]*(-5) + b[1]*i);
      const [x4, y4] = c.toCanvas(a[0]*5 + a[1]*i, b[0]*5 + b[1]*i);
      ctx.beginPath(); ctx.moveTo(x3,y3); ctx.lineTo(x4,y4); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Transformed unit square
    const corners = [[0,0],[1,0],[1,1],[0,1]].map(([x,y]) => [a[0]*x+a[1]*y, b[0]*x+b[1]*y]);
    c.drawPolygon(corners, 'rgba(79,195,247,0.2)', '#4fc3f7', 2);

    // Transformed basis vectors
    c.drawArrow(0, 0, a[0], b[0], '#4fc3f7', 3);
    c.drawArrow(0, 0, a[1], b[1], '#ff7043', 3);
    c.drawLabel(a[0], b[0], 'Ae₁', '#4fc3f7');
    c.drawLabel(a[1], b[1], 'Ae₂', '#ff7043');

    const det = matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];
    if (config.infoEl) {
      config.infoEl.textContent = `A = [[${matrix[0].map(v=>v.toFixed(1)).join(', ')}], [${matrix[1].map(v=>v.toFixed(1)).join(', ')}]] | det(A) = ${det.toFixed(2)}`;
    }
  }

  // Add slider controls if controlsEl provided
  if (config.controlsEl) {
    const labels = ['a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'];
    const indices = [[0,0],[0,1],[1,0],[1,1]];
    indices.forEach(([r,col], k) => {
      const label = document.createElement('label');
      label.textContent = labels[k] + ': ';
      const input = document.createElement('input');
      input.type = 'range';
      input.min = '-3';
      input.max = '3';
      input.step = '0.1';
      input.value = matrix[r][col];
      const valSpan = document.createElement('span');
      valSpan.textContent = matrix[r][col].toFixed(1);
      input.addEventListener('input', () => {
        matrix[r][col] = parseFloat(input.value);
        valSpan.textContent = matrix[r][col].toFixed(1);
        draw();
      });
      label.append(input, valSpan);
      config.controlsEl.appendChild(label);
    });
  }

  draw();
  return { destroy: () => c.destroy(), setMatrix: (m) => { matrix = m; draw(); } };
});

// ===== Determinant Visualizer =====
registerViz('determinant-area', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let v1 = [2, 0.5], v2 = [-0.5, 2];
  let dragTarget = null;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    const det = v1[0]*v2[1] - v1[1]*v2[0];
    const sum = [v1[0]+v2[0], v1[1]+v2[1]];
    const fillColor = det >= 0 ? 'rgba(102,187,106,0.25)' : 'rgba(239,83,80,0.25)';
    const strokeColor = det >= 0 ? '#66bb6a' : '#ef5350';

    c.drawPolygon([[0,0], v1, sum, v2], fillColor, strokeColor, 2);

    c.drawArrow(0, 0, v1[0], v1[1], '#4fc3f7', 3);
    c.drawArrow(0, 0, v2[0], v2[1], '#ff7043', 3);
    c.drawPoint(v1[0], v1[1], 6, '#4fc3f7');
    c.drawPoint(v2[0], v2[1], 6, '#ff7043');

    c.drawLabel(v1[0], v1[1], '列1', '#4fc3f7');
    c.drawLabel(v2[0], v2[1], '列2', '#ff7043');

    // Area label at center
    const cx = (v1[0]+v2[0])/2, cy = (v1[1]+v2[1])/2;
    const ctx = c.ctx;
    const [px, py] = c.toCanvas(cx, cy);
    ctx.fillStyle = strokeColor;
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`面積 = ${Math.abs(det).toFixed(2)}`, px, py);

    if (config.infoEl) {
      config.infoEl.textContent = `det = ${v1[0].toFixed(1)}×${v2[1].toFixed(1)} - ${v1[1].toFixed(1)}×${v2[0].toFixed(1)} = ${det.toFixed(2)} | 符号付き面積 = ${det.toFixed(2)}`;
    }
  }

  c.onPointerDown((mx, my) => {
    if (c.dist(mx, my, v1[0], v1[1]) < 0.3) dragTarget = v1;
    else if (c.dist(mx, my, v2[0], v2[1]) < 0.3) dragTarget = v2;
  });
  c.onPointerMove((mx, my) => {
    if (!dragTarget) return;
    dragTarget[0] = Math.round(mx * 4) / 4;
    dragTarget[1] = Math.round(my * 4) / 4;
    draw();
  });
  c.onPointerUp(() => { dragTarget = null; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Gaussian Elimination Steps =====
registerViz('gaussian-steps', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: 1 });
  const augmented = config.matrix || [[2,1,5],[4,-6,2]];
  const steps = [];

  // Compute steps
  const { gaussianElimination } = config._mathUtils || {};
  let computedSteps = [];
  if (gaussianElimination) {
    computedSteps = gaussianElimination(augmented);
  } else {
    // Inline simple computation
    const m = augmented.map(r => [...r]);
    computedSteps.push({ matrix: m.map(r => [...r]), description: '初期状態' });
    // Simple 2x2 elimination
    if (m.length === 2 && Math.abs(m[0][0]) > 1e-10) {
      const factor = m[1][0] / m[0][0];
      for (let j = 0; j < m[0].length; j++) m[1][j] -= factor * m[0][j];
      computedSteps.push({ matrix: m.map(r => [...r]), description: `R2 -= ${factor.toFixed(1)} × R1` });
    }
  }

  let currentStep = 0;

  function draw() {
    const ctx = c.ctx;
    ctx.fillStyle = c.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const step = computedSteps[currentStep] || computedSteps[0];
    if (!step) return;

    const mat = step.matrix;
    const rows = mat.length, cols = mat[0].length;
    const cellW = 70, cellH = 36;
    const startX = (canvas.width - cols * cellW) / 2;
    const startY = 60;

    // Title
    ctx.fillStyle = '#e0e0e0';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`ステップ ${currentStep + 1} / ${computedSteps.length}: ${step.description}`, canvas.width/2, 30);

    // Draw matrix brackets
    ctx.strokeStyle = '#a0a0b0';
    ctx.lineWidth = 2;
    const leftX = startX - 10;
    const rightX = startX + cols * cellW + 10;
    const topY = startY - 10;
    const botY = startY + rows * cellH + 10;
    ctx.beginPath();
    ctx.moveTo(leftX+8, topY); ctx.lineTo(leftX, topY); ctx.lineTo(leftX, botY); ctx.lineTo(leftX+8, botY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rightX-8, topY); ctx.lineTo(rightX, topY); ctx.lineTo(rightX, botY); ctx.lineTo(rightX-8, botY);
    ctx.stroke();

    // Augmented line
    const augLine = startX + (cols - 1) * cellW - cellW/2 + 5;
    ctx.strokeStyle = '#ffa726';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(augLine, topY);
    ctx.lineTo(augLine, botY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw cells
    ctx.font = '16px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const val = mat[r][col];
        const x = startX + col * cellW + cellW/2;
        const y = startY + r * cellH + cellH/2;
        ctx.fillStyle = Math.abs(val) < 0.001 ? '#555' : '#e0e0e0';
        ctx.fillText(Number.isInteger(val) ? val.toString() : val.toFixed(2), x, y);
      }
    }
  }

  // Controls for stepping
  if (config.controlsEl) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'btn-nav';
    prevBtn.textContent = '← 前のステップ';
    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) { currentStep--; draw(); }
    });

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-nav';
    nextBtn.textContent = '次のステップ →';
    nextBtn.addEventListener('click', () => {
      if (currentStep < computedSteps.length - 1) { currentStep++; draw(); }
    });

    config.controlsEl.append(prevBtn, nextBtn);
  }

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Eigen Visualization =====
registerViz('eigen-viz', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let matrix = config.initialMatrix || [[2, 1], [1, 2]];

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    const ctx = c.ctx;

    // Apply matrix to many vectors and draw
    const numVecs = 36;
    for (let i = 0; i < numVecs; i++) {
      const angle = (i / numVecs) * Math.PI * 2;
      const vx = Math.cos(angle) * 2;
      const vy = Math.sin(angle) * 2;

      // Transformed vector
      const tx = matrix[0][0]*vx + matrix[0][1]*vy;
      const ty = matrix[1][0]*vx + matrix[1][1]*vy;

      // Check if direction is preserved (eigenvector test)
      const origAngle = Math.atan2(vy, vx);
      const transAngle = Math.atan2(ty, tx);
      let angleDiff = Math.abs(origAngle - transAngle);
      if (angleDiff > Math.PI) angleDiff = 2*Math.PI - angleDiff;
      const isEigen = angleDiff < 0.08 || Math.abs(angleDiff - Math.PI) < 0.08;

      // Draw original (dim)
      ctx.globalAlpha = 0.2;
      c.drawArrow(0, 0, vx, vy, '#4a5a7c', 1, 5);
      ctx.globalAlpha = 1;

      // Draw transformed
      const color = isEigen ? '#ffa726' : '#4fc3f7';
      const width = isEigen ? 3 : 1.5;
      c.drawArrow(0, 0, tx, ty, color, width, isEigen ? 10 : 6);
    }

    // Compute eigenvalues for info
    const tr = matrix[0][0] + matrix[1][1];
    const det = matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];
    const disc = tr*tr - 4*det;

    if (config.infoEl) {
      if (disc >= 0) {
        const l1 = (tr + Math.sqrt(disc)) / 2;
        const l2 = (tr - Math.sqrt(disc)) / 2;
        config.infoEl.textContent = `固有値: λ₁ = ${l1.toFixed(2)}, λ₂ = ${l2.toFixed(2)} | オレンジ = 固有ベクトル方向（方向が変わらない）`;
      } else {
        const re = tr / 2;
        const im = Math.sqrt(-disc) / 2;
        config.infoEl.textContent = `固有値: ${re.toFixed(2)} ± ${im.toFixed(2)}i (複素数 = 回転を含む変換)`;
      }
    }
  }

  // Controls
  if (config.controlsEl) {
    const labels = ['a', 'b', 'c', 'd'];
    const indices = [[0,0],[0,1],[1,0],[1,1]];
    indices.forEach(([r,col], k) => {
      const label = document.createElement('label');
      label.textContent = labels[k] + ': ';
      const input = document.createElement('input');
      input.type = 'range';
      input.min = '-3';
      input.max = '3';
      input.step = '0.1';
      input.value = matrix[r][col];
      const valSpan = document.createElement('span');
      valSpan.textContent = matrix[r][col].toFixed(1);
      input.addEventListener('input', () => {
        matrix[r][col] = parseFloat(input.value);
        valSpan.textContent = matrix[r][col].toFixed(1);
        draw();
      });
      label.append(input, valSpan);
      config.controlsEl.appendChild(label);
    });
  }

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Quadratic Form Contour =====
registerViz('quadratic-form', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let matrix = config.initialMatrix || [[2, 0], [0, 1]];

  function draw() {
    c.clear();
    const ctx = c.ctx;
    const w = canvas.width, h = canvas.height;

    // Draw contour lines of x^T A x = c
    const levels = [0.5, 1, 2, 3, 5, 8];
    const colors = ['#1a3a5c', '#2a4a6c', '#3a5a7c', '#4a6a8c', '#5a7a9c', '#6a8aac'];

    for (let li = 0; li < levels.length; li++) {
      const level = levels[li];
      ctx.strokeStyle = colors[li];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;

      for (let t = 0; t <= 360; t++) {
        const angle = t * Math.PI / 180;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        // x^T A x = a*dx^2 + (b+c)*dx*dy + d*dy^2
        const q = matrix[0][0]*dx*dx + (matrix[0][1]+matrix[1][0])*dx*dy + matrix[1][1]*dy*dy;
        if (q <= 0) { started = false; continue; }
        const r = Math.sqrt(level / q);
        const [cx, cy] = c.toCanvas(r * dx, r * dy);
        if (!started) { ctx.moveTo(cx, cy); started = true; }
        else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }

    c.drawAxes();

    // Draw eigenvectors
    const tr = matrix[0][0] + matrix[1][1];
    const det = matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];
    const disc = tr*tr - 4*det;
    if (disc >= 0) {
      const l1 = (tr + Math.sqrt(disc)) / 2;
      const l2 = (tr - Math.sqrt(disc)) / 2;
      // Eigenvectors for symmetric 2x2
      if (Math.abs(matrix[0][1]) > 0.01) {
        const ev1 = [l1 - matrix[1][1], matrix[0][1]];
        const ev2 = [l2 - matrix[1][1], matrix[0][1]];
        const len1 = Math.sqrt(ev1[0]**2+ev1[1]**2);
        const len2 = Math.sqrt(ev2[0]**2+ev2[1]**2);
        if (len1 > 0) c.drawLine(-3*ev1[0]/len1, -3*ev1[1]/len1, 3*ev1[0]/len1, 3*ev1[1]/len1, '#ffa726', 2, [6,4]);
        if (len2 > 0) c.drawLine(-3*ev2[0]/len2, -3*ev2[1]/len2, 3*ev2[0]/len2, 3*ev2[1]/len2, '#ce93d8', 2, [6,4]);
      } else {
        c.drawLine(-4, 0, 4, 0, '#ffa726', 2, [6,4]);
        c.drawLine(0, -4, 0, 4, '#ce93d8', 2, [6,4]);
      }
    }

    if (config.infoEl) {
      const l1 = disc >= 0 ? (tr + Math.sqrt(disc))/2 : NaN;
      const l2 = disc >= 0 ? (tr - Math.sqrt(disc))/2 : NaN;
      let type = '不定';
      if (l1 > 0 && l2 > 0) type = '正定値';
      else if (l1 < 0 && l2 < 0) type = '負定値';
      else if (l1 >= 0 && l2 >= 0) type = '半正定値';
      else if (l1 <= 0 && l2 <= 0) type = '半負定値';
      config.infoEl.textContent = `λ₁=${l1.toFixed(2)} λ₂=${l2.toFixed(2)} | ${type} | 破線=主軸（固有ベクトル方向）`;
    }
  }

  if (config.controlsEl) {
    const paramSets = [
      { name: '楕円', m: [[2, 0], [0, 1]] },
      { name: '円', m: [[1, 0], [0, 1]] },
      { name: '双曲線', m: [[1, 0], [0, -1]] },
      { name: '回転楕円', m: [[2, 1], [1, 1]] },
    ];
    paramSets.forEach(ps => {
      const btn = document.createElement('button');
      btn.className = 'btn-nav';
      btn.textContent = ps.name;
      btn.addEventListener('click', () => {
        matrix = ps.m.map(r => [...r]);
        draw();
      });
      config.controlsEl.appendChild(btn);
    });
  }

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Polar Coordinates =====
registerViz('polar-coords', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 80 });
  let point = [1.5, Math.PI / 3]; // [r, theta]
  let dragging = false;

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    // Concentric circles
    for (let r = 0.5; r <= 3; r += 0.5) {
      c.drawCircle(0, 0, r, '#1a2a44', 0.5);
    }

    const x = point[0] * Math.cos(point[1]);
    const y = point[0] * Math.sin(point[1]);

    // Radius line
    c.drawLine(0, 0, x, y, '#4fc3f7', 2);
    c.drawArc(0, 0, 20, 0, point[1], '#ffa726', 2);
    c.drawPoint(x, y, 7, '#ff7043');

    // Projections
    c.drawLine(x, y, x, 0, '#66bb6a', 1, [4, 4]);
    c.drawLine(x, y, 0, y, '#ef5350', 1, [4, 4]);

    c.drawLabel(x, y, `(${x.toFixed(2)}, ${y.toFixed(2)})`, '#e0e0e0');

    if (config.infoEl) {
      const deg = (point[1] * 180 / Math.PI).toFixed(1);
      config.infoEl.textContent = `極座標: (r, θ) = (${point[0].toFixed(2)}, ${deg}°) | 直交座標: (x, y) = (${x.toFixed(2)}, ${y.toFixed(2)})`;
    }
  }

  c.onPointerDown((mx, my) => {
    const x = point[0] * Math.cos(point[1]);
    const y = point[0] * Math.sin(point[1]);
    if (c.dist(mx, my, x, y) < 0.25) dragging = true;
  });
  c.onPointerMove((mx, my) => {
    if (!dragging) return;
    point[0] = Math.max(0.1, Math.sqrt(mx*mx + my*my));
    point[1] = Math.atan2(my, mx);
    draw();
  });
  c.onPointerUp(() => { dragging = false; });

  draw();
  return { destroy: () => c.destroy() };
});

// ===== Subspace Visualization =====
registerViz('subspace', (canvas, config) => {
  const c = new Canvas2D(canvas, { scale: config.scale || 60 });
  let direction = [2, 1]; // Subspace direction
  let offset = 0; // 0 = through origin (subspace), nonzero = not subspace

  function draw() {
    c.clear();
    c.drawGrid(1);
    c.drawAxes();

    const len = Math.sqrt(direction[0]**2 + direction[1]**2);
    const dx = direction[0]/len, dy = direction[1]/len;

    // Draw the line
    const ext = 6;
    const ox = -dx * offset * 0; // Perpendicular offset
    const oy = dy * offset;
    const color = Math.abs(offset) < 0.05 ? '#66bb6a' : '#ef5350';

    c.drawLine(
      -ext * dx + oy * (-dy), -ext * dy + oy * dx + offset,
      ext * dx + oy * (-dy), ext * dy + oy * dx + offset,
      color, 2.5
    );

    // Sample points on the line
    for (let t = -2; t <= 2; t++) {
      const px = t * dx;
      const py = t * dy + offset;
      c.drawPoint(px, py, 4, color);
    }

    // Origin
    c.drawPoint(0, 0, 5, '#ffffff');

    const isSubspace = Math.abs(offset) < 0.05;
    const ctx = c.ctx;
    ctx.fillStyle = color;
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(isSubspace ? '部分空間 ✓' : '部分空間ではない ✗', canvas.width - 12, 12);

    if (config.infoEl) {
      config.infoEl.textContent = isSubspace
        ? '原点を通る → 加法・スカラー倍に閉じている → 部分空間'
        : '原点を通らない → 零ベクトルを含まない → 部分空間ではない';
    }
  }

  if (config.controlsEl) {
    const label = document.createElement('label');
    label.textContent = 'y切片: ';
    const input = document.createElement('input');
    input.type = 'range';
    input.min = '-2';
    input.max = '2';
    input.step = '0.1';
    input.value = '0';
    const val = document.createElement('span');
    val.textContent = '0';
    input.addEventListener('input', () => {
      offset = parseFloat(input.value);
      val.textContent = offset.toFixed(1);
      draw();
    });
    label.append(input, val);
    config.controlsEl.appendChild(label);
  }

  draw();
  return { destroy: () => c.destroy() };
});
