// ECharts 图表初始化
window.CHART_INSTANCES = [];

function registerChart(chart) {
  if (chart) window.CHART_INSTANCES.push(chart);
}

// 图1: 时间轴面积曲线图
function initTimelineChart() {
  var dom = document.getElementById('chart-timeline');
  if (!dom) return;
  var chart = echarts.init(dom);
  var data = window.FOREST_DATA.coverageTimeline;

  chart.setOption({
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        var p = params[0];
        return '<strong>' + p.axisValue + '年</strong><br/>森林覆盖率：<strong>' + p.value + '%</strong>';
      }
    },
    xAxis: {
      type: 'category',
      data: data.map(function(d) { return d.year + ''; }),
      axisLabel: { color: '#777', fontSize: 11 },
      axisLine: { lineStyle: { color: '#ddd' } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '森林覆盖率 (%)',
      min: 0,
      max: 35,
      axisLabel: { color: '#777', fontSize: 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      nameTextStyle: { color: '#999', fontSize: 10 }
    },
    series: [{
      type: 'line',
      data: data.map(function(d) { return d.coverage; }),
      smooth: true,
      lineStyle: { color: '#3a7d5a', width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(58,125,90,0.3)' },
          { offset: 1, color: 'rgba(58,125,90,0.02)' }
        ])
      },
      itemStyle: { color: '#3a7d5a' },
      symbol: 'circle',
      symbolSize: 6,
      markLine: {
        silent: true,
        symbol: 'none',
        lineStyle: { color: '#999', type: 'dashed', width: 1 },
        label: { color: '#999', fontSize: 10, formatter: '全球均值 31%' },
        data: [{ yAxis: 31 }]
      }
    }],
    grid: { left: 50, right: 30, top: 30, bottom: 30 }
  });

  return chart;
}

// 图2: 大面积覆盖率趋势图
function initCoverageMainChart() {
  var dom = document.getElementById('chart-coverage-main');
  if (!dom) return;
  var chart = echarts.init(dom);
  var data = window.FOREST_DATA.coverageTimeline;

  chart.setOption({
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        var p = params[0];
        return '<strong>' + p.axisValue + '年</strong><br/>森林覆盖率：<strong>' + p.value + '%</strong>';
      }
    },
    xAxis: {
      type: 'category',
      data: data.map(function(d) { return d.year + ''; }),
      axisLabel: { color: '#777', fontSize: 11 },
      axisLine: { lineStyle: { color: '#ddd' } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '森林覆盖率 (%)',
      min: 0,
      max: 35,
      axisLabel: { color: '#777', fontSize: 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      nameTextStyle: { color: '#999', fontSize: 10 }
    },
    series: [{
      type: 'line',
      data: data.map(function(d) { return d.coverage; }),
      smooth: true,
      lineStyle: { color: '#3a7d5a', width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(58,125,90,0.25)' },
          { offset: 1, color: 'rgba(58,125,90,0.02)' }
        ])
      },
      itemStyle: { color: '#3a7d5a' },
      symbol: 'circle',
      symbolSize: 5,
      markPoints: {
        data: [
          { coord: ['1949', 8.6], value: '8.6%', symbolOffset: [0, -16] },
          { coord: ['1981', 12.0], value: '12%', symbolOffset: [0, -16] },
          { coord: ['2012', 21.63], value: '21.6%', symbolOffset: [0, -16] },
          { coord: ['2023', 25.0], value: '25%+', symbolOffset: [0, -16] }
        ],
        symbolSize: 8,
        label: { fontSize: 10, color: '#3a7d5a', fontWeight: 'bold' },
        itemStyle: { color: '#3a7d5a' }
      }
    }],
    grid: { left: 55, right: 30, top: 35, bottom: 35 }
  });

  return chart;
}

// 图3: 参与人次柱状图
function initParticipantsChart() {
  var dom = document.getElementById('chart-participants');
  if (!dom) return;
  var chart = echarts.init(dom);
  var data = window.FOREST_DATA.plantingData;

  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.map(function(d) { return d.year + ''; }),
      axisLabel: { fontSize: 10, color: '#777' }
    },
    yAxis: {
      type: 'value',
      name: '亿人次',
      axisLabel: { fontSize: 10, color: '#777' },
      splitLine: { lineStyle: { color: '#f5f5f5' } }
    },
    series: [{
      type: 'bar',
      data: data.map(function(d) { return d.participants; }),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#3a7d5a' },
          { offset: 1, color: '#7ab87a' }
        ])
      },
      barWidth: '50%',
      borderRadius: [4, 4, 0, 0]
    }],
    grid: { left: 45, right: 15, top: 15, bottom: 25 }
  });

  return chart;
}

// 图4: 城市绿化双轴折线图
function initUrbanChart() {
  var dom = document.getElementById('chart-urban');
  if (!dom) return;
  var chart = echarts.init(dom);
  var data = window.FOREST_DATA.urbanGreen;

  chart.setOption({
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['绿化覆盖率', '人均公园绿地'],
      bottom: 0,
      textStyle: { fontSize: 10 }
    },
    xAxis: {
      type: 'category',
      data: data.map(function(d) { return d.year + ''; }),
      axisLabel: { fontSize: 10, color: '#777' }
    },
    yAxis: [
      {
        type: 'value',
        name: '%',
        axisLabel: { fontSize: 10, color: '#777' },
        splitLine: { lineStyle: { color: '#f5f5f5' } }
      },
      {
        type: 'value',
        name: 'm²',
        axisLabel: { fontSize: 10, color: '#777' }
      }
    ],
    series: [
      {
        name: '绿化覆盖率',
        type: 'line',
        data: data.map(function(d) { return d.coverage; }),
        smooth: true,
        lineStyle: { color: '#3a7d5a', width: 2 },
        itemStyle: { color: '#3a7d5a' }
      },
      {
        name: '人均公园绿地',
        type: 'line',
        yAxisIndex: 1,
        data: data.map(function(d) { return d.parkPerCapita; }),
        smooth: true,
        lineStyle: { color: '#5b9bd5', width: 2 },
        itemStyle: { color: '#5b9bd5' }
      }
    ],
    grid: { left: 45, right: 55, top: 15, bottom: 35 }
  });

  return chart;
}

// 图5: 人工林面积横向柱状图
function initPlantationChart() {
  var dom = document.getElementById('chart-plantation');
  if (!dom) return;
  var chart = echarts.init(dom);
  var plantationData = [
    { country: "中国", area: 79.5 },
    { country: "印度", area: 12.3 },
    { country: "美国", area: 26.4 },
    { country: "俄罗斯", area: 20.1 },
    { country: "日本", area: 10.3 }
  ].sort(function(a, b) { return a.area - b.area; });

  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'value',
      name: '百万公顷',
      axisLabel: { fontSize: 10, color: '#777' }
    },
    yAxis: {
      type: 'category',
      data: plantationData.map(function(d) { return d.country; }),
      axisLabel: { fontSize: 10, color: '#555' },
      axisTick: { show: false },
      axisLine: { show: false }
    },
    series: [{
      type: 'bar',
      data: plantationData.map(function(d, i) {
        return {
          value: d.area,
          itemStyle: {
            color: i === plantationData.length - 1 ? '#3a7d5a' : '#c8dcc8',
            borderRadius: [0, 4, 4, 0]
          }
        };
      }),
      barWidth: '55%',
      label: { show: true, position: 'right', fontSize: 10, color: '#555' }
    }],
    grid: { left: 55, right: 40, top: 10, bottom: 15 }
  });

  return chart;
}

// 图6: 国际对比横向柱状图
function initCompareChart() {
  var dom = document.getElementById('chart-compare');
  if (!dom) return;
  var chart = echarts.init(dom);
  var data = window.FOREST_DATA.international;

  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'value',
      name: '森林覆盖率 (%)',
      max: 100,
      axisLabel: { fontSize: 10, formatter: '{value}%' }
    },
    yAxis: {
      type: 'category',
      data: data.map(function(d) { return d.country; }),
      axisLabel: {
        fontSize: 11,
        color: function(value, index) {
          return data[index].highlight ? '#3a7d5a' : '#555';
        },
        fontWeight: function(value, index) {
          return data[index].highlight ? 'bold' : 'normal';
        }
      },
      axisTick: { show: false },
      axisLine: { show: false }
    },
    series: [{
      type: 'bar',
      data: data.map(function(d) {
        return {
          value: d.coverage,
          itemStyle: {
            color: d.highlight ? '#3a7d5a' : '#c8dcc8',
            borderRadius: [0, 4, 4, 0]
          }
        };
      }),
      barWidth: '55%',
      label: {
        show: true,
        position: 'right',
        fontSize: 10,
        formatter: '{c}%',
        color: '#555'
      },
      markLine: {
        silent: true,
        symbol: 'none',
        lineStyle: { color: '#e07b4b', type: 'dashed' },
        label: { formatter: '全球均值 31%', fontSize: 10, color: '#e07b4b' },
        data: [{ xAxis: 31 }]
      }
    }],
    grid: { left: 60, right: 40, top: 15, bottom: 20 }
  });

  return chart;
}

// 图7: 中国地图（异步加载GeoJSON）
var mapChartInstance = null;

function initMapChart() {
  var dom = document.getElementById('chart-map');
  if (!dom || mapChartInstance) return;

  fetch('assets/geo/china.json')
    .then(function(resp) { return resp.json(); })
    .then(function(geoJson) {
      echarts.registerMap('china', geoJson);
      mapChartInstance = echarts.init(dom);

      var provinces = window.FOREST_DATA.provinces;
      var dataMap = {};
      provinces.forEach(function(p) { dataMap[p.name] = p.coverage; });

      mapChartInstance.setOption({
        tooltip: {
          trigger: 'item',
          formatter: function(params) {
            var val = dataMap[params.name];
            return val
              ? '<strong>' + params.name + '</strong><br/>森林覆盖率：' + val + '%'
              : '<strong>' + params.name + '</strong><br/>数据暂缺';
          }
        },
        visualMap: {
          min: 0,
          max: 70,
          inRange: {
            color: ['#f0ebe0', '#d4e6c8', '#a3d0a3', '#5aad5a', '#1e3a2f']
          },
          text: ['高', '低'],
          textStyle: { color: '#777', fontSize: 10 },
          calculable: true,
          left: 'left',
          bottom: 20
        },
        series: [{
          type: 'map',
          map: 'china',
          roam: false,
          zoom: 1.1,
          center: [104, 35],
          label: {
            show: true,
            fontSize: 9,
            color: '#555'
          },
          emphasis: {
            label: { show: true, fontSize: 12, fontWeight: 'bold' },
            itemStyle: { areaColor: '#ffd166' }
          },
          data: provinces.map(function(p) {
            return { name: p.name, value: p.coverage };
          })
        }]
      });

      window.CHART_INSTANCES.push(mapChartInstance);
    })
    .catch(function(e) {
      console.error('Failed to load GeoJSON:', e);
    });
}

// 统一初始化所有图表
function initAllCharts() {
  registerChart(initTimelineChart());
  registerChart(initCoverageMainChart());
  registerChart(initParticipantsChart());
  registerChart(initUrbanChart());
  registerChart(initPlantationChart());
  registerChart(initCompareChart());
}

// 防抖 resize
var resizeTimer;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function() {
    window.CHART_INSTANCES.forEach(function(c) {
      try { c.resize(); } catch(e) {}
    });
  }, 200);
});

// 页面加载完成后初始化（地图除外，地图懒加载）
document.addEventListener('DOMContentLoaded', initAllCharts);
