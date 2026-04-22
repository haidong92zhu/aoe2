import { useState, useEffect } from 'react';

function Player() {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [playerData, setPlayerData] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const mockPlayerData = {
    name: 'Hera',
    rating: 2500,
    country: 'Peru',
    rank: 1,
    winRate: 79,
    totalMatches: 57,
    wins: 45,
    losses: 12,
    highestRating: 2550,
    lowestRating: 2350,
    joinDate: '2025-01-15',
    lastActive: '2026-04-10',
    civilization: {
      mostUsed: 'Franks',
      winRate: 82,
      matches: 25
    },
    matchHistory: [
      { date: '2026-04-10', opponent: 'TheViper', result: 'win', ratingChange: '+15', rating: 2500, civilization: 'Franks', map: 'Arabia', duration: '45:23' },
      { date: '2026-04-09', opponent: 'Liereyy', result: 'win', ratingChange: '+12', rating: 2485, civilization: 'Franks', map: 'Arabia', duration: '42:15' },
      { date: '2026-04-08', opponent: 'DauT', result: 'loss', ratingChange: '-8', rating: 2473, civilization: 'Mayans', map: 'Arena', duration: '38:42' },
      { date: '2026-04-07', opponent: 'Yo', result: 'win', ratingChange: '+10', rating: 2481, civilization: 'Franks', map: 'Megarandom', duration: '50:30' },
      { date: '2026-04-06', opponent: 'MbL', result: 'win', ratingChange: '+8', rating: 2471, civilization: 'Franks', map: 'Arabia', duration: '44:18' },
      { date: '2026-04-05', opponent: 'Hearttt', result: 'win', ratingChange: '+9', rating: 2463, civilization: 'Franks', map: 'Arena', duration: '46:55' },
      { date: '2026-04-04', opponent: 'Vinnie', result: 'loss', ratingChange: '-12', rating: 2454, civilization: 'Mayans', map: 'Arabia', duration: '41:20' },
      { date: '2026-04-03', opponent: 'Tatoh', result: 'win', ratingChange: '+7', rating: 2466, civilization: 'Franks', map: 'Arabia', duration: '43:50' },
      { date: '2026-04-02', opponent: 'Hobo', result: 'win', ratingChange: '+11', rating: 2459, civilization: 'Franks', map: 'Arena', duration: '47:12' },
      { date: '2026-04-01', opponent: 'Hera', result: 'loss', ratingChange: '-15', rating: 2448, civilization: 'Mayans', map: 'Arabia', duration: '39:45' },
    ],
    civStats: [
      { name: 'Franks', matches: 25, wins: 21, losses: 4, winRate: 84, ratingChange: '+95' },
      { name: 'Mayans', matches: 18, wins: 13, losses: 5, winRate: 72, ratingChange: '-15' },
      { name: 'Aztecs', matches: 8, wins: 6, losses: 2, winRate: 75, ratingChange: '+20' },
      { name: 'Britons', matches: 6, wins: 4, losses: 2, winRate: 67, ratingChange: '-10' },
    ],
    ratingHistory: [
      { date: '2026-04-10', rating: 2500 },
      { date: '2026-04-09', rating: 2485 },
      { date: '2026-04-08', rating: 2473 },
      { date: '2026-04-07', rating: 2481 },
      { date: '2026-04-06', rating: 2471 },
      { date: '2026-04-05', rating: 2463 },
      { date: '2026-04-04', rating: 2454 },
      { date: '2026-04-03', rating: 2466 },
      { date: '2026-04-02', rating: 2459 },
      { date: '2026-04-01', rating: 2448 },
    ]
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.length < 3) {
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setPlayerData(mockPlayerData);
      setShowDetails(true);
      setLoading(false);
    }, 800);
  };

  return (
    <>
      <header className="header fade-in-up">
        <h1>玩家详情</h1>
        <p className="subtitle">PLAYER DETAILS</p>
      </header>

      <main>
        {!showDetails ? (
          /* 搜索界面 */
          <section className="section fade-in-up">
            <div className="section-header">
              <h2>🔍 玩家搜索</h2>
              <span className="badge">输入玩家名称查看详细信息</span>
            </div>

            <form onSubmit={handleSearch} className="search-box">
              <input
                type="text"
                placeholder="输入玩家名称（至少3个字符）..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  padding: '16px 20px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '18px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <button
                type="submit"
                disabled={searchQuery.length < 3 || loading}
                style={{
                  padding: '16px 32px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #f0e68c 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#0a0e17',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: searchQuery.length < 3 || loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? '搜索中...' : '搜索'}
              </button>
            </form>

            <p style={{ marginTop: '24px', color: '#888', fontSize: '14px', textAlign: 'center' }}>
              输入玩家名称查看详细统计信息、历史战绩和文明偏好
            </p>
          </section>
        ) : (
          /* 玩家详情界面 */
          <section className="section fade-in-up">
            {/* 返回按钮 */}
            <button
              onClick={() => {
                setShowDetails(false);
                setSearchQuery('');
                setPlayerData(null);
              }}
              style={{
                padding: '10px 20px',
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '8px',
                color: '#d4af37',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginBottom: '20px'
              }}
            >
              ← 返回搜索
            </button>

            {/* 玩家基本信息 */}
            <div className="section-header">
              <h2>👤 玩家信息</h2>
              <span className="badge">{playerData.name}</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value" style={{ fontSize: '48px', fontWeight: 700 }}>
                  {playerData.rating}
                </div>
                <div className="stat-label">ELO 评分</div>
                <div style={{ color: '#888', fontSize: '12px', marginTop: '8px' }}>
                  最高: {playerData.highestRating} | 最低: {playerData.lowestRating}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-value">
                  #{playerData.rank}
                </div>
                <div className="stat-label">世界排名</div>
                <div style={{ color: '#888', fontSize: '12px', marginTop: '8px' }}>
                  {playerData.country}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-value" style={{
                  color: playerData.winRate >= 70 ? '#4CAF50' : playerData.winRate >= 60 ? '#FF9800' : '#f44336'
                }}>
                  {playerData.winRate}%
                </div>
                <div className="stat-label">胜率</div>
                <div style={{ color: '#888', fontSize: '12px', marginTop: '8px' }}>
                  {playerData.wins} 胜 / {playerData.losses} 负
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-value">
                  {playerData.totalMatches}
                </div>
                <div className="stat-label">总比赛数</div>
                <div style={{ color: '#888', fontSize: '12px', marginTop: '8px' }}>
                  加入时间: {playerData.joinDate}
                </div>
              </div>
            </div>

            {/* 文明偏好 */}
            <div style={{ marginTop: '40px' }}>
              <div className="section-header">
                <h2>🏛️ 文明偏好</h2>
                <span className="badge">最常用文明</span>
              </div>

              <div className="table-responsive">
                <table className="civ-table">
                  <thead>
                    <tr>
                      <th>文明</th>
                      <th>比赛数</th>
                      <th>胜场</th>
                      <th>负场</th>
                      <th>胜率</th>
                      <th>评分变化</th>
                    </tr>
                  </thead>
                  <tbody>
                    {playerData.civStats.map((civ, index) => (
                      <tr key={index}>
                        <td><span className="civ-name">{civ.name}</span></td>
                        <td>{civ.matches}</td>
                        <td>{civ.wins}</td>
                        <td>{civ.losses}</td>
                        <td style={{
                          color: civ.winRate >= 75 ? '#4CAF50' : civ.winRate >= 65 ? '#FF9800' : '#f44336',
                          fontWeight: '600'
                        }}>
                          {civ.winRate}%
                        </td>
                        <td style={{
                          color: civ.ratingChange >= 0 ? '#4CAF50' : '#f44336',
                          fontWeight: '600'
                        }}>
                          {civ.ratingChange >= 0 ? '+' : ''}{civ.ratingChange}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: '16px', padding: '20px', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.1)' }}>
                <strong style={{ color: '#d4af37', fontSize: '16px' }}>🏆 最强文明:</strong>
                <span style={{ color: '#fff', marginLeft: '12px', fontSize: '16px' }}>
                  {playerData.civilization.mostUsed}
                </span>
                <span style={{ color: '#888', marginLeft: '8px', fontSize: '14px' }}>
                  ({playerData.civilization.winRate}% 胜率)
                </span>
              </div>
            </div>

            {/* 历史战绩 */}
            <div style={{ marginTop: '40px' }}>
              <div className="section-header">
                <h2>📜 历史战绩</h2>
                <span className="badge">最近 10 场比赛</span>
              </div>

              <div className="stats-grid">
                {playerData.matchHistory.slice(0, 10).map((match, index) => (
                  <div
                    key={index}
                    className="stat-card"
                    style={{
                      background: match.result === 'win' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
                      borderColor: match.result === 'win' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(244, 67, 54, 0.3)'
                    }}
                  >
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      marginBottom: '12px',
                      color: match.result === 'win' ? '#4CAF50' : '#f44336'
                    }}>
                      {match.result === 'win' ? '✅ 胜利' : '❌ 失败'}
                    </div>
                    <div style={{ fontSize: '14px', marginBottom: '8px', color: '#ccc' }}>
                      对手: <strong style={{ color: '#fff' }}>{match.opponent}</strong>
                    </div>
                    <div style={{ fontSize: '14px', marginBottom: '8px', color: '#ccc' }}>
                      地图: <strong style={{ color: '#fff' }}>{match.map}</strong>
                    </div>
                    <div style={{ fontSize: '14px', marginBottom: '8px', color: '#ccc' }}>
                      文明: <strong style={{ color: '#fff' }}>{match.civilization}</strong>
                    </div>
                    <div style={{ fontSize: '13px', marginBottom: '8px', color: '#888' }}>
                      时长: {match.duration}
                    </div>
                    <div style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: match.ratingChange >= 0 ? '#4CAF50' : '#f44336'
                    }}>
                      {match.rating} <span style={{ fontSize: '14px', marginLeft: '4px' }}>
                        ({match.ratingChange >= 0 ? '+' : ''}{match.ratingChange})
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                      {match.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 评分历史 */}
            <div style={{ marginTop: '40px' }}>
              <div className="section-header">
                <h2>📈 评分历史</h2>
                <span className="badge">最近 10 场比赛</span>
              </div>

              <div style={{
                padding: '24px',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px',
                border: '1px solid rgba(212, 175, 55, 0.1)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', height: '200px', position: 'relative' }}>
                  {playerData.ratingHistory.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                        gap: '8px',
                        position: 'relative'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '18px',
                          fontWeight: '700',
                          color: '#d4af37',
                          marginBottom: '4px'
                        }}
                      >
                        {item.rating}
                      </div>
                      <div style={{ fontSize: '12px', color: '#888' }}>
                        {item.date.slice(5)}
                      </div>
                      {index < playerData.ratingHistory.length - 1 && (
                        <div
                          style={{
                            position: 'absolute',
                            right: '-10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '20px',
                            height: '2px',
                            background: item.rating >= playerData.ratingHistory[index + 1].rating ? '#4CAF50' : '#f44336'
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div style={{
                  marginTop: '24px',
                  padding: '16px',
                  background: 'rgba(212, 175, 55, 0.05)',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ color: '#d4af37', fontSize: '14px', fontWeight: '600' }}>
                    当前评分: <strong style={{ fontSize: '18px', marginLeft: '8px' }}>{playerData.rating}</strong>
                  </span>
                  <span style={{ color: '#888', fontSize: '14px' }}>
                    最高: {playerData.highestRating} | 最低: {playerData.lowestRating}
                  </span>
                </div>
              </div>
            </div>

            <div className="update-time" style={{ marginTop: '40px' }}>
              数据最后更新: 2026-04-10 | Patch 162286
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default Player;
