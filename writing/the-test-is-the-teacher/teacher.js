/* The Test Is the Teacher (Harmonized Edition): progressive enhancement script.
   Zero dependencies, zero external requests.
   The page is 100% complete without this script (static vector fallbacks render for no-JS & print).
   With it:
   1. Folds the source list behind a button so the page ends cleanly (opens on hash/click/print);
   2. Opens inline click-to-peek citation drawers for each note numeral;
   3. Runs subtle CSS dash flow on the Section 03 practice SVG only while visible in the viewport;
   4. Hydrates viewport-gated, Retina-crisp interactive canvases for the Hero Distribution Shift
      and Section 06 Pareto Jump figures, respecting ResizeObserver, fonts.ready, and prefers-reduced-motion. */
(function () {
  'use strict';
  var D = document;
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- 1. source list fold */
  var section = D.getElementById('sources');
  var list = D.getElementById('src-list');
  var button = null;

  function setSources(open) {
    if (!button) return;
    list.hidden = !open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Hide the sources' : 'Show all ' + list.children.length + ' sources';
  }
  function hashIsSource() { return /^#(sources|src-\d+)$/.test(location.hash); }
  function showTarget() {
    if (!hashIsSource()) return;
    setSources(true);
    var target = D.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  if (section && list && !section.hasAttribute('data-open')) {
    button = D.createElement('button');
    button.type = 'button';
    button.className = 'tt-src-toggle';
    button.setAttribute('aria-controls', 'src-list');
    list.parentNode.insertBefore(button, list);
    setSources(hashIsSource());
    button.addEventListener('click', function () { setSources(list.hidden); });
    D.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href="#sources"]') : null;
      if (a) setSources(true);
    }, true);
    window.addEventListener('hashchange', showTarget);
    window.addEventListener('load', showTarget);
  }

  /* ---------------------------------------------------------------- 2. viewport-gated Section 03 SVG pulse */
  var loopWrap = D.querySelector('[data-loop-svg]');
  if (loopWrap && !rm && 'IntersectionObserver' in window) {
    var ioLoop = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        loopWrap.classList.toggle('in-view', entry.isIntersecting);
      });
    }, { threshold: 0.15 });
    ioLoop.observe(loopWrap);
  }

  /* ---------------------------------------------------------------- 3. responsive interactive canvases */
  var SANS = '"Chivo", "Chivo Fallback", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  var MONO = '"Chivo Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';

  function gaussian(x, mu, sd) {
    var z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Deterministic pseudo-random sample swarm for Distribution Shift
  var SWARM = (function () {
    var arr = [];
    for (var i = 0; i < 58; i++) {
      var s1 = Math.sin(i * 12.9898) * 43758.5453; s1 -= Math.floor(s1);
      var s2 = Math.sin(i * 78.233 + 1.7) * 43758.5453; s2 -= Math.floor(s2);
      var s3 = Math.sin(i * 45.164 + 3.1) * 43758.5453; s3 -= Math.floor(s3);
      var u1 = Math.max(0.015, Math.min(0.985, s1));
      var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * s2);
      arr.push({
        z: Math.max(-2.5, Math.min(2.5, z)),
        s2: s2,
        phase: s3 * Math.PI * 2,
        speed: 0.42 + s3 * 0.65
      });
    }
    return arr;
  })();

  /* ---- Renderer A: Hero Distribution Shift (Pure 1) ---- */
  function drawDist(ctx, W, H, p, nowSec) {
    var compact = W < 420;
    var tiny = W < 345;
    var padX = compact ? 14 : 22;
    var headerY = compact ? 21 : 25;
    var ruleY = compact ? 31 : 36;
    var L = padX;
    var R = W - padX;
    var plotW = R - L;
    var TOP = ruleY + (compact ? 17 : 22);
    var bottomPad = compact ? 42 : 52;
    var BASE = H - bottomPad;
    var plotH = Math.max(96, BASE - TOP);

    var gateMin = compact ? 0.60 : 0.64;
    var mu0 = compact ? 0.35 : 0.37;
    var mu1 = compact ? 0.79 : 0.805;
    var mu = mu0 + (mu1 - mu0) * p;
    var sd = 0.215 - 0.145 * p;
    var gx = L + gateMin * plotW;

    // White plate
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Header bar
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 ' + (compact ? '10.5px ' : '11px ') + MONO;
    ctx.fillStyle = '#1b3d4a';
    ctx.textAlign = 'left';
    var title = p < 0.05
      ? (compact ? 'UNTRAINED BASE' : 'UNTRAINED OPEN BASE')
      : p < 0.85
        ? (compact ? 'PRACTICING ON TEST' : 'PRACTICING AGAINST YOUR TEST')
        : (compact ? 'CONVERGED ON TEST' : 'CONVERGED INSIDE YOUR TEST');
    ctx.fillText(title, L, headerY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10px ' : '10px ') + MONO;
    ctx.fillText('ILLUSTRATIVE', R, headerY);

    ctx.strokeStyle = '#e5e3dd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L, ruleY);
    ctx.lineTo(R, ruleY);
    ctx.stroke();

    // Target zone wash (right of verifier threshold)
    var grad = ctx.createLinearGradient(gx, TOP, gx, BASE);
    grad.addColorStop(0, 'rgba(38, 83, 99, 0.105)');
    grad.addColorStop(1, 'rgba(38, 83, 99, 0.02)');
    ctx.fillStyle = grad;
    ctx.fillRect(gx, TOP - 4, R - gx, BASE - TOP + 4);

    // Dashed vertical verifier line
    ctx.save();
    ctx.strokeStyle = '#265363';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(gx, TOP - 5);
    ctx.lineTo(gx, BASE);
    ctx.stroke();
    ctx.restore();

    // Gate labels (guaranteed fit within right panel)
    var gateAvail = R - gx - 9;
    ctx.fillStyle = '#1b3d4a';
    ctx.font = '500 ' + (compact ? '10.5px ' : '11px ') + MONO;
    ctx.textAlign = 'left';
    ctx.fillText('YOUR TEST', gx + 7, TOP + 8);

    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10px ' : '10.5px ') + SANS;
    var subFull = 'Swahili · 1 SMS · rules · cost';
    var subMed = 'Swahili · 1 SMS · rules';
    var subShort = 'Swahili · SMS · rules';
    var subTxt = ctx.measureText(subFull).width <= gateAvail ? subFull
      : ctx.measureText(subMed).width <= gateAvail ? subMed : subShort;
    ctx.fillText(subTxt, gx + 7, TOP + (compact ? 21 : 22));

    // Peak scaling: reserve top 26% of plotH for gate labels so peak never collides
    var maxPeakH = plotH * 0.72;
    var baseScale = plotH * 0.175;
    var livePeakRaw = gaussian(mu, mu, sd);
    var scaleY = Math.min(baseScale, maxPeakH / Math.max(1.8, livePeakRaw));

    // Ghost untrained bell (appears once practice begins)
    if (p > 0.08) {
      var ghostAlpha = Math.min(1, (p - 0.08) / 0.22);
      ctx.save();
      ctx.globalAlpha = ghostAlpha;
      ctx.beginPath();
      for (var g = 0; g <= 110; g++) {
        var gu = g / 110;
        var gy = BASE - Math.min(maxPeakH, gaussian(gu, mu0, 0.215) * baseScale);
        if (g === 0) ctx.moveTo(L + gu * plotW, gy);
        else ctx.lineTo(L + gu * plotW, gy);
      }
      ctx.strokeStyle = 'rgba(180, 178, 171, 0.62)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (p > 0.34) {
        var lblA = Math.min(1, (p - 0.34) / 0.24);
        ctx.globalAlpha = lblA;
        var gPeakY = BASE - Math.min(maxPeakH, gaussian(mu0, mu0, 0.215) * baseScale);
        ctx.fillStyle = '#6b6a64';
        ctx.font = '400 ' + (compact ? '10.5px ' : '11px ') + SANS;
        ctx.textAlign = 'center';
        ctx.fillText(compact ? 'Untrained base' : 'Base before practice', L + mu0 * plotW, gPeakY - 8);
      }
      ctx.restore();
    }

    // Fail tail fill (left of gate)
    ctx.beginPath();
    ctx.moveTo(L, BASE);
    for (var i = 0; i <= 90; i++) {
      var uL = (i / 90) * gateMin;
      ctx.lineTo(L + uL * plotW, BASE - gaussian(uL, mu, sd) * scaleY);
    }
    ctx.lineTo(gx, BASE);
    ctx.closePath();
    ctx.fillStyle = 'rgba(166, 58, 43, 0.11)';
    ctx.fill();

    // Pass region fill (right of gate)
    ctx.beginPath();
    ctx.moveTo(gx, BASE);
    for (var j = 0; j <= 80; j++) {
      var uR = gateMin + (j / 80) * (1 - gateMin);
      ctx.lineTo(L + uR * plotW, BASE - gaussian(uR, mu, sd) * scaleY);
    }
    ctx.lineTo(R, BASE);
    ctx.closePath();
    ctx.fillStyle = 'rgba(38, 83, 99, 0.22)';
    ctx.fill();

    // Crisp two-tone curve stroke
    ctx.lineWidth = compact ? 2.1 : 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var k = 0; k <= 90; k++) {
      var uS1 = (k / 90) * gateMin;
      var py1 = BASE - gaussian(uS1, mu, sd) * scaleY;
      if (k === 0) ctx.moveTo(L + uS1 * plotW, py1);
      else ctx.lineTo(L + uS1 * plotW, py1);
    }
    ctx.strokeStyle = '#a63a2b';
    ctx.stroke();

    ctx.beginPath();
    for (var m = 0; m <= 80; m++) {
      var uS2 = gateMin + (m / 80) * (1 - gateMin);
      var py2 = BASE - gaussian(uS2, mu, sd) * scaleY;
      if (m === 0) ctx.moveTo(L + uS2 * plotW, py2);
      else ctx.lineTo(L + uS2 * plotW, py2);
    }
    ctx.strokeStyle = '#1b3d4a';
    ctx.stroke();

    // Swarming reply dots
    var dotRPass = compact ? 2.2 : 2.6;
    var dotRFail = compact ? 1.85 : 2.1;
    for (var d = 0; d < SWARM.length; d++) {
      var s = SWARM[d];
      var drift = rm ? 0 : Math.sin(nowSec * s.speed * 1.9 + s.phase) * 0.012;
      var du = Math.max(0.02, Math.min(0.98, mu + s.z * sd * 0.92 + drift));
      var envH = gaussian(du, mu, sd) * scaleY;
      if (envH < 5) continue;
      var bob = rm ? 0 : Math.sin(nowSec * s.speed + s.phase) * 0.075;
      var py = BASE - 3 - envH * (0.14 + 0.72 * ((s.s2 + bob + 1) % 1));
      ctx.beginPath();
      ctx.arc(L + du * plotW, py, du >= gateMin ? dotRPass : dotRFail, 0, Math.PI * 2);
      ctx.fillStyle = du >= gateMin ? 'rgba(27, 61, 74, 0.85)' : 'rgba(166, 58, 43, 0.62)';
      ctx.fill();
    }

    // Baseline axis
    ctx.strokeStyle = '#0b0b0a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L, BASE);
    ctx.lineTo(R, BASE);
    ctx.stroke();

    // Axis labels
    var axY = BASE + (compact ? 17 : 19);
    ctx.font = '400 ' + (compact ? '10.5px ' : '11.5px ') + SANS;
    ctx.fillStyle = '#a63a2b';
    ctx.textAlign = 'left';
    ctx.fillText(tiny ? '← Missed' : compact ? '← Missed (penalized)' : '← Missed attempts (penalized)', L, axY);

    ctx.fillStyle = '#1b3d4a';
    ctx.font = '500 ' + (compact ? '10.5px ' : '11.5px ') + SANS;
    ctx.textAlign = 'right';
    ctx.fillText(tiny ? 'Passing →' : compact ? 'Passing (reinforced) →' : 'Passing attempts (reinforced) →', R, axY);

    // Subtle bottom micro-caption inside plate (gives context on dots)
    var noteY = H - (compact ? 9 : 11);
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10.5px ' : '11px ') + SANS;
    ctx.textAlign = 'left';
    ctx.fillText('Each dot is one model reply.', L, noteY);
  }

  /* ---- Renderer B: Section 06 Pareto Jump (Pure 2, Qualitative Factual Y) ---- */
  function drawPareto(ctx, W, H, p, nowSec) {
    var compact = W < 520;
    var tiny = W < 385;
    var ultraTiny = W < 315;
    var padX = compact ? 12 : 20;
    var headerY = compact ? 20 : 24;
    var ruleY = compact ? 30 : 35;
    var L = tiny ? 50 : compact ? 60 : 78;
    var R = W - (compact ? 16 : 24);
    var T = ruleY + (compact ? 11 : 13);
    var B = H - (compact ? 42 : 48);
    var plotW = R - L;
    var plotH = B - T;

    var logMin = Math.log10(tiny ? 260 : 240);
    var logMax = Math.log10(tiny ? 41000 : 44000);
    function xOfCost(usd) {
      return L + ((Math.log10(usd) - logMin) / (logMax - logMin)) * plotW;
    }
    function yOfQ(q) { return B - q * plotH; }

    var qBar = compact ? 0.57 : 0.60;
    var qBase = ultraTiny ? 0.25 : 0.21;
    var qTop = compact ? 0.78 : 0.81;
    var qFront = compact ? 0.71 : 0.77;

    var barY = yOfQ(qBar);
    var baseY = yOfQ(qBase);
    var topY = yOfQ(qTop);
    var fY = yOfQ(qFront);
    var cx = xOfCost(540);
    var smsX1 = xOfCost(2000);
    var smsX2 = xOfCost(6000);
    var fx = xOfCost(27000);

    // White plate
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 ' + (compact ? '10.5px ' : '11px ') + MONO;
    ctx.fillStyle = '#1b3d4a';
    ctx.textAlign = 'left';
    ctx.fillText(tiny ? 'LOCAL FIT VS. COST' : 'LOCAL FIT VS. DAILY COST', padX, headerY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10px ' : '10.5px ') + MONO;
    ctx.fillText(tiny ? '1M WORKFLOWS' : '1M MULTI-TURN WORKFLOWS', W - padX, headerY);

    ctx.strokeStyle = '#e5e3dd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, ruleY);
    ctx.lineTo(W - padX, ruleY);
    ctx.stroke();

    // Shaded Kenya SMS band ($2k–$6k)
    ctx.fillStyle = 'rgba(180, 178, 171, 0.14)';
    ctx.fillRect(smsX1, T, smsX2 - smsX1, B - T);
    ctx.strokeStyle = 'rgba(107, 106, 100, 0.34)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(smsX1, T); ctx.lineTo(smsX1, B);
    ctx.moveTo(smsX2, T); ctx.lineTo(smsX2, B);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10px ' : '10.5px ') + MONO;
    ctx.textAlign = 'center';
    ctx.fillText(tiny ? 'SMS' : 'Kenya SMS', (smsX1 + smsX2) / 2, B - 8);

    // Top-left TARGET ZONE
    var tg = ctx.createLinearGradient(L, T, L, barY);
    tg.addColorStop(0, 'rgba(38, 83, 99, 0.11)');
    tg.addColorStop(1, 'rgba(38, 83, 99, 0.03)');
    ctx.fillStyle = tg;
    ctx.fillRect(L, T, smsX1 - L, barY - T);

    ctx.fillStyle = '#1b3d4a';
    ctx.font = '500 ' + (compact ? '10px ' : '10.5px ') + MONO;
    ctx.textAlign = 'left';
    ctx.fillText(compact ? 'TARGET ZONE' : 'TARGET ZONE · PASSES & FITS P&L', L + 8, T + 14);

    // Horizontal verifier threshold bar
    ctx.strokeStyle = '#265363';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(L, barY);
    ctx.lineTo(R, barY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#1b3d4a';
    ctx.font = '500 ' + (compact ? '10px ' : '10.5px ') + MONO;
    ctx.textAlign = 'center';
    ctx.fillText(tiny ? 'Your test' : 'Your test bar', (smsX1 + smsX2) / 2, barY + 14);

    // Old trade-off diagonal dashed curve (capability-cost scissors)
    ctx.save();
    ctx.strokeStyle = 'rgba(180, 178, 171, 0.72)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx + 5, baseY - 4);
    ctx.quadraticCurveTo((cx + fx) * 0.45, baseY - (baseY - fY) * 0.28, fx - 5, fY + 4);
    ctx.stroke();
    ctx.setLineDash([]);

    // Place scissors label cleanly beneath the dashed curve with zero overlap
    ctx.fillStyle = '#8a8880';
    ctx.font = 'italic 400 ' + (compact ? '10px ' : '11px ') + SANS;
    if (!compact) {
      ctx.textAlign = 'left';
      ctx.fillText('Old trade-off: capability-cost scissors', smsX1 + 36, yOfQ(0.28));
    } else if (!tiny) {
      ctx.textAlign = 'center';
      ctx.fillText('Old trade-off', (smsX2 + fx) / 2, yOfQ(0.32));
    }
    ctx.restore();

    // Axes (Swiss L-frame)
    ctx.strokeStyle = '#0b0b0a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L, T);
    ctx.lineTo(L, B);
    ctx.lineTo(R, B);
    ctx.stroke();

    // Qualitative Y-axis labels (zero fabricated accuracy percentages)
    ctx.save();
    ctx.textAlign = 'right';
    var yFont = (compact ? '10.5px ' : '11.5px ') + SANS;
    ctx.fillStyle = '#1b3d4a';
    ctx.font = '500 ' + yFont;
    ctx.fillText('Passes', L - 8, yOfQ(0.81));
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + yFont;
    ctx.fillText(tiny ? 'test' : 'your test', L - 8, yOfQ(0.81) + (compact ? 12 : 13));

    ctx.fillStyle = '#a63a2b';
    ctx.font = '500 ' + yFont;
    ctx.fillText('Fails', L - 8, yOfQ(0.24));
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + yFont;
    ctx.fillText(tiny ? 'test' : 'local test', L - 8, yOfQ(0.24) + (compact ? 12 : 13));
    ctx.restore();

    // Log-cost X-axis ticks
    var ticks = [[540, '$540'], [2000, '$2k'], [6000, '$6k'], [27000, '$27k']];
    ctx.textAlign = 'center';
    for (var ti = 0; ti < ticks.length; ti++) {
      var val = ticks[ti][0];
      var tlbl = ticks[ti][1];
      var tx = xOfCost(val);
      ctx.strokeStyle = '#0b0b0a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx, B);
      ctx.lineTo(tx, B + 4);
      ctx.stroke();
      ctx.fillStyle = val === 540 ? '#1b3d4a' : val === 27000 ? '#a63a2b' : '#6b6a64';
      ctx.font = (val === 540 || val === 27000 ? '500 ' : '400 ') + (compact ? '10.5px ' : '11px ') + MONO;
      ctx.fillText(tlbl, tx, B + 17);
    }

    // X-axis caption
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10.5px ' : '11.5px ') + SANS;
    ctx.textAlign = 'center';
    var xCap = tiny
      ? 'Daily cost / 1M workflows (log scale) →'
      : compact
        ? 'Daily cost per 1M multi-turn workflows (log scale) →'
        : 'Daily running cost per 1M multi-turn workflows (log scale) →';
    ctx.fillText(xCap, (L + R) / 2, H - (compact ? 8 : 10));

    // Frontier API dot ($27k, passes test, breaks P&L)
    ctx.beginPath();
    ctx.arc(fx, fY, compact ? 5.5 : 6.2, 0, Math.PI * 2);
    ctx.fillStyle = '#a63a2b';
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#a63a2b';
    if (!compact) {
      ctx.font = '500 12px ' + SANS;
      ctx.fillText('Frontier API', fx - 13, fY - 3);
      ctx.font = '400 10.5px ' + MONO;
      ctx.fillText('$27k · 4–14× SMS', fx - 13, fY + 12);
    } else {
      // Stacked cleanly above the red dot so middle-top stays wide open on phones
      ctx.font = '500 ' + (ultraTiny ? '10.5px ' : '11px ') + SANS;
      ctx.fillText('Frontier API', R - 2, T + 14);
      ctx.font = '400 10px ' + MONO;
      ctx.fillText(tiny ? '4–14× SMS' : '$27k · 4–14× SMS', R - 2, T + 27);
    }

    // Compact open base dot ($540, hollow)
    ctx.beginPath();
    ctx.arc(cx, baseY, compact ? 5.2 : 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#6b6a64';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#46453f';
    ctx.font = '500 ' + (compact ? '11px ' : '11.5px ') + SANS;
    ctx.fillText(compact ? 'Open base' : 'Compact open base', cx + 12, baseY + 4);
    ctx.fillStyle = '#6b6a64';
    ctx.font = '400 ' + (compact ? '10px ' : '10.5px ') + SANS;
    ctx.fillText(ultraTiny ? 'Cheap, fails rules' : compact ? 'Fits P&L, fails rules' : 'Fits P&L, fails local rules', cx + 12, baseY + 17);

    // Animated vertical Pareto jump along the $540 cost rail
    var jp = easeInOutCubic(Math.min(1, p));
    var curY = baseY - (baseY - topY) * jp;

    if (jp > 0.01) {
      var shaft = ctx.createLinearGradient(cx, baseY, cx, curY);
      shaft.addColorStop(0, 'rgba(38, 83, 99, 0.22)');
      shaft.addColorStop(1, '#265363');
      ctx.strokeStyle = shaft;
      ctx.lineWidth = compact ? 2.4 : 2.8;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - 6);
      ctx.lineTo(cx, curY + 7);
      ctx.stroke();

      // Subtle arrowhead while moving up
      if (jp < 0.96 && baseY - curY > 18) {
        ctx.fillStyle = '#265363';
        ctx.beginPath();
        ctx.moveTo(cx, curY + 5);
        ctx.lineTo(cx - 4.2, curY + 13);
        ctx.lineTo(cx + 4.2, curY + 13);
        ctx.closePath();
        ctx.fill();
      }

      // Mid-shaft annotation safely positioned between baseY and barY
      if (jp > 0.28) {
        var midA = Math.min(1, (jp - 0.28) / 0.24);
        ctx.save();
        ctx.globalAlpha = midA;
        ctx.fillStyle = '#1b3d4a';
        ctx.font = '500 ' + (compact ? '10px ' : '10.5px ') + MONO;
        ctx.textAlign = 'left';
        var midY = (baseY + barY) / 2 + 4;
        ctx.fillText(tiny ? '+ Taught' : '+ Taught on your test', cx + 11, midY);
        ctx.restore();
      }

      // Threshold crossing ripple
      if (curY <= barY) {
        var crossP = Math.max(0, Math.min(1, (barY - curY) / Math.max(1, barY - topY)));
        var breathe = (!rm && jp >= 0.99) ? Math.sin(nowSec * 2.2) * 1.6 : 0;
        var haloR = (compact ? 10 : 12.5) + (1 - crossP) * 9 + breathe;
        ctx.beginPath();
        ctx.arc(cx, curY, haloR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(38, 83, 99, ' + (0.14 + (1 - crossP) * 0.14).toFixed(3) + ')';
        ctx.fill();
      }

      // Moving / settled taught model node
      ctx.beginPath();
      ctx.arc(cx, curY, compact ? 5.5 : 6.2, 0, Math.PI * 2);
      ctx.fillStyle = curY <= barY ? '#1b3d4a' : '#265363';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Converged node label inside TARGET ZONE
    if (jp > 0.62) {
      var doneA = Math.min(1, (jp - 0.62) / 0.24);
      ctx.save();
      ctx.globalAlpha = doneA;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0b0b0a';
      ctx.font = '500 ' + (compact ? '11px ' : '12px ') + SANS;
      ctx.fillText(ultraTiny ? 'Taught model' : 'Taught open model', cx + (compact ? 12 : 15), topY - 3);
      ctx.fillStyle = '#1b3d4a';
      ctx.font = '500 ' + (compact ? '10px ' : '10.5px ') + MONO;
      ctx.fillText(tiny ? '$540 · 50× less' : '$540 · 50× lower cost', cx + (compact ? 12 : 15), topY + (compact ? 10 : 12));
      ctx.restore();
    }
  }

  /* ---- Reusable viewport-gated simulation controller ---- */
  function mountSim(stageSel, ctrlName, drawFn, holdSec) {
    var stage = D.querySelector(stageSel);
    if (!stage) return null;
    var canvas = stage.querySelector('canvas');
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext('2d');
    var ctrl = D.querySelector('[data-ctrl-for="' + ctrlName + '"]');
    var range = ctrl ? ctrl.querySelector('input[type="range"]') : null;
    var stateEl = ctrl ? ctrl.querySelector('[data-state]') : null;
    var toggleBtn = ctrl ? ctrl.querySelector('[data-toggle]') : null;
    var replayBtn = ctrl ? ctrl.querySelector('[data-replay]') : null;

    var W = 0;
    var H = 0;
    var dpr = 1;
    var p = rm ? 1 : 0;
    var paused = !!rm;
    var inView = false;
    var rafId = 0;
    var lastTs = 0;
    var cycleT = rm ? 5.0 : 0;

    var INTRO_SEC = 0.65;
    var GLIDE_SEC = 4.1;
    var HOLD_SEC = holdSec || 5.6;
    var TOTAL_SEC = INTRO_SEC + GLIDE_SEC + HOLD_SEC;

    function phaseLabel(val) {
      return val < 0.05 ? 'Base model' : val < 0.94 ? 'Practicing' : 'Converged';
    }

    function syncUI() {
      if (range) range.value = String(Math.round(p * 1000));
      if (stateEl) stateEl.textContent = phaseLabel(p);
      if (ctrl) ctrl.classList.toggle('is-paused', paused);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', paused ? 'Play simulation' : 'Pause simulation');
        toggleBtn.title = paused ? 'Play' : 'Pause';
      }
    }

    function resize() {
      var rect = stage.getBoundingClientRect();
      var nw = Math.max(200, Math.round(rect.width));
      var nh = Math.max(140, Math.round(rect.height));
      var ndpr = Math.min(window.devicePixelRatio || 1, 2.5);
      if (nw === W && nh === H && ndpr === dpr) return;
      W = nw; H = nh; dpr = ndpr;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now() / 1000);
    }

    function render(nowSec) {
      if (!W || !H) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFn(ctx, W, H, p, nowSec);
    }

    function tick(ts) {
      rafId = 0;
      if (!inView || paused || D.visibilityState === 'hidden') return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      cycleT = (cycleT + dt) % TOTAL_SEC;
      if (cycleT < INTRO_SEC) {
        p = 0;
      } else if (cycleT < INTRO_SEC + GLIDE_SEC) {
        p = easeInOutCubic((cycleT - INTRO_SEC) / GLIDE_SEC);
      } else {
        p = 1;
      }
      syncUI();
      render(ts / 1000);
      rafId = window.requestAnimationFrame(tick);
    }

    function kick() {
      if (rafId || !inView || paused || D.visibilityState === 'hidden') return;
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    }

    if (ctrl) ctrl.hidden = false;
    stage.classList.add('is-live');
    resize();
    syncUI();

    if (range) {
      range.addEventListener('input', function () {
        paused = true;
        stop();
        p = Number(range.value) / 1000;
        cycleT = INTRO_SEC + p * GLIDE_SEC;
        syncUI();
        render(performance.now() / 1000);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (paused) {
          if (p >= 0.98) { p = 0; cycleT = 0; }
          paused = false;
          syncUI();
          kick();
        } else {
          paused = true;
          stop();
          syncUI();
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        p = 0;
        cycleT = 0;
        paused = false;
        syncUI();
        render(performance.now() / 1000);
        kick();
      });
    }

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(resize);
      ro.observe(stage);
    } else {
      window.addEventListener('resize', resize);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) {
          resize();
          if (!paused) kick();
        } else {
          stop();
        }
      }, { threshold: 0.12 });
      io.observe(stage);
    } else {
      inView = true;
      if (!paused) kick();
    }

    D.addEventListener('visibilitychange', function () {
      if (D.visibilityState === 'hidden') stop();
      else if (inView && !paused) kick();
    });

    if (D.fonts && D.fonts.ready) {
      D.fonts.ready.then(function () {
        render(performance.now() / 1000);
      });
    }

    return { render: render, resize: resize };
  }

  mountSim('[data-dist-stage]', 'dist', drawDist, 5.5);
  mountSim('[data-pareto-stage]', 'pareto', drawPareto, 6.0);

  /* ---------------------------------------------------------------- 4. inline citation drawers */
  var notes = D.querySelectorAll('a.cite[href^="#src-"]');
  if (!notes.length) return;

  var openNote = null;
  var openDrawer = null;

  function say(msg) {
    var live = D.getElementById('live');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 50);
  }

  function close(restoreFocus) {
    if (openNote) {
      openNote.setAttribute('aria-expanded', 'false');
      if (restoreFocus) openNote.focus();
    }
    if (openDrawer && openDrawer.parentNode) openDrawer.parentNode.removeChild(openDrawer);
    openNote = null;
    openDrawer = null;
  }

  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  function build(n, src) {
    var drawer = D.createElement('aside');
    drawer.className = 'cite-drawer tt-drawer';
    drawer.setAttribute('role', 'note');
    drawer.setAttribute('aria-label', 'Source ' + n);

    var top = D.createElement('div');
    top.className = 'cite-drawer-top';
    var body = D.createElement('div');

    var k = D.createElement('p');
    k.className = 'cite-drawer-k';
    k.textContent = 'Source ' + n + ' · ' + txt(src.querySelector('.tt-src-k'));
    var t = D.createElement('p');
    t.className = 'cite-drawer-t';
    t.textContent = txt(src.querySelector('.tt-src-t'));
    var s = D.createElement('p');
    s.className = 'cite-drawer-s';
    s.textContent = txt(src.querySelector('.tt-src-s'));
    var links = D.createElement('p');
    links.className = 'cite-drawer-links';
    Array.prototype.forEach.call(src.querySelectorAll('.tt-src-l a:not(.back)'), function (a) {
      var c = D.createElement('a');
      c.href = a.href;
      c.rel = 'noopener';
      c.target = '_blank';
      c.textContent = a.textContent;
      links.appendChild(c);
    });
    var all = D.createElement('a');
    all.href = '#sources';
    all.textContent = 'All sources';
    all.addEventListener('click', function () { close(false); });
    links.appendChild(all);

    body.appendChild(k); body.appendChild(t); body.appendChild(s); body.appendChild(links);

    var x = D.createElement('button');
    x.type = 'button';
    x.className = 'cite-close';
    x.setAttribute('aria-label', 'Close source note');
    x.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    x.addEventListener('click', function () { close(true); });

    top.appendChild(body); top.appendChild(x);
    drawer.appendChild(top);
    return drawer;
  }

  function toggle(a, e) {
    var id = a.getAttribute('href').slice(1);
    var src = D.getElementById(id);
    if (!src) return;
    e.preventDefault();
    if (openNote === a) { close(false); return; }
    close(false);
    var n = txt(a);
    var drawer = build(n, src);
    var fig = a.closest('figure');
    var li = a.closest('li');
    var host = fig || a.closest('p, .es-clause') || a.parentElement;
    if (!fig && li) li.appendChild(drawer);
    else host.insertAdjacentElement('afterend', drawer);
    a.setAttribute('aria-expanded', 'true');
    openNote = a;
    openDrawer = drawer;
    say('Opened source ' + n + ': ' + txt(src.querySelector('.tt-src-t')));
  }

  Array.prototype.forEach.call(notes, function (a) {
    a.setAttribute('role', 'button');
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      toggle(a, e);
    });
    a.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Spacebar') toggle(a, e);
    });
  });

  D.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openDrawer) close(true);
  });
})();
