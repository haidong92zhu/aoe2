import { useState, useEffect } from 'react';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState('rank');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(50);

  useEffect(() => {
    // 使用静态数据模拟 API 调用
    const staticData = [
      { rank: 1, name: 'Hera', rating: 2500, country: 'Peru', wins: 45, losses: 12, winRate: 79 },
      { rank: 2, name: 'TheViper', rating: 2480, country: 'Norway', wins: 42, losses: 15, winRate: 74 },
      { rank: 3, name: 'Liereyy', rating: 2450, country: 'Austria', wins: 40, losses: 18, winRate: 69 },
      { rank: 4, name: 'Yo', rating: 2420, country: 'China', wins: 38, losses: 20, winRate: 66 },
      { rank: 5, name: 'DauT', rating: 2400, country: 'China', wins: 35, losses: 25, winRate: 58 },
      { rank: 6, name: 'MbL', rating: 2380, country: 'USA', wins: 32, losses: 22, winRate: 59 },
      { rank: 7, name: 'Hearttt', rating: 2350, country: 'Peru', wins: 30, losses: 20, winRate: 60 },
      { rank: 8, name: 'Vinnie', rating: 2320, country: 'USA', wins: 28, losses: 22, winRate: 56 },
      { rank: 9, name: 'Tatoh', rating: 2300, country: 'Vietnam', wins: 25, losses: 25, winRate: 50 },
      { rank: 10, name: 'Hobo', rating: 2280, country: 'Canada', wins: 24, losses: 26, winRate: 48 },
      { rank: 11, name: 'Hera', rating: 2270, country: 'Peru', wins: 23, losses: 27, winRate: 46 },
      { rank: 12, name: 'Liereyy', rating: 2260, country: 'Austria', wins: 22, losses: 28, winRate: 44 },
      { rank: 13, name: 'Yo', rating: 2250, country: 'China', wins: 21, losses: 29, winRate: 42 },
      { rank: 14, name: 'TheViper', rating: 2240, country: 'Norway', wins: 20, losses: 30, winRate: 40 },
      { rank: 15, name: 'DauT', rating: 2230, country: 'China', wins: 19, losses: 31, winRate: 38 },
      { rank: 16, name: 'Hera', rating: 2220, country: 'Peru', wins: 18, losses: 32, winRate: 36 },
      { rank: 17, name: 'Liereyy', rating: 2210, country: 'Austria', wins: 17, losses: 33, winRate: 34 },
      { rank: 18, name: 'Yo', rating: 2200, country: 'China', wins: 16, losses: 34, winRate: 32 },
      { rank: 19, name: 'TheViper', rating: 2190, country: 'Norway', wins: 15, losses: 35, winRate: 30 },
      { rank: 20, name: 'DauT', rating: 2180, country: 'China', wins: 14, losses: 36, winRate: 28 },
      { rank: 21, name: 'Hera', rating: 2170, country: 'Peru', wins: 13, losses: 37, winRate: 26 },
      { rank: 22, name: 'Liereyy', rating: 2160, country: 'Austria', wins: 12, losses: 38, winRate: 24 },
      { rank: 23, name: 'Yo', rating: 2150, country: 'China', wins: 11, losses: 39, winRate: 22 },
      { rank: 24, name: 'TheViper', rating: 2140, country: 'Norway', wins: 10, losses: 40, winRate: 20 },
      { rank: 25, name: 'DauT', rating: 2130, country: 'China', wins: 9, losses: 41, winRate: 18 },
    ];

    // 模拟网络延迟
    setTimeout(() => {
      setLeaderboard(staticData);
      setLoading(false);
    }, 500);
  }, []);

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedData = [...leaderboard]
    .filter(player => 
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.country.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      switch (sortColumn) {
        case 'rank':
          comparison = a.rank - b.rank;
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        case 'winRate':
          comparison = a.winRate - b.winRate;
          break;
        case 'wins':
          comparison = a.wins - b.wins;
          break;
        case 'losses':
          comparison = a.losses - b.losses;
          break;
        default:
          comparison = a.rank - b.rank;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

  const indexOfLastItem = currentPage * itemsPerPage;
  const currentItems = sortedData.slice(indexOfLastItem - itemsPerPage, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <header className="header fade-in-up">
        <h1>ELO 排行榜</h1>
        <p className="subtitle">1V1 RANKED LEADERBOARD</p>
      </header>

      <main>
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏆 Top 玩家排名</h2>
            <span className="badge">1v1 Random Map | Top {leaderboard.length}</span>
          </div>

          {/* 搜索框 */}
          <div className="form-group">
            <label>搜索玩家或国家</label>
            <input
              type="text"
              placeholder="输入玩家名称或国家..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
              加载中...
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="civ-table">
                  <thead>
                    <tr>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('rank')}>
                        排名 {sortColumn === 'rank' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('name')}>
                        玩家 {sortColumn === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('rating')}>
                        ELO 评分 {sortColumn === 'rating' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('winRate')}>
                        胜率 {sortColumn === 'winRate' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>胜/负</th>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('wins')}>
                        胜场 {sortColumn === 'wins' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th style={{ cursor: 'pointer' }} onClick={() => handleSort('losses')}>
                        负场 {sortColumn === 'losses' && (sortDirection === 'asc' ? '↑' : '↓')}
                      </th>
                      <th>国家</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.map((player) => (
                      <tr key={player.rank}>
                        <td className="rank">#{player.rank}</td>
                        <td><span className="civ-name">{player.name}</span></td>
                        <td className="win-rate-high" style={{ fontSize: '18px', fontWeight: '700', color: '#d4af37' }}>
                          {player.rating}
                        </td>
                        <td>
                          <span style={{
                            color: player.winRate >= 70 ? '#4CAF50' : player.winRate >= 60 ? '#FF9800' : '#f44336',
                            fontWeight: '600'
                          }}>
                            {player.winRate}%
                          </span>
                        </td>
                        <td>{player.wins} / {player.losses}</td>
                        <td>{player.wins}</td>
                        <td>{player.losses}</td>
                        <td>{player.country}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {currentItems.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                  没有找到匹配的玩家
                </div>
              )}

              {/* 分页控件 */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '16px',
                marginTop: '30px',
                padding: '20px',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px'
              }}>
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: '10px 20px',
                    background: currentPage === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(212, 175, 55, 0.2)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  首页
                </button>

                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: '10px 20px',
                    background: currentPage === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(212, 175, 55, 0.2)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  上一页
                </button>

                <span style={{
                  color: '#d4af37',
                  fontSize: '16px',
                  fontWeight: '600',
                  padding: '0 20px'
                }}>
                  第 {currentPage} 页 / 共 {totalPages} 页
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  style={{
                    padding: '10px 20px',
                    background: currentPage >= totalPages ? 'rgba(255, 255, 255, 0.1)' : 'rgba(212, 175, 55, 0.2)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  下一页
                </button>

                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage >= totalPages}
                  style={{
                    padding: '10px 20px',
                    background: currentPage >= totalPages ? 'rgba(255, 255, 255, 0.1)' : 'rgba(212, 175, 55, 0.2)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  末页
                </button>
              </div>

              {/* 每页显示数量选择 */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '12px',
                marginTop: '20px'
              }}>
                <span style={{ color: '#888', fontSize: '14px' }}>
                  每页显示：
                </span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(parseInt(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: '10px 16px',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                >
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                  <option value={200}>200</option>
                </select>
              </div>
            </>
          )}

          <div className="update-time">
            数据最后更新: 2026-03-31 | Patch 162286 | 共 {leaderboard.length} 位玩家
          </div>
        </section>
      </main>
    </>
  );
}

export default Leaderboard;
