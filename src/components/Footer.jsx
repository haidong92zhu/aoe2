import { Link } from 'react-router-dom';

function Footer() {
  const refreshData = () => {
    window.location.reload();
  };

  return (
    <footer className="footer fade-in-up" role="contentinfo">
      <p>
        数据来源: <a href="https://aoestats.io" target="_blank" rel="noopener noreferrer">aoestats.io</a> |{' '}
        <Link to="/faq">常见问题</Link> |{' '}
        <Link to="/updates">更新日志</Link> |{' '}
        <Link to="/api">API 文档</Link> |{' '}
        <button
          onClick={refreshData}
          style={{
            background: 'linear-gradient(90deg, #d4af37 0%, #f0e68c 100%)',
            border: '1px solid #d4af37',
            color: '#fff',
            padding: '4px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '13px',
            marginLeft: '10px',
            fontFamily: 'inherit',
            display: 'inline-block',
            verticalAlign: 'middle',
          }}
        >
          刷新数据
        </button>
      </p>
      <p>© Microsoft Corporation. Age of Empires II DE</p>
      <div className="update-time">
        页面生成时间: {new Date().toLocaleDateString('zh-CN')} | 1v1 Random Map
      </div>
    </footer>
  );
}

export default Footer;
