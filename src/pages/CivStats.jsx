import { useState, useEffect } from 'react';

function CivStats() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState('rank');
  const [sortDirection, setSortDirection] = useState('asc');
  const [civData, setCivData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [totalMatches, setTotalMatches] = useState(null);

  useEffect(() => {
    const fetchCivData = async () => {
      try {
        const response = await fetch('/api/civ-stats');
        const data = await response.json();

        if (data && data.data && data.data.civilizations) {
          const civilizations = data.data.civilizations;
          const totalMatches = data.data.totalMatches || 1027074;

          // 将 API 数据转换为前端格式
          const formattedData = civilizations
            .filter(civ => parseFloat(civ.winRate) > 0)
            .map((civ, index) => {
              const winRate = parseFloat(civ.winRate);
              const pickRate = parseFloat(civ.playRate);
              const matches = Math.round(totalMatches * pickRate / 100);

              return {
                rank: index + 1,
                name: civ.name,
                winRate: winRate,
                stdDev: parseFloat(civ.stdDev),
                pickRate: pickRate,
                gameLength: civ.gameLength,
                matches: matches
              };
            })
            .sort((a, b) => b.winRate - a.winRate)
            .map((civ, index) => ({ ...civ, rank: index + 1 }));

          setCivData(formattedData);
          setLastUpdated(data.data.lastUpdated || data.lastUpdated);
          setTotalMatches(totalMatches);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (err) {
        setError('Failed to load civilization data');
        console.error('Error fetching civ data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCivData();
  }, []);

  const highestWinRate = civData
    .filter(civ => civ.winRate > 0)
    .slice(0, 5)
    .map(civ => ({ civ: civ.name, winRate: civ.winRate }));

  const lowestWinRate = civData
    .filter(civ => civ.winRate > 0)
    .slice(-5)
    .reverse()
    .map(civ => ({ civ: civ.name, winRate: civ.winRate }));

  const getWinRateClass = (winRate) => {
    if (winRate >= 52) return 'win-rate-high';
    if (winRate >= 50) return 'win-rate-medium';
    return 'win-rate-low';
  };

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedData = civData
    .filter(civ => civ.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      let comparison = 0;
      switch (sortColumn) {
        case 'rank':
          comparison = a.rank - b.rank;
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'winRate':
          comparison = a.winRate - b.winRate;
          break;
        case 'pickRate':
          comparison = a.pickRate - b.pickRate;
          break;
        case 'matches':
          comparison = a.matches - b.matches;
          break;
        default:
          comparison = a.rank - b.rank;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

  return (
    <>
      <header className="header fade-in-up">
        <h1>文明统计</h1>
        <p className="subtitle">CIVILIZATION STATISTICS</p>
      </header>

      <main>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{
              display: 'inline-block',
              width: '50px',
              height: '50px',
              border: '3px solid rgba(212, 175, 55, 0.3)',
              borderTopColor: '#d4af37',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ marginTop: '20px', color: '#ccc' }}>加载中...</p>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: '#f44336', fontSize: '18px' }}>{error}</p>
          </div>
        ) : (
          <>
        {/* 最高胜率展示 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏆 最高胜率文明</h2>
            <span className="badge">Top 5</span>
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {highestWinRate.map((item, index) => (
              <div key={index} style={{
                flex: '1',
                minWidth: '200px',
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '32px', fontWeight: 700, background: 'linear-gradient(135deg, #d4af37 0%, #f0e68c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>
                  {item.winRate.toFixed(2)}%
                </div>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '18px' }}>
                  {item.civ}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 最低胜率展示 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📉 最低胜率文明</h2>
            <span className="badge">Lowest 5</span>
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {lowestWinRate.map((item, index) => (
              <div key={index} style={{
                flex: '1',
                minWidth: '200px',
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  fontSize: '32px',
                  fontWeight: 700,
                  marginBottom: '8px',
                  color: item.winRate < 1 ? '#888' : '#f44336'
                }}>
                  {item.winRate < 1 ? 'N/A' : item.winRate.toFixed(2) + '%'}
                </div>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '18px' }}>
                  {item.civ}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 完整表格 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏛️ 文明胜率排行</h2>
            <span className="badge">{civData.length} 个文明 | 1v1 Random Map</span>
          </div>

          {/* 搜索框 */}
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="搜索文明名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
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
          </div>

          <div className="table-responsive">
            <table className="civ-table">
              <thead>
                <tr>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('rank')}>
                    排名 {sortColumn === 'rank' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('name')}>
                    文明 {sortColumn === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('winRate')}>
                    胜率 {sortColumn === 'winRate' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th>标准差</th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('pickRate')}>
                    选择率 {sortColumn === 'pickRate' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th>游戏时长</th>
                  <th style={{ cursor: 'pointer' }} onClick={() => handleSort('matches')}>
                    比赛数 {sortColumn === 'matches' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((civ) => (
                  <tr key={civ.rank}>
                    <td className="rank">#{civ.rank}</td>
                    <td><span className="civ-name">{civ.name}</span></td>
                    <td className={getWinRateClass(civ.winRate)}>
                      {civ.winRate < 1 ? 'N/A' : civ.winRate.toFixed(2) + '%'}
                      <div className="win-rate-bar-container">
                        <div
                          className={`win-rate-bar ${getWinRateClass(civ.winRate)}`}
                          style={{ width: `${Math.min(civ.winRate, 100)}%` }}
                        />
                      </div>
                    </td>
                    <td>±{civ.stdDev.toFixed(2)}</td>
                    <td>{civ.pickRate.toFixed(2)}%</td>
                    <td>{civ.gameLength}</td>
                    <td>{civ.matches.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="update-time">
            数据最后更新: {lastUpdated} | Patch 162286 | {totalMatches?.toLocaleString()} 场比赛 | {civData.length} 个文明
          </div>
        </section>
          </>
        )}
      </main>
    </>
  );
}

export default CivStats;
