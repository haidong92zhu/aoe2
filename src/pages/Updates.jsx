function Updates() {
  const updates = [
    {
      date: '2026-04-11',
      version: 'v1.3.0',
      type: 'feature',
      changes: [
        '✨ 新增：完整的 API 文档页面（16 个端点）',
        '✨ 新增：锦标赛页面，支持状态筛选',
        '✨ 新增：地图数据从 API 动态加载',
        '✨ 新增：后端 API 支持 /api/maps 和 /api/tournaments',
        '🎨 改进：移动端导航菜单功能完善',
        '🎨 改进：页面样式统一和优化',
        '🐛 修复：数据加载错误处理',
        '📝 文档：更新 API 使用说明和代码示例'
      ]
    },
    {
      date: '2026-04-10',
      version: 'v1.2.0',
      type: 'feature',
      changes: [
        '✨ 新增：文明对阵热力图',
        '✨ 新增：补丁历史数据展示',
        '✨ 新增：阿拉伯仅切换功能',
        '🎨 改进：统计数据可视化优化',
        '🎨 改进：页面加载动画效果',
        '⚡ 性能：优化 API 请求速度',
        '🐛 修复：响应式布局问题',
        '📝 文档：完善页面说明'
      ]
    },
    {
      date: '2026-04-09',
      version: 'v1.0.0',
      type: 'major',
      changes: [
        '🎉 重大更新：完整对齐 aoestats.io 官网功能',
        '✨ 新增：42 个文明完整统计数据',
        '✨ 新增：21 个地图使用率统计',
        '✨ 新增：ELO 排行榜功能',
        '✨ 新增：玩家搜索和详情页面',
        '✨ 新增：数据洞察页面',
        '✨ 新增：锦标赛基础页面',
        '✨ 新增：API 文档基础版本',
        '🎨 改进：全站响应式设计（3 个断点）',
        '⚡ 性能：页面加载速度优化',
        '🔧 SEO：添加结构化数据和 meta 标签',
        '🔧 SEO：优化搜索引擎友好性'
      ]
    },
    {
      date: '2026-04-08',
      version: 'v0.9.0',
      type: 'minor',
      changes: [
        '✨ 新增：基础页面框架',
        '✨ 新增：导航栏和页脚组件',
        '✨ 新增：统计数据展示卡片',
        '✨ 新增：返回顶部功能',
        '🎨 改进：页面布局和配色',
        '🐛 修复：导航路由问题'
      ]
    },
    {
      date: '2026-04-01',
      version: 'v0.5.0',
      type: 'alpha',
      changes: [
        '🚀 项目初始化',
        '🏗️ 搭建基础架构',
        '⚙️ 配置开发环境',
        '✨ 新增：首页基础版本'
      ]
    },
  ];

  const getVersionTypeBadge = (type) => {
    const typeConfig = {
      major: { text: 'Major', color: '#d4af37', bg: 'rgba(212, 175, 55, 0.1)' },
      minor: { text: 'Minor', color: '#4CAF50', bg: 'rgba(76, 175, 80, 0.1)' },
      feature: { text: 'Feature', color: '#2196F3', bg: 'rgba(33, 150, 243, 0.1)' },
      fix: { text: 'Fix', color: '#F44336', bg: 'rgba(244, 67, 54, 0.1)' },
      alpha: { text: 'Alpha', color: '#9E9E9E', bg: 'rgba(158, 158, 158, 0.1)' }
    };

    const config = typeConfig[type] || typeConfig.feature;
    return (
      <span style={{
        background: config.bg,
        color: config.color,
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '11px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {config.text}
      </span>
    );
  };

  return (
    <>
      <header className="header fade-in-up">
        <h1>更新日志</h1>
        <p className="subtitle">CHANGELOG</p>
      </header>

      <main>
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📝 版本历史</h2>
            <span className="badge">Changelog</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {updates.map((update, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <h3 style={{
                      color: '#d4af37', fontSize: '20px', fontWeight: 700,
                      margin: 0
                    }}>
                      {update.version}
                    </h3>
                    {getVersionTypeBadge(update.type)}
                  </div>
                  <span style={{
                    background: 'rgba(212,175,55,0.1)',
                    color: '#d4af37', padding: '4px 12px', borderRadius: '20px',
                    fontSize: '12px', fontWeight: 600
                  }}>
                    {update.date}
                  </span>
                </div>
                <ul style={{
                  color: '#ccc', lineHeight: '1.8', paddingLeft: '20px',
                  margin: 0, listStyle: 'none'
                }}>
                  {update.changes.map((change, i) => (
                    <li key={i} style={{ marginBottom: '8px', display: 'flex', alignItems: 'flex-start' }}>
                      <span style={{ color: '#d4af37', marginRight: '8px', marginTop: '6px' }}>✓</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '24px', textAlign: 'center' }}>
            <h3 style={{ color: '#d4af37', marginBottom: '12px', fontSize: '18px' }}>
              🚀 正在开发中
            </h3>
            <ul style={{ color: '#ccc', lineHeight: '1.8', textAlign: 'left', maxWidth: '600px', margin: '0 auto 20px auto', paddingLeft: '20px' }}>
              <li>实时数据推送</li>
              <li>玩家对比功能</li>
              <li>更详细的数据可视化</li>
              <li>多语言支持</li>
              <li>移动端 App</li>
            </ul>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              在 GitHub 上提交建议
            </a>
          </div>
        </section>

        <div className="update-time">
          最后更新: 2026-04-11 | 当前版本: v1.3.0
        </div>
      </main>
    </>
  );
}

export default Updates;
