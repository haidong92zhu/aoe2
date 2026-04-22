import { useState, useEffect } from 'react';

function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    try {
      const response = await fetch('/api/tournaments');
      const data = await response.json();
      setTournaments(data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load tournaments');
      console.error('Error fetching tournaments:', err);
      setLoading(false);
    }
  };

  const filteredTournaments = tournaments.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return t.status === 'upcoming';
    if (filter === 'ongoing') return t.status === 'ongoing';
    if (filter === 'completed') return t.status === 'completed';
    return true;
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      upcoming: {
        text: '即将开始',
        className: 'status-upcoming'
      },
      ongoing: {
        text: '进行中',
        className: 'status-ongoing'
      },
      completed: {
        text: '已结束',
        className: 'status-completed'
      }
    };

    const config = statusConfig[status];
    if (!config) return null;

    return <span className={`status-badge ${config.className}`}>{config.text}</span>;
  };

  if (loading) {
    return (
      <>
        <header className="header fade-in-up">
          <h1>锦标赛</h1>
          <p className="subtitle">TOURNAMENTS</p>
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
          <h1>锦标赛</h1>
          <p className="subtitle">TOURNAMENTS</p>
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
        <h1>锦标赛</h1>
        <p className="subtitle">TOURNAMENTS</p>
      </header>

      <main>
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏆 赛事列表</h2>
            <span className="badge">{filteredTournaments.length} 场比赛</span>
          </div>

          <div className="filter-buttons">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              全部
            </button>
            <button
              className={filter === 'upcoming' ? 'active' : ''}
              onClick={() => setFilter('upcoming')}
            >
              即将开始
            </button>
            <button
              className={filter === 'ongoing' ? 'active' : ''}
              onClick={() => setFilter('ongoing')}
            >
              进行中
            </button>
            <button
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              已结束
            </button>
          </div>

          <div className="tournaments-list">
            {filteredTournaments.map((tournament) => (
              <div key={tournament.id} className="tournament-card">
                <div className="tournament-header">
                  <div>
                    <h3 className="tournament-title">{tournament.name}</h3>
                    {getStatusBadge(tournament.status)}
                  </div>
                  <div className="tournament-prize">
                    <div className="prize-amount">{tournament.prize}</div>
                    <div className="prize-label">奖金池</div>
                  </div>
                </div>

                <div className="tournament-details">
                  <div className="detail-item">
                    <div className="detail-label">开始日期</div>
                    <div className="detail-value">{tournament.startDate}</div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">结束日期</div>
                    <div className="detail-value">{tournament.endDate}</div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">赛制</div>
                    <div className="detail-value">{tournament.format}</div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">参赛选手</div>
                    <div className="detail-value">{tournament.players} 人</div>
                  </div>
                </div>

                {tournament.status === 'completed' && (
                  <div className="tournament-results">
                    <div className="result-item">
                      <div className="result-label">👑 冠军</div>
                      <div className="result-winner">{tournament.winner}</div>
                    </div>
                    <div className="result-item">
                      <div className="result-label">🥈 亚军</div>
                      <div className="result-runner-up">{tournament.runnerUp}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="update-time">
          数据来源: API | 最后更新: 2026-04-11
        </div>
      </main>
    </>
  );
}

export default Tournaments;
