// Step-by-step shows of the real editor: used on How it works and the home page.
// Markup: #show (data-shows="ai build" or "ai"), optional .show-tab buttons.
// ── Shows: real editor screenshots stepped through with a zoom, a ring on
// the control in question and a caption. Boxes are in the 1440x810 CSS
// pixels the screenshots were taken at (img/how-it-works/*.webp, 0.2.0).
// To refresh after a UI change: retake the frames, then update the boxes.
(function () {
  var W0 = 1440, H0 = 810, DIR = 'img/how-it-works/';
  var SHOWS = {
    ai: { label: 'AI Assistant', steps: [
      { img: 'ai-1', box: [453, 7, 109, 26], text: 'Click AI Assistant in the toolbar.' },
      { img: 'ai-2', box: [456, 285, 528, 63], pad: 1, focus: [439, 122, 562, 566], text: 'Describe your idea in your own words: when to enter, when to exit, the stop-loss.' },
      { img: 'ai-3', box: [456, 356, 113, 28], focus: [439, 122, 562, 566], click: true, text: 'Copy prompt. It lists every node the editor has, so the AI works only with what really exists.' },
      { img: 'ai-3', chat: true, text: 'Paste it into ChatGPT, Claude, Gemini or Grok and send. The AI answers with the strategy as a graph.' },
      { img: 'ai-4', box: [456, 506, 528, 93], pad: 1, focus: [439, 122, 562, 566], text: 'Paste the whole reply back. The editor finds the graph in it, wherever it is.' },
      { img: 'ai-5', box: [883, 728, 103, 30], focus: [439, 40, 562, 731], click: true, text: 'Check reply: the editor tells you in plain words what the strategy will do. Looks right? Load graph.' },
      { img: 'ai-6', box: [890, 7, 76, 26], zoom: false, text: 'The strategy is on the canvas, already checked: ✓ Ready.' },
      { img: 'ai-7', focus: [359, 190, 722, 431], text: 'Generate Pine Script. The code compiles in TradingView as it is.' }
    ] },
    build: { label: 'Building by hand', steps: [
      { img: 'build-1', box: [289, 45, 230, 28], click: true, text: 'File → New strategy.' },
      { img: 'build-2', box: [879, 7, 198, 26], zoom: false, text: 'You start with the essentials: price, a Long Signal with its stop-loss, Strategy Settings. The status names the next step.' },
      { img: 'build-3', box: [470, 193, 170, 145], text: 'Drag RSI from the palette into the gap. It wires itself to the price.' },
      { img: 'build-4', box: [621, 215, 114, 24], text: 'Add a Compare and drag a wire from RSI to its input.' },
      { img: 'build-5', box: [974, 7, 103, 26], wide: true, text: 'Connect it to Long Signal. Amber means "compiles, but take a look": RSI > 0 is always true.' },
      { img: 'build-6', box: [1190, 150, 240, 105], focus: [760, 40, 680, 383], text: 'Click Compare and set the rule in Properties: RSI < 30.' },
      { img: 'build-7', box: [966, 7, 76, 26], zoom: false, text: '✓ Ready. Nothing left to fix: generate the script or open it in TradingView.' }
    ] }
  };
  var stage = document.getElementById('show-stage'), layer = document.getElementById('show-layer');
  var ring = document.getElementById('show-ring'), cursor = document.getElementById('show-cursor');
  var chat = document.getElementById('show-chat'), textEl = document.getElementById('show-text');
  var nEl = document.getElementById('show-n'), dotsEl = document.getElementById('show-dots');
  var playBtn = document.getElementById('show-play'), playIcon = document.getElementById('show-play-icon');
  if (!stage) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var showEl = document.getElementById('show');
  var LIST = ((showEl && showEl.getAttribute('data-shows')) || 'ai build').split(' ');
  var cur = LIST[0], i = 0, playing = !reduce, visible = false, timer = null, frames = {};
  var PAUSE = 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z', PLAY = 'M8 5v14l11-7z';
  if (reduce) layer.style.transition = 'none';

  function frame(name) {
    if (!frames[name]) {
      var im = document.createElement('img');
      im.className = 'show-frame'; im.alt = ''; im.decoding = 'async';
      im.src = DIR + name + '.webp';
      layer.insertBefore(im, ring);
      frames[name] = im;
    }
    return frames[name];
  }
  function preload(show) { show.steps.forEach(function (s) { frame(s.img); }); }

  // Zoom so the focus area fills the stage (at most 2x), never past the edges.
  function view(s) {
    var f = s.focus;
    if (s.zoom === false) f = null;
    if (!f && s.box && !s.wide && s.zoom !== false) {
      var fw = Math.max(s.box[2] * 2.6, 640), fh = fw * H0 / W0;
      f = [s.box[0] + s.box[2] / 2 - fw / 2, s.box[1] + s.box[3] / 2 - fh / 2, fw, fh];
    }
    if (s.wide && s.box) { var ww = 900; f = [s.box[0] + s.box[2] / 2 - ww / 2, 0, ww, ww * H0 / W0]; }
    var W = stage.clientWidth, H = stage.clientHeight;
    if (!f) { layer.style.transform = 'none'; size(1); return; }
    var k = Math.max(1, Math.min(2, Math.min(W0 / f[2], H0 / f[3])));
    var cx = (f[0] + f[2] / 2) / W0 * W, cy = (f[1] + f[3] / 2) / H0 * H;
    var tx = Math.min(0, Math.max(W - W * k, W / 2 - cx * k));
    var ty = Math.min(0, Math.max(H - H * k, H / 2 - cy * k));
    layer.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + k + ')';
    size(k);
  }
  // ring and cursor keep their on-screen size whatever the zoom
  function size(k) {
    var c = 12 / k;
    cursor.style.width = cursor.style.height = c + 'px';
    cursor.style.margin = (-c / 2) + 'px 0 0 ' + (-c / 2) + 'px';
    ring.style.borderWidth = (2 / k) + 'px';
  }
  function pct(v, d) { return (v / d * 100) + '%'; }

  function show(n) {
    var steps = SHOWS[cur].steps;
    i = (n + steps.length) % steps.length;
    var s = steps[i];
    Object.keys(frames).forEach(function (k) { frames[k].classList.toggle('on', k === s.img); });
    view(s);
    layer.classList.toggle('dim', !!s.chat);
    chat.classList.toggle('on', !!s.chat);
    ring.classList.remove('on'); cursor.classList.remove('click');
    if (s.box) {
      var p = s.pad != null ? s.pad : 6, b = s.box;
      ring.style.left = pct(b[0] - p, W0); ring.style.top = pct(b[1] - p, H0);
      ring.style.width = pct(b[2] + 2 * p, W0); ring.style.height = pct(b[3] + 2 * p, H0);
      // beside the target's lower-right corner, so it never hides the label
      cursor.style.left = pct(b[0] + b[2] + 2, W0); cursor.style.top = pct(b[1] + b[3] + 2, H0);
      cursor.classList.add('on');
      setTimeout(function () {
        ring.classList.add('on');
        if (s.click) { void cursor.offsetWidth; cursor.classList.add('click'); }
      }, reduce ? 0 : 750);
    } else {
      cursor.classList.remove('on');
    }
    frames[s.img].alt = s.text;
    textEl.textContent = s.text;
    nEl.textContent = (i + 1) + '/' + steps.length;
    Array.prototype.forEach.call(dotsEl.children, function (d, k) { d.classList.toggle('on', k === i); });
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible) return;
    var s = SHOWS[cur].steps[i];
    var ms = Math.min(7500, 2600 + s.text.length * 40) + (i === SHOWS[cur].steps.length - 1 ? 1500 : 0);
    timer = setTimeout(function () { show(i + 1); }, ms);
  }
  function setPlaying(on) {
    playing = on;
    playIcon.setAttribute('d', on ? PAUSE : PLAY);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    schedule();
  }
  function load(name) {
    cur = name;
    var lab = document.getElementById('show-label'); if (lab) lab.textContent = SHOWS[name].label;
    document.querySelectorAll('.show-tab').forEach(function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-show') === name ? 'true' : 'false');
    });
    dotsEl.innerHTML = '';
    SHOWS[name].steps.forEach(function (s, k) {
      var d = document.createElement('button');
      d.className = 'show-dot'; d.setAttribute('aria-label', 'Step ' + (k + 1));
      d.addEventListener('click', function () { setPlaying(false); show(k); });
      dotsEl.appendChild(d);
    });
    preload(SHOWS[name]);
    show(0);
  }

  document.querySelectorAll('.show-tab').forEach(function (t) {
    t.addEventListener('click', function () { load(t.getAttribute('data-show')); });
  });
  document.getElementById('show-prev').addEventListener('click', function () { setPlaying(false); show(i - 1); });
  document.getElementById('show-next').addEventListener('click', function () { setPlaying(false); show(i + 1); });
  playBtn.addEventListener('click', function () {
    var last = i === SHOWS[cur].steps.length - 1;
    setPlaying(!playing);
    if (playing && last) show(0);
  });
  if (window.ResizeObserver) new ResizeObserver(function () { view(SHOWS[cur].steps[i]); }).observe(stage);
  // The first frame shows at once; it plays only while on screen.
  load(cur);
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      schedule();
    }, { threshold: 0.35 }).observe(stage);
  } else { visible = true; schedule(); }
  setPlaying(playing);
})();
