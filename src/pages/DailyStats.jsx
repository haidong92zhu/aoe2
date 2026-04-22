import { useState, useEffect } from 'react';

function DailyStats() {
  const [arabiaOnly, setArabiaOnly] = useState(false);
  const [activePatch, setActivePatch] = useState('162286');

  const patchHistory = [
    { version: '162286', date: '2026-03-15', changes: ['平衡 6 个文明', '调整 3 个地图', '修复网络问题'], major: true },
    { version: '162248', date: '2026-02-20', changes: ['新增 2 个文明', '平衡 4 个单位', '优化 AI 行为'], major: true },
    { version: '162230', date: '2026-01-10', changes: ['调整经济系统', '平衡 5 个单位', '修复卡顿问题'], major: true },
    { version: '162212', date: '2025-12-05', changes: ['新增 1 个地图', '调整 3 个文明', '优化匹配系统'], major: false },
    { version: '162194', date: '2025-11-15', changes: ['平衡 4 个单位', '调整 2 个文明', '修复显示问题'], major: false },
  ];

  const civClasses = [
    { name: '进攻型', civs: ['维京人', '蒙古', '哥特', '匈奴', '条顿', '阿兹特克', '柏柏尔'], color: '#f44336' },
    { name: '经济型', civs: ['葡萄牙', '西班牙', '不列颠', '荷兰', '意大利', '威尼斯'], color: '#FF9800' },
    { name: '防守型', civs: ['拜占庭', '保加利亚', '立陶宛', '勃艮第', '斯拉夫', '高卢'], color: '#4CAF50' },
    { name: '支援型', civs: ['玛雅', '印加', '高棉', '达罗毗荼', '埃塞俄比亚', '马里'], color: '#2196F3' },
    { name: '混合型', civs: ['中国', '朝鲜', '日本', '印度', '波斯', '土耳其'], color: '#9C27B0' },
  ];

  const topCivs = arabiaOnly ? [
    { rank: 1, name: '维京人', winRate: 55.23, matches: 24567, arabiaOnly: true },
    { rank: 2, name: '拜占庭', winRate: 54.67, matches: 21345, arabiaOnly: true },
    { rank: 3, name: '条顿', winRate: 54.12, matches: 19876, arabiaOnly: true },
    { rank: 4, name: '波斯', winRate: 53.89, matches: 23245, arabiaOnly: true },
    { rank: 5, name: '蒙古', winRate: 53.45, matches: 26789, arabiaOnly: true },
  ] : [
    { rank: 1, name: '罗马人', winRate: 54.14, matches: 37193, arabiaOnly: false },
    { rank: 2, name: '保加利亚', winRate: 53.41, matches: 45468, arabiaOnly: false },
    { rank: 3, name: '维京人', winRate: 52.46, matches: 34116, arabiaOnly: false },
    { rank: 4, name: '马来人', winRate: 52.16, matches: 29920, arabiaOnly: false },
    { rank: 5, name: '吴', winRate: 52.12, matches: 14219, arabiaOnly: false },
  ];

  const winRateTrend = [
    { patch: '162194', '维京人': 51.2, '拜占庭': 50.8, '条顿': 51.0 },
    { patch: '162212', '维京人': 51.5, '拜占庭': 51.2, '条顿': 51.3 },
    { patch: '162230', '维京人': 51.8, '拜占庭': 51.5, '条顿': 51.6 },
    { patch: '162248', '维京人': 52.2, '拜占庭': 51.9, '条顿': 51.9 },
    { patch: '162286', '维京人': 52.46, '拜占庭': 53.41, '条顿': 52.46 },
  ];

  return (
    <>
      <header className="header fade-in-up">
        <h1>数据洞察</h1>
        <p className="subtitle">DAILY STATISTICS</p>
      </header>

      <main>
        {/* 阿拉伯仅切换 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏝️ 阿拉伯仅</h2>
            <span className="badge">Arabia Only</span>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
            <button
              className={`arabia-toggle ${arabiaOnly ? 'active' : ''}`}
              onClick={() => setArabiaOnly(!arabiaOnly)}
              style={{
                background: arabiaOnly ? 'rgba(212, 175, 55, 0.2)' : 'rgba(212, 175, 55, 0.1)',
                border: `1px solid rgba(212, 175, 55, ${arabiaOnly ? '0.4' : '0.2'})`,
                color: '#d4af37',
                padding: '16px 24px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
            >
              {arabiaOnly ? '返回全部地图数据' : '切换到阿拉伯仅数据'}
            </button>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ color: '#888', fontSize: '14px' }}>当前模式：</span>
              <span style={{
                background: arabiaOnly ? 'rgba(212, 175, 55, 0.2)' : 'rgba(76, 175, 80, 0.2)',
                padding: '6px 16px',
                borderRadius: '8px',
                color: arabiaOnly ? '#d4af37' : '#4CAF50',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                {arabiaOnly ? 'Arabia Only' : '全部地图'}
              </span>
            </div>
          </div>

          <div className="info-box">
            <div style={{ color: '#2196F3', fontWeight: '600', marginBottom: '8px' }}>
              💡 提示
            </div>
            <div style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>
              {arabiaOnly ? (
                <>
                  <strong>阿拉伯仅模式</strong> 显示仅在阿拉伯地图上的统计数据。
                  这有助于了解最公平的竞技环境下的文明表现，因为阿拉伯是最常使用的比赛地图。
                  通常情况下，阿拉伯仅数据更能反映玩家的真实水平。
                </>
              ) : (
                <>
                  <strong>全部地图模式</strong> 显示所有地图的统计数据，包括竞技场、巨随机、林间空地等。
                  这提供了更全面的视图，但可能会受到某些地图特性对特定文明的影响。
                  新玩家建议从阿拉伯仅数据开始学习。
                </>
              )}
            </div>
          </div>

          {arabiaOnly && (
            <div className="info-box" style={{ borderColor: 'rgba(212, 175, 55, 0.3)', background: 'rgba(212, 175, 55, 0.05)' }}>
              <div style={{ color: '#d4af37', fontWeight: '600', marginBottom: '8px' }}>
                ⚠️ 注意
              </div>
              <div style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>
                阿拉伯仅数据基于 <strong>Patch {activePatch}</strong>，总共 {topCivs.reduce((sum, civ) => sum + civ.matches, 0).toLocaleString()} 场比赛。
                排名和胜率仅反映阿拉伯地图上的表现，可能与其他地图模式下的数据有差异。
              </div>
            </div>
          )}
        </section>

        {/* 文明分类 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📊 文明分类</h2>
            <span className="badge">按游戏风格</span>
          </div>

          <p className="insights-description">
            根据文明在游戏中的表现和特点进行分类，帮助玩家更好地理解各文明的定位和优势。
            每个文明都有其独特的强项和弱项，了解分类有助于选择适合自己游戏风格的文明。
          </p>

          <div className="info-box">
            <div style={{ color: '#d4af37', fontWeight: '600', marginBottom: '8px' }}>
              📈 补丁轨迹
            </div>
            <div style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>
              连接到文明图标的透明轨迹表示文明在先前补丁中的胜率/使用率。
              沿着轨迹可以了解胜率如何随时间变化，帮助判断该文明当前是增强还是削弱状态。
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '24px' }}>
            {civClasses.map((classType) => (
              <div key={classType.name} style={{
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px',
                padding: '20px',
                border: `1px solid ${classType.color}33`,
                transition: 'all 0.3s ease',
              }}>
                <h3 style={{
                  color: classType.color,
                  fontSize: '20px',
                  marginBottom: '16px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <span style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: classType.color,
                    display: 'inline-block'
                  }}></span>
                  {classType.name}
                </h3>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {classType.civs.map((civ) => (
                    <span key={civ} style={{
                      background: `${classType.color}22`,
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: '500',
                      whiteSpace: 'nowrap'
                    }}>
                      {civ}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 排序的文明胜率 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🏆 排序的文明胜率</h2>
            <span className="badge">Top 5 | {arabiaOnly ? 'Arabia Only' : '全部地图'}</span>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p className="insights-description">
              根据当前模式显示表现最佳的文明排名。胜率基于最近的比赛数据计算，
              数据每 24 小时更新一次。
            </p>
          </div>

          <div className="table-responsive">
            <table className="civ-table">
              <thead>
                <tr>
                  <th>排名</th>
                  <th>文明</th>
                  <th>胜率</th>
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
                    <td>{civ.matches.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{
            marginTop: '20px',
            padding: '20px',
            background: 'rgba(212, 175, 55, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(212, 175, 55, 0.1)',
            textAlign: 'center'
          }}>
            <a href="/civ-stats.html" style={{
              color: '#d4af37',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '15px',
              transition: 'all 0.3s ease'
            }}>
              查看完整的{arabiaOnly ? '阿拉伯仅' : ''}文明统计 →
            </a>
          </div>
        </section>

        {/* 补丁历史 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📝 补丁历史</h2>
            <span className="badge">Patch History</span>
          </div>

          <p className="insights-description">
            查看游戏版本的历史更新记录，了解文明、单位和地图的平衡性调整。
            主要补丁通常包含重要的游戏机制改动。
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '24px' }}>
            {patchHistory.map((patch, index) => (
              <div
                key={index}
                style={{
                  background: patch.major ? 'rgba(212, 175, 55, 0.08)' : 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: `1px solid ${patch.major ? 'rgba(212, 175, 55, 0.2)' : 'rgba(212, 175, 55, 0.1)'}`,
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div>
                    <span style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#fff',
                      marginRight: '12px'
                    }}>
                      Patch {patch.version}
                    </span>
                    <span style={{
                      background: patch.major ? 'rgba(212, 175, 55, 0.2)' : 'rgba(76, 175, 80, 0.2)',
                      color: patch.major ? '#d4af37' : '#4CAF50',
                      padding: '4px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {patch.major ? '主要版本' : '次要版本'}
                    </span>
                  </div>
                  <span style={{ color: '#888', fontSize: '14px' }}>
                    {patch.date}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '16px'
                }}>
                  {patch.changes.map((change, idx) => (
                    <span key={idx} style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: '#ccc',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      whiteSpace: 'nowrap'
                    }}>
                      • {change}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 胜率趋势 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>📈 胜率趋势</h2>
            <span className="badge">Top 3 文明</span>
          </div>

          <p className="insights-description">
            查看顶级文明在最近 5 个补丁中的胜率变化趋势。
            这有助于了解平衡性调整对文明表现的影响。
          </p>

          <div style={{ marginTop: '24px', padding: '24px', background: 'rgba(0, 0, 0, 0.3)', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.1)' }}>
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ color: '#fff', fontSize: '18px', marginBottom: '24px', fontWeight: '700' }}>
                胜率趋势图（最近 5 个补丁）
              </h4>
              
              <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-end', height: '200px', position: 'relative', paddingBottom: '30px', borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
                {/* Y轴标签 */}
                <div style={{ position: 'absolute', left: '-30px', top: '0', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#888', fontSize: '12px' }}>
                  <span>55%</span>
                  <span>53%</span>
                  <span>51%</span>
                </div>

                {['维京人', '拜占庭', '条顿'].map((civName, civIndex) => (
                  <div key={civName} style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                    <span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', color: '#ccc', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' }}>
                      {civName}
                    </span>
                    {winRateTrend.map((item, index) => {
                      const height = ((item[civName] - 50) / 5) * 100;
                      return (
                        <div
                          key={index}
                          style={{
                            position: 'relative',
                            width: '40px',
                            height: `${Math.max(0, height)}%`,
                            background: civIndex === 0 ? 'rgba(244, 67, 54, 0.8)' : civIndex === 1 ? 'rgba(33, 150, 243, 0.8)' : 'rgba(156, 39, 176, 0.8)',
                            borderRadius: '4px 4px 0 0',
                            transition: 'height 0.3s ease',
                            cursor: 'pointer'
                          }}
                          title={`${item.patch}: ${civName} - ${item[civName]}%`}
                        >
                          <span style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '11px',
                            color: '#888',
                            whiteSpace: 'nowrap',
                            fontWeight: '600'
                          }}>
                            {item[civName]}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '16px' }}>
                {winRateTrend.map((item, index) => (
                  <span
                    key={index}
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      padding: '6px 16px',
                      borderRadius: '6px',
                      color: '#888',
                      fontSize: '13px'
                    }}
                  >
                    {item.patch}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                <span style={{ color: '#888', fontSize: '13px' }}>当前补丁:</span>
                <span style={{ color: '#d4af37', fontSize: '14px', fontWeight: '600' }}>Patch {activePatch}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 文明对阵热力图 */}
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🔥 文明对阵热力图</h2>
            <span className="badge">Civ vs Civ Heatmap</span>
          </div>

          <p className="insights-description">
            可视化所有文明相互对阵的胜率，帮助玩家理解文明之间的克制关系和优势匹配。
            颜色越暖（红色）表示胜率越高，颜色越冷（蓝色）表示胜率越低。
          </p>

          <div className="info-box">
            <div style={{ color: '#d4af37', fontWeight: '600', marginBottom: '8px' }}>
              📊 热力图说明
            </div>
            <div style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>
              颜色越暖（红色）表示胜率越高，颜色越冷（蓝色）表示胜率越低。横轴代表进攻方文明，
              纵轴代表防守方文明。
            </div>
          </div>

          <div style={{
            padding: '40px',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid rgba(212, 175, 55, 0.1)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔥</div>
            <p style={{ color: '#888', fontSize: '16px', marginBottom: '12px' }}>
              完整的文明对阵热力图正在开发中
            </p>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
              将提供交互式的可视化界面，允许玩家自由筛选和探索不同文明组合的对阵数据。
              敬请期待！
            </p>
            <div style={{ marginTop: '20px', padding: '12px 24px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '8px', display: 'inline-block' }}>
              <span style={{ color: '#d4af37', fontSize: '14px', fontWeight: '600' }}>
                开发进度: 30%
              </span>
            </div>
          </div>
        </section>

        <div className="update-time" style={{ marginTop: '40px' }}>
          数据最后更新: 2026-04-10 | Patch 162286 | {topCivs.reduce((sum, civ) => sum + civ.matches, 0).toLocaleString()} 场比赛
        </div>
      </main>
    </>
  );
}

export default DailyStats;
