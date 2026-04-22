function Api() {
  const endpointCategories = [
    {
      category: '基础 API',
      endpoints: [
        { path: '/api/health', method: 'GET', description: '健康检查', params: '无', response: '{"status":"ok","timestamp":"2026-04-11T02:53:34.346Z"}' },
      ]
    },
    {
      category: '排行榜',
      endpoints: [
        { path: '/api/leaderboard', method: 'GET', description: '获取排行榜数据', params: 'leaderboard, count, page', response: '{"leaderboard_id":"rm_1v1","leaderboard":[...]}' },
        { path: '/api/leaderboard/elo', method: 'GET', description: 'ELO 排行榜', params: 'limit (default: 100)', response: '{"source":"static","total":10,"data":[...]}' },
      ]
    },
    {
      category: '玩家数据',
      endpoints: [
        { path: '/api/player/search', method: 'GET', description: '搜索玩家', params: 'name (最少3字符)', response: '{"source":"static","total":5,"data":[...]}' },
        { path: '/api/player/:id', method: 'GET', description: '玩家详细信息', params: 'id (玩家ID)', response: '{"source":"static","data":{"name":"Hera",...}}' },
        { path: '/api/player/:id/history', method: 'GET', description: '玩家比赛历史', params: 'id, limit (default: 20)', response: '{"source":"static","total":5,"data":[...]}' },
        { path: '/api/player/matches', method: 'GET', description: '玩家最近比赛', params: 'profile_id, count', response: '{...}' },
        { path: '/api/player/ratinghistory', method: 'GET', description: '玩家评分历史', params: 'profile_id, leaderboard, count', response: '{...}' },
        { path: '/api/player/lastmatch', method: 'GET', description: '玩家最后一场比赛', params: 'profile_id', response: '{...}' },
      ]
    },
    {
      category: '统计数据',
      endpoints: [
        { path: '/api/civ-stats', method: 'GET', description: '文明统计数据', params: '无', response: '{"source":"static","lastUpdated":"2026-03-31","data":{...}}' },
        { path: '/api/maps', method: 'GET', description: '地图统计数据', params: '无', response: '{"source":"static","lastUpdated":"2026-03-31","data":[...]}' },
        { path: '/api/global-stats', method: 'GET', description: '全局统计数据', params: '无', response: '{"lastUpdated":"...","civStats":{...}}' },
        { path: '/api/tournaments', method: 'GET', description: '锦标赛数据', params: '无', response: '{"source":"static","total":4,"data":[...]}' },
      ]
    },
    {
      category: '游戏数据',
      endpoints: [
        { path: '/api/lobbies', method: 'GET', description: '当前游戏房间', params: '无', response: '{...}' },
        { path: '/api/numplayers', method: 'GET', description: '在线玩家数量', params: '无', response: '{"num_players":"12345"}' },
        { path: '/api/strings', method: 'GET', description: '游戏字符串数据', params: 'game, language', response: '{...}' },
      ]
    },
    {
      category: '数据库',
      endpoints: [
        { path: '/api/db-dumps', method: 'GET', description: '数据库备份列表', params: '无', response: '[...]' },
      ]
    }
  ];

  return (
    <>
      <header className="header fade-in-up">
        <h1>API 文档</h1>
        <p className="subtitle">APPLICATION PROGRAMMING INTERFACE</p>
      </header>

      <main>
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📚 API 端点文档</h2>
            <span className="badge">REST API v1.0</span>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ color: '#d4af37', marginBottom: '12px' }}>🌐 基础信息</h3>
            <div style={{ color: '#ccc', lineHeight: '1.8' }}>
              <p><strong>Base URL:</strong> <code>https://aoestats.io/api</code></p>
              <p><strong>数据格式:</strong> JSON</p>
              <p><strong>认证:</strong> 无需认证</p>
              <p><strong>CORS:</strong> 已配置，支持跨域请求</p>
            </div>
          </div>

          {endpointCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} style={{ marginBottom: '32px' }}>
              <h3 style={{
                color: '#d4af37',
                fontSize: '20px',
                marginBottom: '16px',
                paddingBottom: '8px',
                borderBottom: '2px solid rgba(212, 175, 55, 0.2)'
              }}>
                {category.category}
              </h3>

              <div style={{ display: 'grid', gap: '16px' }}>
                {category.endpoints.map((endpoint, endpointIndex) => (
                  <div key={endpointIndex} className="card" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                      <span style={{
                        background: '#4CAF50',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 'bold',
                        minWidth: '60px',
                        textAlign: 'center'
                      }}>
                        {endpoint.method}
                      </span>
                      <code style={{
                        background: 'rgba(212, 175, 55, 0.1)',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#d4af37',
                        fontFamily: 'ui-monospace, Consolas, monospace',
                        flex: 1,
                        minWidth: '200px'
                      }}>
                        {endpoint.path}
                      </code>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <strong style={{ color: '#d4af37' }}>描述：</strong>
                      <span style={{ color: '#ccc' }}> {endpoint.description}</span>
                    </div>

                    <div style={{ marginBottom: '8px' }}>
                      <strong style={{ color: '#d4af37' }}>参数：</strong>
                      <code style={{
                        background: 'rgba(0, 0, 0, 0.3)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '13px',
                        color: '#888'
                      }}>
                        {endpoint.params}
                      </code>
                    </div>

                    <div>
                      <strong style={{ color: '#d4af37' }}>响应示例：</strong>
                      <pre style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        padding: '12px',
                        borderRadius: '8px',
                        overflowX: 'auto',
                        fontSize: '12px',
                        color: '#888',
                        marginTop: '8px',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all'
                      }}>
                        {endpoint.response}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="card" style={{ marginTop: '32px' }}>
            <h3 style={{ color: '#d4af37', marginBottom: '16px' }}>💡 使用说明</h3>
            <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '20px' }}>
              <li>所有 API 返回 JSON 格式数据</li>
              <li>CORS 已配置，支持跨域请求</li>
              <li>建议使用 HTTPS 请求</li>
              <li>数据每 24 小时更新一次</li>
              <li>部分 API 使用静态数据作为降级方案</li>
            </ul>
          </div>

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ color: '#d4af37', marginBottom: '16px' }}>🔧 代码示例</h3>
            <pre style={{
              background: 'rgba(0, 0, 0, 0.4)',
              padding: '16px',
              borderRadius: '8px',
              overflowX: 'auto',
              fontSize: '13px',
              color: '#f0f0f0',
              fontFamily: 'ui-monospace, Consolas, monospace'
            }}>
              <code>{`// 获取文明统计数据
fetch('https://aoestats.io/api/civ-stats')
  .then(response => response.json())
  .then(data => {
    console.log(data.highestWinRate);
  });

// 搜索玩家
fetch('https://aoestats.io/api/player/search?name=Hera')
  .then(response => response.json())
  .then(data => {
    console.log(data.data);
  });

// 获取排行榜
fetch('https://aoestats.io/api/leaderboard/elo?limit=10')
  .then(response => response.json())
  .then(data => {
    console.log(data.data);
  });`}</code>
            </pre>
          </div>

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ color: '#d4af37', marginBottom: '16px' }}>⚠️ 注意事项</h3>
            <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '20px' }}>
              <li>请合理使用 API，避免频繁请求</li>
              <li>数据来源：aoe2.net 和 aoestats.io</li>
              <li>部分数据为实时数据，部分为缓存数据</li>
              <li>如需更多数据，请联系管理员</li>
            </ul>
          </div>
        </section>

        <div className="update-time">
          API 文档最后更新: 2026-04-11 | 版本: v1.0
        </div>
      </main>
    </>
  );
}

export default Api;
