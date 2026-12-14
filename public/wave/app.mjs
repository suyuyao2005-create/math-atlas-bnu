import { bump, heatKernel, heatSigma, waveSolution, INITIAL_RADIUS, X_LIMIT } from './models.mjs';

const $ = (id) => document.getElementById(id);
const panes = [...document.querySelectorAll('[data-pane]')];
const chapterButtons = [...document.querySelectorAll('button[data-chapter]')];
const search = $('formula-search');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const format = (value) => Number(value).toFixed(2);
let chapter = 'heat';
let running = null;

function surface(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return null;
  const scale = Math.min(devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(height * scale);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawHero() {
  const drawing = surface($('hero-art'));
  if (!drawing) return;
  const { ctx, width, height } = drawing;
  const project = (x, depth, z) => [
    width * (.57 + .48 * x + .29 * (depth - .5)),
    height * (.76 - .46 * depth - .44 * z + .12 * x)
  ];
  const field = (x, d) => {
    const spread = .08 + .21 * d;
    return (.97 - .51 * d) * Math.exp(-((x + .11 - .24 * d) ** 2) / spread);
  };
  const trace = (sample) => {
    ctx.beginPath();
    for (let i = 0; i <= 72; i += 1) {
      const [x, y] = sample(i / 72);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  ctx.lineWidth = .75;
  ctx.strokeStyle = '#a8cf9d25';
  for (let j = 0; j <= 13; j += 1) {
    const x = 2 * j / 13 - 1;
    trace(d => project(x, d, field(x, d)));
  }
  for (let j = 18; j >= 0; j -= 1) {
    const d = j / 18;
    ctx.lineWidth = j % 6 === 0 ? 1.5 : .9;
    ctx.strokeStyle = j % 6 === 0 ? '#d3eb9cbd' : '#97c39184';
    trace(s => project(2 * s - 1, d, field(2 * s - 1, d)));
  }
  const fade = ctx.createLinearGradient(0, 0, width * .55, 0);
  fade.addColorStop(0, '#1b4135');
  fade.addColorStop(.3, '#1b4135ef');
  fade.addColorStop(1, '#1b413500');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, width * .55, height);
}

function axes(canvas, maxY, label, xLabel = 'x') {
  const drawing = surface(canvas);
  if (!drawing) return null;
  const { ctx, width, height } = drawing;
  const left = 44;
  const right = width - 19;
  const top = 21;
  const bottom = height - 29;
  const x = (coord) => left + (coord + X_LIMIT) / (2 * X_LIMIT) * (right - left);
  const y = (coord) => bottom - coord / maxY * (bottom - top);
  ctx.font = '12px ui-monospace, monospace';
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#e1e9e0';
  ctx.fillStyle = '#4e685b';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const value = i / 4 * maxY;
    const height = y(value);
    line(ctx, left, height, right, height);
    ctx.fillText(i ? Number(value.toFixed(2)).toString() : '0', left - 7, height + 4);
  }
  ctx.textAlign = 'center';
  const xStep = width < 350 ? 4 : 2;
  for (let value = -X_LIMIT; value <= X_LIMIT; value += xStep) {
    line(ctx, x(value), top, x(value), bottom);
    ctx.fillText(value, x(value), bottom + 17);
  }
  ctx.textAlign = 'left';
  ctx.fillText(label, left, 13);
  ctx.textAlign = 'right';
  ctx.fillText(xLabel, width - 1, bottom + 17);
  ctx.strokeStyle = '#9ab19f';
  line(ctx, left, bottom, right, bottom);
  line(ctx, left, top, left, bottom);
  return { ctx, x, y, bottom, top };
}

function curve(plot, sample, style) {
  const { ctx, x, y, bottom } = plot;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 480; i += 1) {
    const at = (2 * i / 480 - 1) * X_LIMIT;
    if (i === 0) ctx.moveTo(x(at), y(sample(at)));
    else ctx.lineTo(x(at), y(sample(at)));
  }
  if (style.fill) {
    ctx.lineTo(x(X_LIMIT), bottom);
    ctx.lineTo(x(-X_LIMIT), bottom);
    ctx.closePath();
    ctx.fillStyle = style.fill;
    ctx.fill();
  }
  ctx.strokeStyle = style.stroke;
  ctx.lineWidth = style.width ?? 2;
  if (style.dashed) ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.restore();
}

function interval(plot, a, b, color) {
  const { ctx, x, bottom, top } = plot;
  ctx.fillStyle = color;
  ctx.fillRect(x(a), top, x(b) - x(a), bottom - top);
}

function drawHeat() {
  const t = +$('heat-time').value;
  const kappa = +$('heat-kappa').value;
  const sigma = heatSigma(t, kappa);
  $('heat-time-value').value = format(t);
  $('heat-kappa-value').value = format(kappa);
  $('heat-sigma').textContent = format(sigma);
  const chart = $('heat-plot');
  const plot = axes(chart, Math.max(.64, Math.ceil(heatKernel(0, t, kappa) * 1.04 * 4) / 4), 'Φ(x,t)');
  if (!plot) return;
  interval(plot, -sigma, sigma, '#dcebd17d');
  const { ctx, x, top, bottom } = plot;
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#769681';
  for (const edge of [-sigma, sigma]) line(ctx, x(edge), top, x(edge), bottom);
  ctx.restore();
  curve(plot, at => heatKernel(at, t, kappa), { stroke: '#286d57', width: 2.6, fill: '#6eae8b44' });
  chart.setAttribute('aria-label', '热核图。标准差 ' + format(sigma) + '，峰值 ' + format(heatKernel(0, t, kappa)) + '，总质量 1。');
}

function drawCone(plot, t, distance) {
  const { ctx, x, y } = plot;
  ctx.beginPath();
  ctx.moveTo(x(-distance), y(0));
  ctx.lineTo(x(0), y(t));
  ctx.lineTo(x(distance), y(0));
  ctx.closePath();
  ctx.fillStyle = '#72aa8a4a';
  ctx.fill();
  ctx.strokeStyle = '#286d57';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#718a76';
  ctx.lineWidth = 3;
  line(ctx, x(-INITIAL_RADIUS), y(0), x(INITIAL_RADIUS), y(0));
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(x(0), y(t), 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#286d57';
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1e5b48';
  ctx.fillText('(0, ' + format(t) + ')', x(0) + 8, y(t) - 7);
}

function drawWave() {
  const t = +$('wave-time').value;
  const c = +$('wave-speed').value;
  const initial = $('wave-profile').value;
  const isCone = $('wave-view').value === 'cone';
  const distance = c * t;
  const support = distance + INITIAL_RADIUS;
  $('wave-time-value').value = format(t);
  $('wave-speed-value').value = format(c);
  $('wave-distance').textContent = format(distance);
  $('wave-support').textContent = format(t === 0 && initial === 'velocity' ? 0 : support);
  $('wave-main-legend').textContent = isCone ? '依赖锥' : '当前解';
  $('wave-other-legend').textContent = isCone ? '初始扰动范围' : initial === 'velocity' ? '初速度（参考）' : '初始位移';
  $('wave-note').textContent = isCone
    ? '固定观测点 x₀=0，锥的底面是 [−ct,ct]。底面外的数据不会影响锥顶；初位移只需两个端点。'
    : initial === 'velocity'
      ? '实线是初速度在 [x−ct,x+ct] 上积分得到的位移。只要此区间扫过整个扰动，中央就会形成平台。'
      : '初始位移分成两份，各以速度 c 平移。着色区覆盖可能受扰动的空间，外面严格为零。';
  const chart = $('wave-plot');
  const plot = axes(chart, isCone ? 3.3 : 1.2, isCone ? 's' : 'u(x,t)');
  if (!plot) return;
  if (isCone) {
    drawCone(plot, t, distance);
    chart.setAttribute('aria-label', '以 (0,' + format(t) + ') 为顶点的后向依赖锥。底面半径为 ' + format(distance) + '。');
    return;
  }
  if (initial !== 'velocity' || t > 0) interval(plot, -support, support, '#edf4e6');
  curve(plot, at => waveSolution(at, t, c, initial), { stroke: '#286d57', width: 2.6, fill: '#6eae8b31' });
  curve(plot, bump, { stroke: '#879c88', width: 1.5, dashed: true });
  chart.setAttribute('aria-label', '一维波的位移曲线。传播距离 ' + format(distance) + '。');
}

function drawGraph() {
  const graph = document.querySelector('#dependencies [data-pane]:not([hidden]) .graph');
  const shape = surface(graph.querySelector('canvas'));
  if (!shape) return;
  const { ctx } = shape;
  const rect = graph.getBoundingClientRect();
  const nodes = new Map([...graph.querySelectorAll('.graph-node')].map(node => [node.dataset.node, node]));
  ctx.strokeStyle = '#699080';
  ctx.fillStyle = '#699080';
  ctx.lineWidth = 1.3;
  for (const node of nodes.values()) {
    for (const dep of node.dataset.deps.split(' ').filter(Boolean)) {
      const from = nodes.get(dep).getBoundingClientRect();
      const to = node.getBoundingClientRect();
      const x1 = from.right - rect.left;
      const x2 = to.left - rect.left - 3;
      const y1 = from.top + from.height / 2 - rect.top;
      const y2 = to.top + to.height / 2 - rect.top;
      const middle = (x1 + x2) / 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(middle, y1, middle, y2, x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 5, y2 - 3);
      ctx.lineTo(x2 - 5, y2 + 3);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawLab() {
  if (chapter === 'heat') drawHeat();
  else drawWave();
}

function updateSearch() {
  const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const card of document.querySelectorAll('#formulas [data-pane]:not([hidden]) .formula-card')) {
    const data = card.dataset.query.toLocaleLowerCase();
    card.hidden = !terms.every(term => data.includes(term));
    if (!card.hidden) count += 1;
  }
  $('formula-count').textContent = count ? '找到 ' + count + ' 条公式' : '未找到匹配的公式';
}

function selectChapter(next) {
  if (chapter !== next) stop();
  chapter = next;
  for (const pane of panes) pane.hidden = pane.dataset.pane !== chapter;
  for (const button of chapterButtons) {
    if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(button.dataset.chapter === chapter));
  }
  updateSearch();
  drawLab();
  drawGraph();
}

const tree = document.querySelector('.mind-tree');
const topicButtons = [...tree.querySelectorAll('[data-topic]')];
const modeButtons = [...document.querySelectorAll('[data-map-mode]')];

function chooseTopic(id, overview = false) {
  tree.classList.toggle('overview', overview);
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String((button.dataset.mapMode === 'all') === overview));
  }
  for (const button of topicButtons) {
    const active = id === button.dataset.topic;
    button.setAttribute('aria-pressed', String(active));
    $(button.getAttribute('aria-controls')).hidden = !overview && !active;
  }
}

for (const button of topicButtons) {
  button.addEventListener('click', () => {
    chooseTopic(button.dataset.topic);
    history.replaceState(null, '', '#topic-' + button.dataset.topic);
  });
}
for (const button of modeButtons) {
  button.addEventListener('click', () => {
    const selected = topicButtons.find(button => button.getAttribute('aria-pressed') === 'true');
    const overview = button.dataset.mapMode === 'all';
    chooseTopic(selected.dataset.topic, overview);
    history.replaceState(null, '', overview ? '#map-all' : '#topic-' + selected.dataset.topic);
  });
}

function goToHash() {
  const id = location.hash.slice(1);
  if (!/^[a-z\d-]+$/.test(id)) return;
  if (id === 'map-all') {
    chooseTopic('initial', true);
    $('mindmap').scrollIntoView();
    return;
  }
  const target = $(id);
  if (!target) return;
  if (target.classList.contains('topic')) {
    chooseTopic(id.slice('topic-'.length));
    $('mindmap').scrollIntoView();
    return;
  }
  const pane = target.closest('[data-pane]');
  if (pane) {
    selectChapter(pane.dataset.pane);
    const lesson = target.closest('.lesson');
    if (lesson) lesson.open = true;
    if (target.classList.contains('proof-step')) target.open = true;
    if (target.classList.contains('formula-card') && target.hidden) {
      search.value = '';
      updateSearch();
    }
  }
  target.scrollIntoView();
}

function closeMenu() {
  const button = document.querySelector('.menu-button');
  $('side-menu').classList.remove('open');
  button.setAttribute('aria-expanded', 'false');
}

for (const button of chapterButtons) {
  button.addEventListener('click', () => {
    selectChapter(button.dataset.chapter);
    const destination = button.dataset.destination;
    if (destination) {
      closeMenu();
      if (location.hash === '#' + destination) $(destination).scrollIntoView();
      else location.hash = destination;
    }
  });
}
for (const link of document.querySelectorAll('.resource-nav a')) link.addEventListener('click', closeMenu);
document.querySelector('.menu-button').addEventListener('click', event => {
  const expanded = $('side-menu').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(expanded));
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) {
    event.preventDefault();
    goToHash();
  }
});
window.addEventListener('hashchange', goToHash);
search.addEventListener('input', updateSearch);
for (const input of document.querySelectorAll('.controls input, .controls select')) {
  input.addEventListener('input', () => {
    if (input.id.endsWith('-time')) stop();
    drawLab();
  });
}

const playButton = (which) => document.querySelector('[data-play="' + which + '"]');

function stop() {
  if (!running) return;
  cancelAnimationFrame(running.frame);
  playButton(running.which).textContent = '播放';
  running = null;
}

function play(which) {
  if (running) {
    stop();
    return;
  }
  const slider = $(which + '-time');
  const minimum = +slider.min;
  const maximum = +slider.max;
  const start = +slider.value >= maximum ? minimum : +slider.value;
  const since = performance.now();
  const speed = motion.matches ? .4 : .66;
  playButton(which).textContent = '暂停';
  const tick = (now) => {
    const value = Math.min(maximum, start + (now - since) / 1000 * speed);
    slider.value = format(value);
    drawLab();
    if (value >= maximum) stop();
    else running.frame = requestAnimationFrame(tick);
  };
  running = { which, frame: requestAnimationFrame(tick) };
}

for (const button of document.querySelectorAll('[data-play]')) button.addEventListener('click', () => play(button.dataset.play));
for (const button of document.querySelectorAll('[data-reset]')) {
  button.addEventListener('click', () => {
    stop();
    const panel = $(button.dataset.reset + '-lab');
    for (const input of panel.querySelectorAll('input')) input.value = input.defaultValue;
    for (const select of panel.querySelectorAll('select')) select.selectedIndex = 0;
    drawLab();
  });
}

const sizeObserver = new ResizeObserver((entries) => {
  const ids = new Set(entries.map(entry => entry.target.id));
  if (ids.has('hero-art')) drawHero();
  if (ids.has('heat-plot') || ids.has('wave-plot')) drawLab();
  if (ids.has('dependencies')) drawGraph();
});
for (const id of ['hero-art', 'heat-plot', 'wave-plot', 'dependencies']) sizeObserver.observe($(id));

selectChapter('heat');
goToHash();

// Join the selected problem to the centres of both answers as text wraps.
const mapObserver = new ResizeObserver(positionBranches);
function positionBranches() {
  const pair = tree.querySelector('.topic:not([hidden]) .branch-pair');
  if (!pair || tree.classList.contains('overview')) return;
  const first = pair.firstElementChild.getBoundingClientRect();
  const last = pair.lastElementChild.getBoundingClientRect();
  const selected = tree.querySelector('[data-topic][aria-pressed="true"]').getBoundingClientRect();
  const centre = selected.top + selected.height / 2;
  const start = Math.min(first.height / 2, centre - first.top);
  const end = Math.min(last.height / 2, last.bottom - centre);
  pair.style.setProperty('--branch-start', start + 'px');
  pair.style.setProperty('--branch-end', end + 'px');
}
for (const element of tree.querySelectorAll('.map-choices, .map-answer, .map-origin')) {
  mapObserver.observe(element);
}
