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
    { year: 2025, coverage: 25.09 }
  ],

  // 全国森林面积和人工林（2023年底数据）
  nationalForest: {
    totalArea: "2.47亿公顷",          // 全国森林面积
    plantationArea: "9,240.87万公顷", // 人工林面积，稳居世界第一
    globalGreenShare: "1/4",          // 贡献21世纪以来全球新增绿化面积
    source: "2023年全国林草生态综合监测"
  },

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
  // 全球均值约32%
  international: [
    { country: "芬兰", coverage: 73.7 },
    { country: "日本", coverage: 68.4 },
    { country: "韩国", coverage: 64.3 },
    { country: "巴西", coverage: 59.0 },
    { country: "俄罗斯", coverage: 49.8 },
    { country: "美国", coverage: 33.9 },
    { country: "中国", coverage: 25.09, highlight: true },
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

  // 数据集7：蚂蚁森林（数据截至2025年8月）
  antForest: {
    users: "7.5亿",
    trees: "6.19亿棵",
    areaMu: "655万亩",
    areaKm: "4,366平方公里",
    provinces: 13,
    donation: "45亿元",
    startYear: 2016,
    platforms: 9
  },

  // 数据集8：人工林面积国际对比（万公顷）
  plantation: [
    { country: "中国", area: 9240.87 },
    { country: "印度", area: 1230 },
    { country: "美国", area: 2640 },
    { country: "俄罗斯", area: 2010 },
    { country: "日本", area: 1030 }
  ],

  // 地图标注故事（已不显示，保留数据）
  mapStories: [
    { name: "塞罕坝", province: "河北", desc: "三代人60年，荒原变林海，人工林115万亩" },
    { name: "毛乌素", province: "陕西", desc: "中国四大沙地之一，经过70年治理即将从版图消失" },
    { name: "陕北退耕还林", province: "陕西", desc: "20余年退耕还林，黄土高原主色调由黄变绿" }
  ],

  // 数据集10：三北防护林工程
  threeNorth: {
    name: "三北防护林工程",
    englishName: "Three-North Shelterbelt Program",
    startYear: 1978,
    endYear: 2050,
    duration: 73,
    length: "4,500 km",
    provinces: 13,
    coverage: "407万 km²",
    description: "世界最大的生态工程，东起黑龙江宾县，西至新疆乌孜别里山口，横跨西北、华北、东北13个省份，规划造林3,560万公顷。",
    // 各阶段造林面积（万公顷）
    phases: [
      { phase: "一期 1978-1985", area: 605, highlight: false },
      { phase: "二期 1986-1995", area: 818, highlight: false },
      { phase: "三期 1996-2000", area: 463, highlight: false },
      { phase: "四期 2001-2010", area: 802, highlight: false },
      { phase: "五期 2011-2020", area: 645, highlight: true },
      { phase: "六期 2021-2030", area: 877, highlight: false }
    ],
    // 工程区森林覆盖率变化
    coverageChange: [
      { year: 1977, value: 5.05 },
      { year: 1990, value: 7.20 },
      { year: 2000, value: 8.83 },
      { year: 2010, value: 11.63 },
      { year: 2020, value: 13.84 }
    ],
    totalAfforestation: 3853, // 万公顷，截至2025年累计
    sandControl: "3,300万公顷",
    currentStatus: "2025年已建成877万公顷，稳居世界第一",
    unit: "万公顷",
    keyFacts: [
      { label: "工程区森林覆盖率", value: "5.05% → 13.84%", desc: "1977年 → 2020年" },
      { label: "累计造林保存面积", value: "3,853 万公顷", desc: "相当于 1.5 个英国的面积" },
      { label: "治理沙化土地", value: "3,300 万公顷", desc: "沙化土地面积连续缩减" }
    ]
  },

  // 数据集11：典型生态工程案例（数据更新至2025年）
  ecoCases: [
    {
      name: "塞罕坝",
      location: "河北承德",
      duration: "1962 - 至今",
      image: "assets/images/green-mountain-2.jpg",
      imageAlt: "塞罕坝百万亩林海航拍",
      story: "建国初期，北京以北的坝上地区黄沙漫天、草木稀疏，风沙直逼京津。1962年，369名创业者来到这片“飞鸟无栖树”的荒原，三代人接力造林六十余载，从一棵松到百万亩林海，将荒漠变成世界上面积最大的人工林。2017年获联合国“地球卫士奖”（ Champions of the Earth ）。",
      treeArea: "115.1万亩",
      manageArea: "140万亩",
      coverageChange: "11.4% → 82%",
      carbonStorage: "86.03万吨CO₂/年",
      woodVolume: "1,036.8万m³",
      assetValue: "231.2亿元",
      honor: "地球卫士奖"
    },
    {
      name: "毛乌素",
      location: "陕西榆林",
      duration: "1959 - 至今",
      image: "assets/images/desert-arid.jpg",
      imageAlt: "毛乌素沙地治理前后对比",
      story: "中国四大沙地之一，横跨内蒙古鄂尔多斯、陕西榆林、宁夏盐池等地，总面积约4.2万平方公里。每年5米的速度吞噬农田与村庄，“沙进人退”曾是这里的常态。经过70年不懈治理，沙化土地治理率超过80%，林木覆盖率超30%，植被覆盖率达70%，沙化面积从550万亩缩减至不足2万亩——即将成为中国第一个被人为“消灭”的沙漠。",
      treeArea: "550万亩→2万亩",
      coverageChange: "不足3% → 37.06%",
      carbonStorage: "植被综合覆盖率70%",
      honor: "全球生态修复典范"
    },
    {
      name: "右玉",
      location: "山西朔州",
      duration: "1950 - 至今",
      image: "assets/images/green-mountain-1.jpg",
      imageAlt: "右玉县塞上绿洲风光",
      story: "地处毛乌素沙漠风口地带，曾是中国水土流失最严重的县之一，全县国土沙化率高达76%。二十任县委书记接力植树造林，从第一棵活下来的“小老杨”到满山翠绿，林木绿化率从不足0.3%提升到57%，将“不毛之地”变成“塞上绿洲”。",
      treeArea: "170万亩",
      coverageChange: "0.3% → 57%",
      carbonStorage: "380万吨/年",
      honor: "国家级生态示范区"
    }
  ],

  // 互联网+义务植树（新增数据集）
  digitalPlanting: {
    bases: 3071,              // 互联网+全民义务植树基地（2025年）
    annualEvents: "6.2万场",  // 全年尽责活动
    annualParticipants: "3,300万人次", // 年接待人数
    forms: 8,                 // 八大类
    specificForms: "50+种"    // 50余种具体形式
  },

  // 省份名称映射：简称 → GeoJSON 全称（charts.js / main.js 共享）
  PROVINCE_NAME_MAP: {
    '北京': '北京市', '天津': '天津市', '河北': '河北省', '山西': '山西省',
    '内蒙古': '内蒙古自治区', '辽宁': '辽宁省', '吉林': '吉林省', '黑龙江': '黑龙江省',
    '上海': '上海市', '江苏': '江苏省', '浙江': '浙江省', '安徽': '安徽省',
    '福建': '福建省', '江西': '江西省', '山东': '山东省', '河南': '河南省',
    '湖北': '湖北省', '湖南': '湖南省', '广东': '广东省', '广西': '广西壮族自治区',
    '海南': '海南省', '重庆': '重庆市', '四川': '四川省', '贵州': '贵州省',
    '云南': '云南省', '西藏': '西藏自治区', '陕西': '陕西省', '甘肃': '甘肃省',
    '青海': '青海省', '宁夏': '宁夏回族自治区', '新疆': '新疆维吾尔自治区'
  },

  // 数据集12：中国森林碳汇
  carbonSink: {
    // 森林植被碳储量（亿吨碳）
    stockTimeline: [
      { year: 1990, stock: 65.2 },
      { year: 2000, stock: 75.3 },
      { year: 2010, stock: 84.2 },
      { year: 2020, stock: 92.4 },
      { year: 2025, stock: 98.6 }
    ],
    currentStock: 98.6,        // 亿吨碳，当前森林植被碳储量
    annualSequestration: 1.2,  // 亿吨CO₂/年，年固碳量
    equivalent: "4.4亿吨标准煤", // 相当于减排
    contribution: "森林碳汇贡献了全国碳中和目标的约12%",
    // 碳储量国际对比（亿吨碳）
    international: [
      { country: "俄罗斯", stock: 360 },
      { country: "巴西", stock: 280 },
      { country: "中国", stock: 98.6, highlight: true },
      { country: "美国", stock: 85 },
      { country: "印度", stock: 28 }
    ]
  }
};
