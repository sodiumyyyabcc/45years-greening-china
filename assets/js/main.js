'use strict';

// --- 里程碑卡片动态生成 ---
function renderMilestones() {
  var container = document.getElementById('milestone-cards');
  if (!container || !window.FOREST_DATA) return;
  var milestones = window.FOREST_DATA.milestones;

  container.innerHTML = milestones.map(function(m) {
    return '<div class="milestone-card">' +
      '<div class="card-stripe stripe-' + m.color + '"></div>' +
      '<div class="year">' + m.year + '</div>' +
      '<div class="event-title">' + m.title + '</div>' +
      '<div class="event-coverage">森林覆盖率 ' + m.coverage + '%</div>' +
      '<div class="event-desc">' + m.desc + '</div>' +
    '</div>';
  }).join('');
}

// --- 排行榜生成 ---
function renderRanks() {
  if (!window.FOREST_DATA) return;
  var provinces = window.FOREST_DATA.provinces;
  var sorted = provinces.slice().sort(function(a, b) { return b.coverage - a.coverage; });
  var top5 = sorted.slice(0, 5);
  var bottom5 = sorted.slice(-5).reverse();
  var totalProvinces = provinces.length;

  function renderList(data, containerId, startRank) {
    var container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = data.map(function(p, i) {
      return '<li>' +
        '<span class="rank-num">' + (startRank + i) + '</span>' +
        '<span class="rank-name">' + p.name + '</span>' +
        '<span class="mini-bar"><span class="mini-bar-fill" style="width:' + Math.min(p.coverage, 100) + '%"></span></span>' +
        '<span class="rank-value">' + p.coverage + '%</span>' +
      '</li>';
    }).join('');
  }

  renderList(top5, 'rank-top', 1);
  renderList(bottom5, 'rank-bottom', totalProvinces - bottom5.length + 1);

  // 故事标注
  var badges = document.getElementById('story-badges');
  if (badges) {
    badges.innerHTML = window.FOREST_DATA.mapStories.map(function(s) {
      return '<div class="story-badge">' +
        '<div class="badge-name">' + s.name + '</div>' +
        '<div class="badge-desc">' + s.desc + '</div>' +
      '</div>';
    }).join('');
  }
}

// --- 导航滚动高亮 ---
function initNavHighlight() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');
  var nav = document.getElementById('global-nav');

  // 滚动时给导航加深背景
  var scrollTimeout;
  window.addEventListener('scroll', function() {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(function() {
        if (window.scrollY > 60) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
        scrollTimeout = null;
      }, 50);
    }
  }, { passive: true });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var id = entry.target.id;
        navLinks.forEach(function(link) {
          var href = link.getAttribute('href');
          if (href === '#' + id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(function(s) { observer.observe(s); });
}

// --- 入场动画 ---
function initRevealAnimations() {
  var revealEls = document.querySelectorAll('.section-title, .section-desc, .chart-card, .highlight-card, .story-badge, .future-mini');
  var chartEls = document.querySelectorAll('.chart-main, .chart-large, .map-main, .compare-chart, .ant-forest-card');

  var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function(el) {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  chartEls.forEach(function(el) {
    el.classList.add('chart-reveal');
    revealObserver.observe(el);
  });
}

// --- 地图懒加载 ---
function initMapLazyLoad() {
  var mapSection = document.getElementById('map');
  if (!mapSection) return;

  var mapObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        initMapChart();
        mapObserver.unobserve(mapSection);
      }
    });
  }, { rootMargin: '200px' });

  mapObserver.observe(mapSection);
}

// --- 统一入口 ---
document.addEventListener('DOMContentLoaded', function() {
  if (typeof window.FOREST_DATA === 'undefined') {
    console.error('数据文件加载失败，请检查 data.js 是否正常加载。');
    return;
  }
  renderMilestones();
  renderRanks();
  initNavHighlight();
  initRevealAnimations();
  initMapLazyLoad();
});
