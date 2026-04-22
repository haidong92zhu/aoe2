function Faq() {
  const faqs = [
    {
      question: '这些统计数据多久更新一次？',
      answer: '统计数据每日更新一次。最后更新：12小时前。'
    },
    {
      question: '最新补丁是什么？',
      answer: '最新补丁是 Patch 162286（Red Bull Londinium），于 2025 年 12 月 2 日发布。查看补丁说明。该补丁的统计数据已上线。'
    },
    {
      question: '最高评分范围内的数据为什么看起来很奇怪？',
      answer: '最高评分的比赛数量极少，因为这些比赛仅占前 1%。这会导致更宽的置信区间和许多异常数据，尤其是在文明对战对阵中，往往只有一两场比赛。'
    },
    {
      question: '评分分段是如何决定的？',
      answer: '截至 2023 年 4 月 1 日，共有 130 万场比赛可用，对于每个排行榜，比赛被分为五组：四个偶数的四分位数，第五组被指定为"职业"组。划分基于平均比赛评分：0-25%、25-50%、50-75%、75-100% 和 99-100%。评分分段使用每组中的最低和最高评分形成。这使得除了"职业"组外，每个分段都有大致相同数量的比赛。这些分段可能会随时间调整。'
    },
    {
      question: '这些数据从哪里来？',
      answer: '数据由 relic 社区端点提供。这些端点的文档可以在 librematch 找到。如果您有兴趣自己查看数据，您可能对我每周的数据库转储感兴趣。请查看下一个 FAQ。'
    },
    {
      question: '给我数据！',
      answer: '好的！😄 我已经把所有数据转储到 parquet 文件中，您可以下载，在这里阅读更多相关信息。'
    },
    {
      question: '"CO" 是什么意思？',
      answer: '仅限手柄（Controller-only）。'
    },
    {
      question: '持续时间是游戏时间还是真实时间？',
      answer: '所有持续时间和游戏长度都是游戏内时间。'
    },
    {
      question: '比赛需要满足什么条件才能被包含在统计中？',
      answer: '要被包含在统计中，比赛必须：\n- 至少持续 5 分钟\n- 少于 180 分钟（3 小时）\n- 是排名赛\n- 不是镜像比赛（1v1 中双方使用相同文明，或团队游戏中所有玩家使用相同文明）\n- 不是断线比赛\n- 不包含"专精玩家"（一个玩了超过 100 场比赛且有 80% 或更多比赛使用同一个文明的玩家）'
    },
    {
      question: '到处都有的 ± 值是什么意思？',
      answer: '您可能在问这些：51.00%±0.50。这些值表示平均（均值）胜率和 95% 置信区间。在这个例子中，胜率是 51%，置信区间是 0.05%。这提供了 50.5% 到 51.5% 的 95% 置信范围。您可以在这篇精彩文章中了解更多关于游戏背景下的置信区间。'
    }
  ];

  const patches = [
    {
      version: 'Patch 111772',
      date: '2024-05-01',
      name: 'Heavy scorpions and elephants',
      changes: []
    },
    {
      version: 'Patch 107882',
      date: '2024-03-14',
      name: 'Victors and Vanquished DLC',
      changes: []
    },
    {
      version: 'Patch 104954',
      date: '2024-02-22',
      name: 'Regrouping and pathing fixes',
      changes: []
    },
    {
      version: 'Patch 99311',
      date: '2023-12-11',
      name: 'Devotion tech added',
      changes: []
    },
    {
      version: 'Patch 95810',
      date: '2023-10-31',
      name: 'Mountain Royals DLC',
      changes: []
    },
    {
      version: 'Patch 93001',
      date: '2023-09-06',
      name: 'Hussite Wagon updates',
      changes: []
    },
    {
      version: 'Patch 87863',
      date: '2023-06-27',
      name: 'Romans added to ranked',
      changes: []
    },
    {
      version: 'Patch 83607',
      date: '2023-05-16',
      name: 'Return of Rome DLC',
      changes: []
    },
    {
      version: 'Patch 81058',
      date: '2023-04-11',
      name: "April '23 giant balance changes",
      changes: []
    },
    {
      version: 'Patch 78174',
      date: '2023-03-07',
      name: 'Poles and Hindustanis balance changes',
      changes: []
    },
    {
      version: 'Patch 73855',
      date: '2022-12-07',
      name: 'Poles, Hindustanis, and Gurajaras balance changes',
      changes: []
    },
    {
      version: 'Patch 66692',
      date: '2022-08-29',
      name: 'Arbalest changes, civ balance changes',
      changes: []
    }
  ];

  return (
    <>
      <header className="header fade-in-up">
        <h1>常见问题</h1>
        <p className="subtitle">FREQUENTLY ASKED QUESTIONS</p>
      </header>

      <main>
        <section className="section fade-in-up">
          <div className="section-header">
            <h2>❓ 常见问题</h2>
            <span className="badge">FAQ</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, index) => (
              <div key={index} className="card" style={{ padding: '24px' }}>
                <h3 style={{
                  color: '#d4af37', fontSize: '18px', fontWeight: 700,
                  marginBottom: '12px', marginTop: 0
                }}>
                  {faq.question}
                </h3>
                <p style={{ color: '#ccc', lineHeight: '1.8', margin: 0 }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '24px', textAlign: 'center' }}>
            <p style={{ color: '#888', marginBottom: '12px' }}>
              还有其他问题？
            </p>
            <a
              href="https://aoestats.io"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              访问官方网站
            </a>
          </div>
        </section>

        <section className="section fade-in-up">
          <div className="section-header">
            <h2>🔄 补丁历史</h2>
            <span className="badge">Patch Notes</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {patches.map((patch, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{
                    color: '#d4af37', fontSize: '20px', fontWeight: 700,
                    margin: 0
                  }}>
                    {patch.version}
                  </h3>
                  <span style={{
                    background: 'rgba(212,175,55,0.1)',
                    color: '#d4af37', padding: '4px 12px', borderRadius: '20px',
                    fontSize: '12px', fontWeight: 600
                  }}>
                    {patch.date}
                  </span>
                </div>
                <p style={{
                  color: '#ccc', lineHeight: '1.8', margin: 0,
                  fontStyle: 'italic'
                }}>
                  {patch.name}
                </p>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '24px', textAlign: 'center' }}>
            <p style={{ color: '#888', marginBottom: '12px' }}>
              想要查看完整补丁说明？
            </p>
            <a
              href="https://www.ageofempires.com/news/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              查看官方更新日志
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default Faq;
