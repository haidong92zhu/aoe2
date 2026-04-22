import { useEffect, useState } from 'react';

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 创建一个虚拟触发元素，位置在 300px 处
    const sentinel = document.createElement('div');
    sentinel.style.position = 'absolute';
    sentinel.style.top = '300px';
    sentinel.style.left = '0';
    sentinel.style.width = '1px';
    sentinel.style.height = '1px';
    sentinel.style.visibility = 'hidden';
    sentinel.style.pointerEvents = 'none';
    document.body.appendChild(sentinel);

    // 使用 Intersection Observer 监听虚拟元素
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // 当虚拟元素离开视口（滚动超过 300px），显示按钮
          if (!entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        });
      },
      {
        rootMargin: '0px 0px 0px 0px',
        threshold: 0,
      }
    );

    observer.observe(sentinel);

    // 清理
    return () => {
      observer.disconnect();
      document.body.removeChild(sentinel);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      className={`back-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      title="返回顶部"
    >
      ↑
    </button>
  );
}

export default BackToTop;
