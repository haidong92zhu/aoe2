export default {
  common: {
    loading: 'Loading...',
    error: 'Error',
    search: 'Search...',
    all: 'All',
    update: 'Update',
    lastUpdated: 'Last updated',
    matches: 'matches',
    rank: 'Rank',
    name: 'Name',
    winRate: 'Win Rate',
    pickRate: 'Pick Rate',
    gameLength: 'Game Length',
    matchesLabel: 'Matches',
    stdDev: 'Std Dev',
  },

  nav: {
    home: 'Home',
    leaderboard: 'Leaderboard',
    player: 'Player',
    civs: 'Civs',
    maps: 'Maps',
    stats: 'Stats',
    tournaments: 'Tournaments',
    api: 'API',
    faq: 'FAQ',
    updates: 'Updates',
    language: 'Language',
  },

  home: {
    title: 'AOE2 Data Center',
    subtitle: 'Age of Empires II Definitive Edition Statistics',
    description: 'Explore detailed statistics for Age of Empires II Definitive Edition, including leaderboards, civilization win rates, map analysis, and more.',
    totalMatches: 'Total Matches',
    activePlayers: 'Active Players',
    topCiv: 'Top Civilization',
    topMap: 'Top Map',
    viewLeaderboard: 'View Leaderboard',
    viewCivStats: 'View Civ Stats',
    viewMapStats: 'View Map Stats',
  },

  civs: {
    title: 'Civilization Statistics',
    subtitle: 'CIVILIZATION STATISTICS',
    highestWinRate: '🏆 Highest Win Rate',
    lowestWinRate: '📉 Lowest Win Rate',
    top5: 'Top 5',
    lowest5: 'Lowest 5',
    ranking: '🏛️ Civilization Ranking',
    searchPlaceholder: 'Search civilization...',
    count: '41 Civs | 1v1 Random Map',
  },

  maps: {
    title: 'Map Statistics',
    subtitle: 'MAP STATISTICS',
    topMaps: '🗺️ Top 6 Popular Maps',
    usageRank: 'Usage Ranking',
    allMaps: '📊 All Maps (21)',
    searchable: 'Searchable, sortable, filterable',
    searchPlaceholder: 'Search map name...',
    filterAll: 'All Maps',
    filterHot: 'Hot (≥3%)',
    filterCommon: 'Common (1-3%)',
    filterRare: 'Rare (<1%)',
    distribution: '📈 Usage Distribution',
    byInterval: 'By Interval',
    hotMaps: 'Hot Maps',
    commonMaps: 'Common Maps',
    rareMaps: 'Rare Maps',
    hotDesc: 'Usage ≥3%',
    commonDesc: 'Usage 1-3%',
    rareDesc: 'Usage <1%',
  },

  leaderboard: {
    title: 'Leaderboard',
    subtitle: 'LEADERBOARD',
    searchPlayer: 'Search player...',
    rm1v1: '1v1 Random Map',
    rmTeam: 'Team Random Map',
    rank: 'Rank',
    name: 'Player',
    rating: 'Rating',
    wins: 'Wins',
    losses: 'Losses',
    winRate: 'Win Rate',
  },

  player: {
    title: 'Player Details',
    subtitle: 'PLAYER DETAILS',
    notFound: 'Player not found',
    backToLeaderboard: 'Back to Leaderboard',
    profile: 'Profile',
    matchHistory: 'Match History',
    civPreference: 'Civilization Preference',
    ratingHistory: 'Rating History',
  },

  stats: {
    title: 'Daily Stats',
    subtitle: 'DAILY STATS',
    patchHistory: 'Patch History',
    arabiaOnly: 'Arabia Only',
    showAll: 'Show All',
    trends: 'Trends',
  },

  tournaments: {
    title: 'Tournaments',
    subtitle: 'TOURNAMENTS',
    all: 'All',
    upcoming: 'Upcoming',
    ongoing: 'Ongoing',
    completed: 'Completed',
    startDate: 'Start Date',
    endDate: 'End Date',
    prize: 'Prize',
    format: 'Format',
    players: 'Players',
  },

  api: {
    title: 'API Documentation',
    subtitle: 'API DOCUMENTATION',
    description: 'All API endpoints documentation',
    endpoints: 'Endpoints',
    endpoint: 'Endpoint',
    method: 'Method',
    description: 'Description',
    example: 'Example',
    response: 'Response',
    tryIt: 'Try It',
  },

  faq: {
    title: 'FAQ',
    subtitle: 'FREQUENTLY ASKED QUESTIONS',
    patchHistory: 'Patch History',
    questions: [
      {
        q: 'How often are the statistics updated?',
        a: 'Statistics are updated daily and include all matches completed within the last 24 hours.'
      },
      {
        q: 'What is the latest patch?',
        a: 'The latest patch is Patch 162286, released in 2026.'
      },
      {
        q: 'Why does the data in the highest rating range look weird?',
        a: 'There are fewer players in the highest rating range, so statistics may be less stable.'
      },
      {
        q: 'How are rating ranges determined?',
        a: 'Rating ranges are based on players\' Elo ratings, ranging from 0 to 3000+.'
      },
      {
        q: 'Where does this data come from?',
        a: 'Data comes from the Age of Empires II official API and aoestats.io.'
      },
      {
        q: 'Give me the data!',
        a: 'You can use our API to get raw data. Check the API documentation page for details.'
      },
      {
        q: 'What does "CO" mean?',
        a: 'CO stands for "Capture the Object", a game mode.'
      },
      {
        q: 'Is duration game time or real time?',
        a: 'Duration is in-game time, not real time.'
      },
      {
        q: 'What conditions must a match meet to be included in statistics?',
        a: 'Matches must be 1v1 Random Map mode and have a duration of more than 5 minutes.'
      },
      {
        q: 'What does the ± value everywhere mean?',
        a: 'This is the standard deviation, indicating the uncertainty range of the data.'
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
    title: 'Changelog',
    subtitle: 'CHANGELOG',
    version: 'Version',
    date: 'Date',
    changes: 'Changes',
    versions: [
      {
        version: '2.0.0',
        date: '2026-04-13',
        type: 'major',
        changes: [
          'Added multi-language support (Chinese, English)',
          'Optimized layout and responsive design for all pages',
          'Fixed text overflow and display issues',
          'Improved table display on mobile devices',
          'Added language switcher'
        ]
      },
      {
        version: '1.3.0',
        date: '2026-04-12',
        type: 'minor',
        changes: [
          'Implemented code splitting and lazy loading',
          'Added cross-browser compatibility support',
          'Optimized build size and loading performance',
          'Support for IE 11 and legacy mobile browsers'
        ]
      },
      {
        version: '1.2.0',
        date: '2026-04-11',
        type: 'minor',
        changes: [
          'Added mobile responsive design',
          'Implemented hamburger menu navigation',
          'Optimized mobile user experience'
        ]
      },
      {
        version: '1.1.0',
        date: '2026-04-10',
        type: 'minor',
        changes: [
          'Added FAQ page',
          'Added API documentation page',
          'Added changelog page'
        ]
      },
      {
        version: '1.0.0',
        date: '2026-04-09',
        type: 'major',
        changes: [
          'Initial release',
          'All core feature pages included'
        ]
      }
    ]
  }
};
