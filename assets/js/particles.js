// 飘落树叶粒子系统
'use strict';

(function() {
  var canvas = document.getElementById('leaves-canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var leaves = [];
  var LEAF_COUNT = 35;
  var animationId;
  var running = false;

  // 树叶形状路径
  function drawLeaf(ctx, x, y, size, rotation, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#2d5e3f';

    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.6, -size * 0.5, size * 0.6, size * 0.3, 0, size);
    ctx.bezierCurveTo(-size * 0.6, size * 0.3, -size * 0.6, -size * 0.5, 0, -size);
    ctx.fill();

    // 叶脉
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(0, -size + 2);
    ctx.lineTo(0, size - 2);
    ctx.stroke();

    ctx.restore();
  }

  function createLeaf() {
    return {
      x: Math.random() * window.innerWidth,
      y: -40 - Math.random() * window.innerHeight,
      size: 6 + Math.random() * 14,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      speedY: 0.3 + Math.random() * 0.8,
      speedX: (Math.random() - 0.5) * 0.6,
      alpha: 0.06 + Math.random() * 0.12,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.003 + Math.random() * 0.008,
      swayAmp: 15 + Math.random() * 40
    };
  }

  function initLeaves() {
    leaves.length = 0;
    for (var i = 0; i < LEAF_COUNT; i++) {
      var leaf = createLeaf();
      leaf.y = Math.random() * window.innerHeight * -1.2;
      leaves.push(leaf);
    }
  }

  function updateLeaves() {
    for (var i = 0; i < leaves.length; i++) {
      var l = leaves[i];
      l.sway += l.swaySpeed;
      l.y += l.speedY;
      l.x += l.speedX + Math.sin(l.sway) * l.swayAmp * 0.02;
      l.rotation += l.rotSpeed;

      if (l.y > window.innerHeight + 50) {
        l.y = -50;
        l.x = Math.random() * window.innerWidth;
      }
      if (l.x > window.innerWidth + 50) l.x = -50;
      if (l.x < -50) l.x = window.innerWidth + 50;
    }
  }

  function renderLeaves() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < leaves.length; i++) {
      var l = leaves[i];
      drawLeaf(ctx, l.x, l.y, l.size, l.rotation, l.alpha);
    }
  }

  var resizeTimer;
  function resize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }, 150);
  }

  function animate() {
    running = true;
    updateLeaves();
    renderLeaves();
    animationId = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    running = false;
  }

  function handleVisibility() {
    if (document.hidden) {
      stopAnimation();
    } else if (!running) {
      animate();
    }
  }

  // 减弱动画支持
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    canvas.style.display = 'none';
    return;
  }

  resize();
  initLeaves();
  animate();

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', handleVisibility);

  // 页面不可见时暂停
  prefersReduced.addEventListener('change', function(e) {
    if (e.matches) {
      stopAnimation();
      canvas.style.display = 'none';
    } else {
      canvas.style.display = 'block';
      animate();
    }
  });
})();
