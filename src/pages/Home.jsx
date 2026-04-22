function Home() {
  const topCivs = [
    { rank: 1, name: '罗马人', winRate: 54.14, pickRate: 1.81, matches: 37193 },
    { rank: 2, name: '保加利亚', winRate: 53.41, pickRate: 2.21, matches: 45468 },
    { rank: 3, name: '维京人', winRate: 52.46, pickRate: 1.66, matches: 34116 },
    { rank: 4, name: '马来人', winRate: 52.16, pickRate: 1.46, matches: 29920 },
    { rank: 5, name: '吴', winRate: 52.12, pickRate: 0.69, matches: 14219 },
    { rank: 6, name: '马里', winRate: 52.11, pickRate: 1.62, matches: 33222 },
    { rank: 7, name: '西西里', winRate: 51.99, pickRate: 1.83, matches: 37686 },
    { rank: 8, name: '印度斯坦', winRate: 51.99, pickRate: 1.89, matches: 38911 },
    { rank: 9, name: '日本', winRate: 51.67, pickRate: 2.55, matches: 52474 },
    { rank: 10, name: '亚美尼亚', winRate: 51.62, pickRate: 1.98, matches: 40727 },
  ];

  const topMaps = [
    { name: 'Arabia (阿拉伯)', playRate: 49.09, matches: 504189 },
    { name: 'Arena (竞技场)', playRate: 17.26, matches: 177244 },
    { name: 'Megarandom (巨随机)', playRate: 9.09, matches: 93409 },
    { name: 'Lowland (低地)', playRate: 4.28, matches: 44008 },
    { name: 'Glade (林间空地)', playRate: 4.96, matches: 50978 },
    { name: 'Haboob (沙尘暴)', playRate: 3.19, matches: 32754 },
  ];

  return (
    <>
      {/* 头部 */}
      <header className="header fade-in-up" role="banner">
        <h1>帝国时代2 数据统计</h1>
        <p className="subtitle">AGE OF EMPIRES II DEFINITIVE EDITION STATISTICS</p>
      </header>

      {/* 主内容区 */}
      <main role="main">
        {/* 统计卡片 */}
        <section className="stats-grid fade-in-up" aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="sr-only">统计数据概览</h2>
          <div className="stat-card">
            <div className="stat-value">1,787,254</div>
            <div className="stat-label">当前 Patch 比赛数</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">32,979,710</div>
            <div className="stat-label">数据库总比赛数</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">417,903</div>
            <div className="stat-label">活跃玩家数</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">51.62%</div>
            <div className="stat-label">平均胜率</div>
          </div>
        </section>

        {/* Top 文明 */}
        <section className="section fade-in-up" aria-labelledby="top-civs-heading">
          <div className="section-header">
            <h2 id="top-civs-heading">🏛️ Top 10 文明</h2>
            <span className="badge">胜率排行</span>
          </div>

          <div className="table-responsive">
            <table className="civ-table">
              <thead>
                <tr>
                  <th>排名</th>
                  <th>文明</th>
                  <th>胜率</th>
                  <th>选择率</th>
                  <th>比赛数</th>
                </tr>
              </thead>
              <tbody>
                {topCivs.map((civ) => (
                  <tr key={civ.rank}>
                    <td className="rank">#{civ.rank}</td>
                    <td><span className="civ-name">{civ.name}</span></td>
                    <td className="win-rate-high">
                      {civ.winRate.toFixed(2)}%
                      <div className="win-rate-bar-container">
                        <div
                          className="win-rate-bar high"
                          style={{ width: `${civ.winRate}%` }}
                        />
                      </div>
                    </td>
                    <td>{civ.pickRate.toFixed(2)}%</td>
                    <td>{civ.matches.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 热门地图 */}
        <section className="section fade-in-up" aria-labelledby="top-maps-heading">
          <div className="section-header">
            <h2 id="top-maps-heading">🗺️ 热门地图</h2>
            <span className="badge">使用率排行</span>
          </div>

          <div className="maps-grid">
            {topMaps.map((map, index) => (
              <div key={index} className="map-item">
                <div className="map-name">{map.name}</div>
                <div className="map-play-rate">{map.playRate.toFixed(2)}%</div>
                <div className="map-play-bar">
                  <div
                    className="map-play-fill"
                    style={{ width: `${map.playRate}%` }}
                  />
                </div>
                <div className="map-matches">
                  {map.matches.toLocaleString()} 场比赛
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
