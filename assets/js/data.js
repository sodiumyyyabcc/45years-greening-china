// 数据文件 - 所有数据内嵌为 JS 对象
// 数据来源：国家林业和草原局、全国绿化委员会、FAO、世界银行、蚂蚁集团
window.FOREST_DATA = {
  // 数据集1：全国森林覆盖率时间序列（1949-2025）
  coverageTimeline: [
    { year: 1949, coverage: 8.6 },
    { year: 1981, coverage: 12.0 },
    { year: 1990, coverage: 12.98 },
    { year: 2000, coverage: 18.21 },
    { year: 2008, coverage: 20.36 },
    { year: 2012, coverage: 21.63 },
    { year: 2018, coverage: 22.96 },
    { year: 2021, coverage: 23.04 },
    { year: 2023, coverage: 25.0 },
    { year: 2025, coverage: 25.3 }
  ],

  // 数据集2：义务植树累计数据
  plantingData: [
    { year: 1981, participants: 0.1 },
    { year: 1990, participants: 20 },
    { year: 2000, participants: 60 },
    { year: 2010, participants: 120 },
    { year: 2021, participants: 175 }
  ],

  // 数据集3：城市绿化指标
  urbanGreen: [
    { year: 1981, coverage: 10.1, parkPerCapita: 3.45 },
    { year: 1990, coverage: 19.2, parkPerCapita: 3.9 },
    { year: 2000, coverage: 28.1, parkPerCapita: 6.8 },
    { year: 2010, coverage: 38.6, parkPerCapita: 11.2 },
    { year: 2021, coverage: 41.11, parkPerCapita: 14.8 },
    { year: 2023, coverage: 42.5, parkPerCapita: 15.3 }
  ],

  // 数据集4：各省森林覆盖率
  provinces: [
    { name: "福建", coverage: 65.1 },
    { name: "江西", coverage: 61.2 },
    { name: "广西", coverage: 60.2 },
    { name: "浙江", coverage: 59.4 },
    { name: "海南", coverage: 57.4 },
    { name: "云南", coverage: 55.3 },
    { name: "广东", coverage: 53.5 },
    { name: "湖南", coverage: 49.7 },
    { name: "黑龙江", coverage: 44.5 },
    { name: "北京", coverage: 44.0 },
    { name: "贵州", coverage: 43.8 },
    { name: "陕西", coverage: 43.1 },
    { name: "重庆", coverage: 43.1 },
    { name: "吉林", coverage: 41.5 },
    { name: "湖北", coverage: 40.0 },
    { name: "辽宁", coverage: 39.2 },
    { name: "四川", coverage: 38.0 },
    { name: "安徽", coverage: 29.5 },
    { name: "河北", coverage: 27.5 },
    { name: "河南", coverage: 24.2 },
    { name: "内蒙古", coverage: 22.1 },
    { name: "山西", coverage: 21.3 },
    { name: "山东", coverage: 17.5 },
    { name: "江苏", coverage: 15.2 },
    { name: "上海", coverage: 14.0 },
    { name: "宁夏", coverage: 12.6 },
    { name: "天津", coverage: 12.1 },
    { name: "西藏", coverage: 12.0 },
    { name: "甘肃", coverage: 11.3 },
    { name: "青海", coverage: 5.8 },
    { name: "新疆", coverage: 5.0 }
  ],

  // 数据集5：国际对比 (数据来源：FAO 2024、World Bank 2023)
  international: [
    { country: "芬兰", coverage: 73.7 },
    { country: "日本", coverage: 68.4 },
    { country: "韩国", coverage: 64.3 },
    { country: "巴西", coverage: 59.0 },
    { country: "俄罗斯", coverage: 49.8 },
    { country: "美国", coverage: 33.9 },
    { country: "中国", coverage: 25.3, highlight: true },
    { country: "印度", coverage: 24.5 }
  ],

  // 数据集6：政策里程碑
  milestones: [
    {
      year: 1981,
      title: "义务植树决议",
      desc: "第五届全国人大第四次会议通过《关于开展全民义务植树运动的决议》，植树造林成为适龄公民的法定义务。",
      coverage: 12.0,
      color: "evergreen"
    },
    {
      year: 2000,
      title: "消灭宜林荒山",
      desc: "广东、福建、湖南等省份率先基本消灭宜林荒山。全国森林覆盖率较1981年提高约6个百分点。",
      coverage: 18.2,
      color: "meadow"
    },
    {
      year: 2003,
      title: "加快林业发展",
      desc: "中共中央、国务院出台《关于加快林业发展的决定》，将义务植树与国家重点生态工程相结合。",
      coverage: 18.5,
      color: "sky"
    },
    {
      year: 2012,
      title: "生态文明建设",
      desc: "生态文明建设纳入五位一体总体布局，大规模国土绿化行动全面启动。",
      coverage: 21.63,
      color: "earth"
    },
    {
      year: 2021,
      title: "互联网+义务植树",
      desc: "义务植树40周年，尽责形式拓展为八大类50余种。15个省份开展互联网+全民义务植树试点。",
      coverage: 23.04,
      color: "autumn"
    }
  ],

  // 数据集7：蚂蚁森林
  antForest: {
    users: "7亿+",
    trees: "5.48亿",
    area: "580万亩",
    provinces: 13,
    donation: "41.8亿元",
    startYear: 2016
  },

  // 数据集8：人工林面积国际对比（百万公顷）
  plantation: [
    { country: "中国", area: 79.5 },
    { country: "印度", area: 12.3 },
    { country: "美国", area: 26.4 },
    { country: "俄罗斯", area: 20.1 },
    { country: "日本", area: 10.3 }
  ],

  // 数据集9：地图标注故事
  mapStories: [
    { name: "塞罕坝", province: "河北", desc: "三代人60年，荒原变林海，人工林115万亩" },
    { name: "毛乌素", province: "陕西", desc: "中国四大沙地之一，经过70年治理即将从版图消失" },
    { name: "陕北退耕还林", province: "陕西", desc: "20余年退耕还林，黄土高原主色调由黄变绿" }
  ]
};
