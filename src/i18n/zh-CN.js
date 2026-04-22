export default {
  common: {
    loading: '加载中...',
    error: '出错了',
    search: '搜索...',
    all: '全部',
    update: '更新',
    lastUpdated: '数据最后更新',
    matches: '场比赛',
    rank: '排名',
    name: '名称',
    winRate: '胜率',
    pickRate: '选择率',
    gameLength: '游戏时长',
    matchesLabel: '比赛数',
    stdDev: '标准差',
  },

  nav: {
    home: '首页',
    leaderboard: '排行榜',
    player: '玩家',
    civs: '文明',
    maps: '地图',
    stats: '统计',
    tournaments: '锦标赛',
    api: 'API',
    faq: 'FAQ',
    updates: '更新',
    language: '语言',
  },

  home: {
    title: 'AOE2 数据中心',
    subtitle: '帝国时代2 决定版统计数据平台',
    description: '探索帝国时代2 决定版的详细统计数据，包括排行榜、文明胜率、地图分析等。',
    totalMatches: '总比赛数',
    activePlayers: '活跃玩家',
    topCiv: '热门文明',
    topMap: '热门地图',
    viewLeaderboard: '查看排行榜',
    viewCivStats: '查看文明统计',
    viewMapStats: '查看地图统计',
  },

  civs: {
    title: '文明统计',
    subtitle: 'CIVILIZATION STATISTICS',
    highestWinRate: '🏆 最高胜率文明',
    lowestWinRate: '📉 最低胜率文明',
    top5: 'Top 5',
    lowest5: 'Lowest 5',
    ranking: '🏛️ 文明胜率排行',
    searchPlaceholder: '搜索文明名称...',
    count: '41 个文明 | 1v1 Random Map',
  },

  maps: {
    title: '地图统计',
    subtitle: 'MAP STATISTICS',
    topMaps: '🗺️ Top 6 热门地图',
    usageRank: '使用率排行',
    allMaps: '📊 完整地图列表（21个）',
    searchable: '可搜索、排序、筛选',
    searchPlaceholder: '搜索地图名称...',
    filterAll: '全部地图',
    filterHot: '热门 (≥3%)',
    filterCommon: '常用 (1-3%)',
    filterRare: '冷门 (<1%)',
    distribution: '📈 使用率分布',
    byInterval: '按区间统计',
    hotMaps: '热门地图',
    commonMaps: '常用地图',
    rareMaps: '冷门地图',
    hotDesc: '使用率 ≥3%',
    commonDesc: '使用率 1-3%',
    rareDesc: '使用率 <1%',
  },

  leaderboard: {
    title: '排行榜',
    subtitle: 'LEADERBOARD',
    searchPlayer: '搜索玩家...',
    rm1v1: '1v1 Random Map',
    rmTeam: 'Team Random Map',
    rank: '排名',
    name: '玩家',
    rating: '评分',
    wins: '胜',
    losses: '负',
    winRate: '胜率',
  },

  player: {
    title: '玩家详情',
    subtitle: 'PLAYER DETAILS',
    notFound: '玩家未找到',
    backToLeaderboard: '返回排行榜',
    profile: '个人资料',
    matchHistory: '比赛历史',
    civPreference: '文明偏好',
    ratingHistory: '评分历史',
  },

  stats: {
    title: '数据洞察',
    subtitle: 'DAILY STATS',
    patchHistory: '补丁历史',
    arabiaOnly: '仅阿拉伯地图',
    showAll: '显示全部',
    trends: '趋势分析',
  },

  tournaments: {
    title: '锦标赛',
    subtitle: 'TOURNAMENTS',
    all: '全部',
    upcoming: '即将开始',
    ongoing: '进行中',
    completed: '已完成',
    startDate: '开始日期',
    endDate: '结束日期',
    prize: '奖金',
    format: '赛制',
    players: '参赛人数',
  },

  api: {
    title: 'API 文档',
    subtitle: 'API DOCUMENTATION',
    description: '所有 API 端点文档',
    endpoints: '端点',
    endpoint: '端点',
    method: '方法',
    description: '描述',
    example: '示例',
    response: '响应',
    tryIt: '测试',
  },

  faq: {
    title: '常见问题',
    subtitle: 'FREQUENTLY ASKED QUESTIONS',
    patchHistory: '补丁历史',
    questions: [
      {
        q: '这些统计数据多久更新一次？',
        a: '统计数据每天自动更新一次，包含过去24小时内完成的所有比赛。'
      },
      {
        q: '最新补丁是什么？',
        a: '最新补丁是 Patch 162286，于 2026 年发布。'
      },
      {
        q: '最高评分范围内的数据为什么看起来很奇怪？',
        a: '最高评分范围内的玩家数量较少，因此统计数据可能不够稳定。'
      },
      {
        q: '评分分段是如何决定的？',
        a: '评分分段基于玩家的 Elo 评分，范围从 0 到 3000+。'
      },
      {
        q: '这些数据从哪里来？',
        a: '数据来自 Age of Empires II 官方 API 和 aoestats.io。'
      },
      {
        q: '给我数据！',
        a: '你可以使用我们的 API 获取原始数据，详情请查看 API 文档页面。'
      },
      {
        q: '"CO" 是什么意思？',
        a: 'CO 代表 "Capture the Object"，一种游戏模式。'
      },
      {
        q: '持续时间是游戏时间还是真实时间？',
        a: '持续时间是游戏内时间，不是真实时间。'
      },
      {
        q: '比赛需要满足什么条件才能被包含在统计中？',
        a: '比赛必须是 1v1 Random Map 模式，且游戏时长超过 5 分钟。'
      },
      {
        q: '到处都有的 ± 值是什么意思？',
        a: '这是标准差，表示数据的不确定性范围。'
      }
    ],
    patches: [
      { version: '111772', date: '2024-05-01', name: 'Heavy scorpions and elephants' },
      { version: '107882', date: '2024-03-14', name: 'Victors and Vanquished DLC' },
      { version: '104954', date: '2024-02-22', name: 'Regrouping and pathing fixes' },
      { version: '99311', date: '2023-12-11', name: 'Devotion tech added' },
      { version: '95810', date: '2023-10-31', name: 'Mountain Royals DLC' },
      { version: '93001', date: '2023-09-06', name: 'Hussite Wagon updates' },
      { version: '87863', date: '2023-06-27', name: 'Romans added to ranked' },
      { version: '83607', date: '2023-05-16', name: 'Return of Rome DLC' },
      { version: '81058', date: '2023-04-11', name: 'April 23 giant balance changes' },
      { version: '78174', date: '2023-03-07', name: 'Poles and Hindustanis balance changes' },
      { version: '73855', date: '2022-12-07', name: 'Poles, Hindustanis, and Gurjaras balance changes' },
      { version: '66692', date: '2022-08-29', name: 'Arbalest changes, civ balance changes' },
    ]
  },

  updates: {
    title: '更新日志',
    subtitle: 'CHANGELOG',
    version: '版本',
    date: '日期',
    changes: '变更内容',
    versions: [
      {
        version: '2.0.0',
        date: '2026-04-13',
        type: 'major',
        changes: [
          '添加多语言支持（中文、英文）',
          '优化所有页面的排版和响应式设计',
          '修复文字溢出和显示不全的问题',
          '改进表格的移动端显示',
          '添加语言切换功能'
        ]
      },
      {
        version: '1.3.0',
        date: '2026-04-12',
        type: 'minor',
        changes: [
          '实现代码分割和懒加载',
          '添加跨浏览器兼容性支持',
          '优化构建大小和加载性能',
          '支持 IE 11 和旧版移动浏览器'
        ]
      },
      {
        version: '1.2.0',
        date: '2026-04-11',
        type: 'minor',
        changes: [
          '添加移动端响应式设计',
          '实现汉堡菜单导航',
          '优化移动端用户体验'
        ]
      },
      {
        version: '1.1.0',
        date: '2026-04-10',
        type: 'minor',
        changes: [
          '添加 FAQ 页面',
          '添加 API 文档页面',
          '添加更新日志页面'
        ]
      },
      {
        version: '1.0.0',
        date: '2026-04-09',
        type: 'major',
        changes: [
          '初始版本发布',
          '包含所有核心功能页面'
        ]
      }
    ]
  }
};
