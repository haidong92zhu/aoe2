import { useState, useEffect } from 'react';

function Maps() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState('rank');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterType, setFilterType] = useState('all');
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalMatches, setTotalMatches] = useState(0);
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    fetchMaps();
  }, []);

  const fetchMaps = async () => {
    try {
      const response = await fetch('/api/maps');
      const data = await response.json();
      setMaps(data.data);
      setTotalMatches(data.totalMatches);
      setLastUpdated(data.lastUpdated);
      setLoading(false);
    } catch (err) {
      setError('Failed to load map data');
      console.error('Error fetching maps:', err);
      setLoading(false);
    }
  };

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedData = maps
    .filter(map =>
      map.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      map.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(map => {
      if (filterType === 'all') return true;
      if (filterType === 'hot') return map.playRate >= 3;
      if (filterType === 'common') return map.playRate >= 1 && map.playRate < 3;
      if (filterType === 'rare') return map.playRate < 1;
      return true;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortColumn) {
        case 'rank':
          comparison = a.rank - b.rank;
          break;
        case 'name':
          comparison = a.displayName.localeCompare(b.displayName);
          break;
        case 'playRate':
          comparison = a.playRate - b.playRate;
          break;
        case 'matches':
          comparison = a.matches - b.matches;
          break;
        default:
          comparison = a.rank - b.rank;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

  const topMaps = sortedData.slice(0, 6);

  if (loading) {
    return (
      <>
        <header className="header fade-in-up">
          <h1>地图统计</h1>
          <p className="subtitle">MAP STATISTICS</p>
        </header>
        <main>
          <section className="section">
            <p>加载中...</p>
          </section>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <header className="header fade-in-up">
          <h1>地图统计</h1>
          <p className="subtitle">MAP STATISTICS</p>
        </header>
        <main>
          <section className="section">
            <p>{error}</p>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <header className="header fade-in-up">
        <h1>地图统计</h1>
        <p className="subtitle">MAP STATISTICS</p>
      </header>

      <main>
        {/* Top 6 热门地图 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🗺️ Top 6 热门地图</h2>
            <span className="badge">使用率排行</span>
          </div>

          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {topMaps.map((map) => (
              <div key={map.name} className="stat-card" style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute', top: '-10px', left: '-10px',
                  width: '32px', height: '32px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #f0e68c 100%)',
                  color: '#0a0e17', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '700', fontSize: '14px'
                }}>
                  {map.rank}
                </div>
                <div className="stat-value" style={{ fontSize: '36px' }}>
                  {map.playRate.toFixed(2)}%
                </div>
                <div className="stat-label">{map.displayName}</div>
                <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
                  {map.matches.toLocaleString()} 场比赛
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 完整地图列表 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📊 完整地图列表（21个）</h2>
            <span className="badge">可搜索、排序、筛选</span>
          </div>

          {/* 搜索和筛选 */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="搜索地图名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: '1',
                minWidth: '200px',
                padding: '14px 16px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '16px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{
                padding: '14px 16px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '16px',
                outline: 'none'
              }}
            >
              <option value="all">全部地图</option>
              <option value="hot">热门 (&ge;3%)</option>
              <option value="common">常用 (1-3%)</option>
              <option value="rare">冷门 (&lt;1%)</option>
            </select>
          </div>

          <div className="table-responsive">
            <table className="civ-table">
              <thead>
                <tr>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('rank')}>
                    排名 {sortColumn === 'rank' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('name')}>
                    地图名称 {sortColumn === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('playRate')}>
                    使用率 {sortColumn === 'playRate' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('matches')}>
                    比赛数 {sortColumn === 'matches' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((map) => (
                  <tr key={map.name}>
                    <td className="rank">#{map.rank}</td>
                    <td><span className="civ-name">{map.displayName} ({map.name})</span></td>
                    <td style={{ color: '#d4af37', fontWeight: 700 }}>
                      {map.playRate.toFixed(2)}%
                      <div className="win-rate-bar-container">
                        <div
                          className="win-rate-bar high"
                          style={{ width: `${map.playRate}%` }}
                        />
                      </div>
                    </td>
                    <td>{map.matches.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 使用率分布 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📈 使用率分布</h2>
            <span className="badge">按区间统计</span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{maps.filter(m => m.playRate >= 3).length}</div>
              <div className="stat-label">热门地图</div>
              <div style={{ color: '#888', fontSize: '13px', marginTop: '8px' }}>
                使用率 &ge;3%
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-value">{maps.filter(m => m.playRate >= 1 && m.playRate < 3).length}</div>
              <div className="stat-label">常用地图</div>
              <div style={{ color: '#888', fontSize: '13px', marginTop: '8px' }}>
                使用率 1-3%
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-value">{maps.filter(m => m.playRate < 1).length}</div>
              <div className="stat-label">冷门地图</div>
              <div style={{ color: '#888', fontSize: '13px', marginTop: '8px' }}>
                使用率 &lt;1%
              </div>
            </div>
          </div>
        </section>

        <div className="update-time">
          数据最后更新: {lastUpdated} | Patch 162286 | {totalMatches.toLocaleString()} 场比赛
        </div>
      </main>
    </>
  );
}

export default Maps;
