import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import './App.css';

// Lazy load route components for better performance
const Home = lazy(() => import('./pages/Home'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Player = lazy(() => import('./pages/Player'));
const CivStats = lazy(() => import('./pages/CivStats'));
const Maps = lazy(() => import('./pages/Maps'));
const DailyStats = lazy(() => import('./pages/DailyStats'));
const Tournaments = lazy(() => import('./pages/Tournaments'));
const Api = lazy(() => import('./pages/Api'));
const Faq = lazy(() => import('./pages/Faq'));
const Updates = lazy(() => import('./pages/Updates'));

// Loading component for Suspense fallback
function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>加载中...</p>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/player" element={<Player />} />
              <Route path="/civ-stats" element={<CivStats />} />
              <Route path="/maps" element={<Maps />} />
              <Route path="/daily-stats" element={<DailyStats />} />
              <Route path="/tournaments" element={<Tournaments />} />
              <Route path="/api" element={<Api />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/updates" element={<Updates />} />
            </Routes>
          </Suspense>
          <Footer />
          <BackToTop />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
