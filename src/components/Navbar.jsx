import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navLinks = [
    { path: '/leaderboard', labelKey: 'nav.leaderboard' },
    { path: '/player', labelKey: 'nav.player' },
    { path: '/civ-stats', labelKey: 'nav.civs' },
    { path: '/maps', labelKey: 'nav.maps' },
    { path: '/daily-stats', labelKey: 'nav.stats' },
    { path: '/tournaments', labelKey: 'nav.tournaments' },
    { path: '/api', labelKey: 'nav.api' },
    { path: '/faq', labelKey: 'nav.faq' },
    { path: '/updates', labelKey: 'nav.updates' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="主导航">
      <div className="navbar-brand">
        <h1>{t('home.title')}</h1>
        <span>{t('home.subtitle')}</span>
      </div>
      
      {/* 语言切换器 */}
      <div className="navbar-controls">
        <LanguageSwitcher />
      </div>
      
      {/* 汉堡菜单按钮 - 移动端显示 */}
      <button
        className="mobile-menu-toggle"
        onClick={toggleMobileMenu}
        aria-label="切换导航菜单"
        aria-expanded={isMobileMenuOpen}
      >
        <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
      </button>

      {/* 桌面端导航链接 */}
      <div className="nav-links desktop-nav">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={location.pathname === link.path ? 'active' : ''}
            aria-current={location.pathname === link.path ? 'page' : undefined}
          >
            {t(link.labelKey)}
          </Link>
        ))}
      </div>

      {/* 移动端导航菜单 */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-overlay" onClick={closeMobileMenu}>
          <div className="mobile-nav-menu" onClick={(e) => e.stopPropagation()}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={location.pathname === link.path ? 'page' : undefined}
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
