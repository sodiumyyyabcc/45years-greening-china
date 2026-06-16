'use strict';

// ============================================
// 里程碑卡片动态生成
// ============================================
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

// ============================================
// 排行榜生成
// ============================================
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

// ============================================
// 生态奇迹案例动态生成
// ============================================
function renderEcoCases() {
  var grid = document.getElementById('ecocases-grid');
  if (!grid || !window.FOREST_DATA.ecoCases) return;

  grid.innerHTML = window.FOREST_DATA.ecoCases.map(function(c) {
    return '<div class="ecocase-card">' +
      '<h3 class="ecocase-name">' + c.name + '</h3>' +
      '<div class="ecocase-location">' + c.location + ' · ' + c.duration + '</div>' +
      '<p class="ecocase-story">' + c.story + '</p>' +
      '<div class="ecocase-metrics">' +
        '<div class="ecocase-metric">' +
          '<div class="ecocase-metric-value">' + c.treeArea + '</div>' +
          '<div class="ecocase-metric-label">造林面积</div>' +
        '</div>' +
        '<div class="ecocase-metric">' +
          '<div class="ecocase-metric-value">' + c.coverageChange + '</div>' +
          '<div class="ecocase-metric-label">森林覆盖率变化</div>' +
        '</div>' +
        '<div class="ecocase-metric">' +
          '<div class="ecocase-metric-value">' + c.carbonStorage + '</div>' +
          '<div class="ecocase-metric-label">年固碳量</div>' +
        '</div>' +
      '</div>' +
      '<span class="ecocase-honor">' + c.honor + '</span>' +
    '</div>';
  }).join('');
}

// ============================================
// 数字滚动计数器
// ============================================
function initCounters() {
  var counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-counter'));
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals')) : (target % 1 === 0 ? 0 : 1);
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out-quart
      var eased = 1 - Math.pow(1 - progress, 4);
      var current = target * eased;
      el.textContent = prefix + current.toFixed(decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(el) { counterObserver.observe(el); });
}

// ============================================
// 省份地图点击交互
// ============================================
var mapChartRef = null;

function setupProvinceClick() {
  // 等待地图初始化（通过轮询 CHART_INSTANCES）
  var checkInterval = setInterval(function() {
    if (!window.CHART_INSTANCES) return;
    for (var i = 0; i < window.CHART_INSTANCES.length; i++) {
      var c = window.CHART_INSTANCES[i];
      var opt = c.getOption();
      if (opt && opt.series && opt.series[0] && opt.series[0].type === 'map') {
        mapChartRef = c;
        clearInterval(checkInterval);
        bindMapClick();
        return;
      }
    }
  }, 500);

  // 10秒超时
  setTimeout(function() { clearInterval(checkInterval); }, 10000);
}

function bindMapClick() {
  if (!mapChartRef) return;

  mapChartRef.on('click', function(params) {
    if (!params.name || params.name === '') return;

    var PROVINCE_NAME_MAP = {
      '北京': '北京市', '天津': '天津市', '河北': '河北省', '山西': '山西省',
      '内蒙古': '内蒙古自治区', '辽宁': '辽宁省', '吉林': '吉林省', '黑龙江': '黑龙江省',
      '上海': '上海市', '江苏': '江苏省', '浙江': '浙江省', '安徽': '安徽省',
      '福建': '福建省', '江西': '江西省', '山东': '山东省', '河南': '河南省',
      '湖北': '湖北省', '湖南': '湖南省', '广东': '广东省', '广西': '广西壮族自治区',
      '海南': '海南省', '重庆': '重庆市', '四川': '四川省', '贵州': '贵州省',
      '云南': '云南省', '西藏': '西藏自治区', '陕西': '陕西省', '甘肃': '甘肃省',
      '青海': '青海省', '宁夏': '宁夏回族自治区', '新疆': '新疆维吾尔自治区'
    };

    var fullName = params.name;
    var shortName = fullName;

    // 反向查找简称
    for (var key in PROVINCE_NAME_MAP) {
      if (PROVINCE_NAME_MAP[key] === fullName) {
        shortName = key;
        break;
      }
    }

    var provinces = window.FOREST_DATA.provinces;
    var found = null;
    for (var i = 0; i < provinces.length; i++) {
      if (provinces[i].name === shortName) {
        found = provinces[i];
        break;
      }
    }

    var popup = document.getElementById('province-popup');
    var content = popup.querySelector('.province-popup-content');

    if (found) {
      var nationalAvg = 25.3;
      var diff = found.coverage > nationalAvg ? '高于' : '低于';
      var rank = provinces.slice().sort(function(a, b) { return b.coverage - a.coverage; });
      var rankIdx = -1;
      for (var r = 0; r < rank.length; r++) {
        if (rank[r].name === shortName) { rankIdx = r + 1; break; }
      }

      // 判断地区
      var region = '';
      if (['福建','江西','广东','广西','海南','浙江','江苏','上海','安徽','山东'].indexOf(shortName) >= 0) region = '东部沿海';
      else if (['云南','贵州','四川','重庆','西藏'].indexOf(shortName) >= 0) region = '西南地区';
      else if (['湖南','湖北','河南'].indexOf(shortName) >= 0) region = '中部地区';
      else if (['陕西','甘肃','青海','宁夏','新疆'].indexOf(shortName) >= 0) region = '西北地区';
      else if (['北京','天津','河北','山西','内蒙古'].indexOf(shortName) >= 0) region = '华北地区';
      else region = '东北地区';

      content.innerHTML =
        '<h3 class="popup-province-name">' + fullName + '</h3>' +
        '<div class="popup-big-number">' +
          '<span class="popup-number-value">' + found.coverage + '%</span>' +
          '<span class="popup-number-label">森林覆盖率</span>' +
        '</div>' +
        '<div class="popup-stats">' +
          '<div class="popup-stat">全国排名 <strong>第 ' + rankIdx + ' 名</strong></div>' +
          '<div class="popup-stat">' + diff + '全国均值（25.3%）</div>' +
          '<div class="popup-stat">所属区域 <strong>' + region + '</strong></div>' +
        '</div>';
    } else {
      content.innerHTML =
        '<h3 class="popup-province-name">' + fullName + '</h3>' +
        '<p class="popup-no-data">暂无该地区森林覆盖率数据</p>';
    }

    popup.classList.add('active');
    popup.setAttribute('aria-hidden', 'false');
  });
}

// 关闭浮层
function initPopupClose() {
  var popup = document.getElementById('province-popup');
  if (!popup) return;

  popup.addEventListener('click', function(e) {
    if (e.target === popup || e.target.classList.contains('province-popup-close')) {
      popup.classList.remove('active');
      popup.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      popup.classList.remove('active');
      popup.setAttribute('aria-hidden', 'true');
    }
  });
}

// ============================================
// 滚动进度环
// ============================================
function initScrollProgress() {
  var ring = document.getElementById('progress-ring');
  if (!ring) return;

  var circumference = 2 * Math.PI * 17; // ~106.8

  window.addEventListener('scroll', function() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    var offset = circumference * (1 - progress);
    ring.setAttribute('stroke-dashoffset', offset);

    var indicator = document.getElementById('scroll-progress');
    if (scrollTop > 300) {
      indicator.classList.add('visible');
    } else {
      indicator.classList.remove('visible');
    }
  }, { passive: true });
}

// ============================================
// 导航高亮 + 滚动效果
// ============================================
function initNavHighlight() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');
  var nav = document.getElementById('global-nav');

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

// ============================================
// 装饰元素入场触发
// ============================================
function initDecoReveal() {
  var sections = document.querySelectorAll('section[id]');
  var decoObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(function(s) { decoObserver.observe(s); });
}

// ============================================
// 入场动画
// ============================================
function initRevealAnimations() {
  var revealEls = document.querySelectorAll('.section-title, .section-desc, .chart-card, .highlight-card, .story-badge, .future-mini, .milestone-card, .fact-card, .ecocase-card, .carbon-highlight, .shelter-story');
  var chartEls = document.querySelectorAll('.chart-main, .chart-large, .map-main, .compare-chart, .ant-forest-card, .shelter-chart, .carbon-chart');

  var staggerDelay = 0;
  var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (staggerDelay * 0.06) + 's';
        entry.target.classList.add('visible');
        staggerDelay++;
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function(el) {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  chartEls.forEach(function(el) {
    el.classList.add('chart-reveal');
    revealObserver.observe(el);
  });

  // 重置 stagger 计数器
  setTimeout(function() { staggerDelay = 0; }, 5000);
}

// ============================================
// 地图懒加载
// ============================================
function initMapLazyLoad() {
  var mapSection = document.getElementById('map');
  if (!mapSection) return;

  var loaded = false;
  var mapObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !loaded) {
        loaded = true;
        initMapChart();
        setupProvinceClick();
        mapObserver.unobserve(mapSection);
      }
    });
  }, { rootMargin: '300px' });

  mapObserver.observe(mapSection);
}

// ============================================
// 统一入口
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  if (typeof window.FOREST_DATA === 'undefined') {
    console.error('数据文件加载失败，请检查 data.js 是否正常加载。');
    return;
  }
  renderMilestones();
  renderRanks();
  renderEcoCases();
  initNavHighlight();
  initRevealAnimations();
  initMapLazyLoad();
  initCounters();
  initPopupClose();
  initScrollProgress();
  initDecoReveal();
});
