/*
  AIRIS hero: pointer tilt for the 3D unit (the unit itself is built from CSS 3D boxes in index.html),
  the airflow canvas (hot air in, cooled air out), and the outside/inside temperature read-out.
  No libraries. The flow pauses when the hero is off screen or the tab is hidden.
*/
(function () {
  'use strict';

  var hero = document.getElementById('top');
  var art = document.getElementById('heroArt');
  var scene = document.getElementById('scene');
  var canvas = document.getElementById('flow');
  if (!hero || !art || !canvas) { return; }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ---------- Pointer tilt ---------- */
  if (!reduce && !coarse && scene) {
    var tiltRaf = 0, tx = 0, ty = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (tiltRaf) { return; }
      tiltRaf = window.requestAnimationFrame(function () {
        tiltRaf = 0;
        scene.style.setProperty('--px', tx.toFixed(3));
        scene.style.setProperty('--py', ty.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', function () {
      scene.style.setProperty('--px', '0');
      scene.style.setProperty('--py', '0');
    });
  }

  /* ---------- Airflow canvas ---------- */
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, dpr = 1;
  var dir = document.documentElement.dir === 'rtl' ? -1 : 1; // screen direction of the flow: toward the unit from the text side
  var HOT = [246, 180, 84], COOL = [120, 225, 250];
  var parts = [];
  var running = false, visible = true, rafId = 0, last = 0;

  function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  function makeParticle(spread) {
    return {
      p: spread ? Math.random() : 0,
      lane: 0.1 + Math.random() * 0.8,
      v: 0.055 + Math.random() * 0.05,
      ph: Math.random() * Math.PI * 2,
      amp: 0.012 + Math.random() * 0.03,
      px: null, py: null
    };
  }

  function pos(q) {
    var x = dir > 0 ? q.p * W : (1 - q.p) * W;
    var turb = 0.4 + smooth(0.5, 1, q.p) * 1.6;               // air gets more turbulent after the unit
    var y = (q.lane + Math.sin(q.p * 9 + q.ph) * q.amp * turb) * H;
    return [x, y];
  }

  function size() {
    var r = art.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var n = W < 380 ? 34 : (W < 480 ? 46 : 64);
    parts = [];
    for (var i = 0; i < n; i++) { parts.push(makeParticle(true)); }
  }

  function step(dt) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineCap = 'round';
    for (var i = 0; i < parts.length; i++) {
      var q = parts[i];
      q.p += q.v * dt;
      if (q.p >= 1) { parts[i] = q = makeParticle(false); }
      var xy = pos(q);
      var m = smooth(0.4, 0.6, q.p);
      var rr = Math.round(HOT[0] + (COOL[0] - HOT[0]) * m);
      var gg = Math.round(HOT[1] + (COOL[1] - HOT[1]) * m);
      var bb = Math.round(HOT[2] + (COOL[2] - HOT[2]) * m);
      var a = Math.min(smooth(0, 0.1, q.p), 1 - smooth(0.9, 1, q.p)) * 0.9;
      if (q.px !== null) {
        ctx.strokeStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + a.toFixed(3) + ')';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(q.px, q.py);
        ctx.lineTo(xy[0], xy[1]);
        ctx.stroke();
      }
      q.px = xy[0]; q.py = xy[1];
    }
  }

  function loop(ts) {
    if (!running) { return; }
    var dt = last ? Math.min((ts - last) / 1000, 0.05) : 0.016;
    last = ts;
    step(dt);
    rafId = window.requestAnimationFrame(loop);
  }
  function start() {
    if (running || reduce || !visible || document.hidden) { return; }
    running = true; last = 0;
    rafId = window.requestAnimationFrame(loop);
  }
  function stop() { running = false; if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; } }

  function drawStill() {
    for (var i = 0; i < 160; i++) { step(0.016); }
  }

  size();
  if (reduce) { drawStill(); } else { start(); }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { start(); } else { stop(); }
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () { size(); if (reduce) { drawStill(); } }, 150);
  });
  document.addEventListener('airis:lang', function () {
    dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    ctx.clearRect(0, 0, W, H);
    parts.forEach(function (q) { q.px = null; });
    if (reduce) { drawStill(); }
  });

  /* ---------- Temperature read-out: outside 38 stays, inside counts down to 24 once ---------- */
  var tin = document.getElementById('tempIn');
  if (tin && !reduce) {
    var from = 38, to = 24, dur = 2600, t0 = null;
    tin.textContent = String(from);
    var tick = function (ts) {
      if (t0 === null) { t0 = ts; }
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      tin.textContent = String(Math.round(from + (to - from) * eased));
      if (p < 1) { window.requestAnimationFrame(tick); }
    };
    window.setTimeout(function () { window.requestAnimationFrame(tick); }, 400);
  }
})();
