import React, { useState, memo, Suspense, useEffect } from 'react';
import StarryBackground from './components/StarryBackground';
import Navigation from './components/Navigation';
import OracleChat from './components/OracleChat';
import BookCover from './components/BookCover';
import MagicCursor from './components/MagicCursor';
import AudioManager from './components/AudioManager';
import CharacterQuiz from './components/CharacterQuiz';
import Orrery from './components/Orrery';
import FooterParallax from './components/FooterParallax';
import QuillScroll from './components/QuillScroll';
import LevitateButton from './components/LevitateButton';
import { Page } from './types';
import { Sparkles } from 'lucide-react';

// Lazy Load Pages for Performance
const Home = React.lazy(() => import('./pages/Home'));
const Curriculum = React.lazy(() => import('./pages/Curriculum'));
const Readings = React.lazy(() => import('./pages/Readings'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Wonders = React.lazy(() => import('./pages/Wonders'));
const Admin = React.lazy(() => import('./pages/Admin'));
const Auth = React.lazy(() => import('./pages/Auth'));

// Memoize background to prevent re-renders on page change
const MemoizedStarryBackground = memo(StarryBackground);

const LoadingFallback = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center">
    <Sparkles className="w-8 h-8 text-magical-gold animate-spin-slow mb-4" />
    <span className="font-serif text-magical-gold/50 tracking-widest text-sm animate-pulse">Summoning...</span>
  </div>
);

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  
  // Settings State
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [moonlightMode, setMoonlightMode] = useState(false);
  
  // Feature State
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [shardsCollected, setShardsCollected] = useState<string[]>([]);
  const [showShardToast, setShowShardToast] = useState(false);
  
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleBookOpen = () => {
    setIsBookOpen(true);
    setTimeout(() => setShowContent(true), 800);
  };

  const handlePageChange = (page: Page) => {
    if (page === currentPage) return;
    setIsTransitioning(true);
    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    setTimeout(() => {
        setCurrentPage(page);
        setTimeout(() => {
            setIsTransitioning(false);
        }, 100);
    }, 600);
  };

  const handleCollectShard = (id: string) => {
      if (!shardsCollected.includes(id)) {
          const newShards = [...shardsCollected, id];
          setShardsCollected(newShards);
          if (newShards.length === 3) {
              setShowShardToast(true);
              setTimeout(() => setShowShardToast(false), 5000);
          }
      }
  };

  // Dynamic Selection Colors based on Page
  const getSelectionClass = () => {
    switch(currentPage) {
      case Page.CURRICULUM: return 'selection:bg-magical-gold/40 selection:text-magical-950';
      case Page.READINGS: return 'selection:bg-magical-rose/30 selection:text-white';
      case Page.ABOUT: return 'selection:bg-magical-silver/30 selection:text-white';
      case Page.WONDERS: return 'selection:bg-wood-light/40 selection:text-parchment';
      default: return 'selection:bg-magical-gold/30 selection:text-white';
    }
  };

  const commonProps = {
      setPage: handlePageChange,
      onCollectShard: handleCollectShard,
      openQuiz: () => setIsQuizOpen(true)
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME: return <Home {...commonProps} />;
      case Page.CURRICULUM: return <Curriculum onCollectShard={handleCollectShard} onAuthRequest={() => handlePageChange(Page.AUTH)} />;
      case Page.READINGS: return <Readings onCollectShard={handleCollectShard} />;
      case Page.ABOUT: return <About onCollectShard={handleCollectShard} />;
      case Page.CONTACT: return <Contact />;
      case Page.WONDERS: return <Wonders />;
      case Page.ADMIN: return <Admin />;
      case Page.AUTH: return <Auth setPage={handlePageChange} />;
      default: return <Home {...commonProps} />;
    }
  };

  return (
    <>
      {/* Global Infrastructure */}
      <AudioManager enabled={audioEnabled} moonlightMode={moonlightMode} />
      <MagicCursor />

      {/* Main App Container */}
      <div className={`
          relative min-h-screen font-sans overflow-hidden transition-colors duration-1000
          ${accessibilityMode ? 'accessibility-mode grayscale contrast-125' : 'text-slate-200'}
          ${moonlightMode ? 'moonlight' : ''}
          ${getSelectionClass()}
      `}>
        
        {!isBookOpen && <BookCover onOpen={handleBookOpen} />}

        <div className={`transition-opacity duration-[2000ms] ${showContent ? 'opacity-100' : 'opacity-0'} ${!isBookOpen ? 'h-0 overflow-hidden' : 'h-auto'}`}>
          {!accessibilityMode && <MemoizedStarryBackground />}
          
          <Navigation 
              currentPage={currentPage} 
              setPage={handlePageChange} 
              audioEnabled={audioEnabled}
              setAudioEnabled={setAudioEnabled}
              accessibilityMode={accessibilityMode}
              setAccessibilityMode={setAccessibilityMode}
              moonlightMode={moonlightMode}
              setMoonlightMode={setMoonlightMode}
          />

          {/* Progress & Back to Top */}
          <QuillScroll />
          <LevitateButton />
          
          <main className={`relative z-10 pb-20 transition-all duration-700 ease-in-out ${isTransitioning ? 'opacity-0 blur-sm scale-95' : 'opacity-100 blur-0 scale-100'}`}>
            <Suspense fallback={<LoadingFallback />}>
               {renderPage()}
            </Suspense>
          </main>
          
          {/* Fog Overlay - Transition Screen */}
          <div className={`fixed inset-0 z-30 bg-magical-950/20 backdrop-blur-xl pointer-events-none transition-opacity duration-700 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`}></div>

          {/* Context Aware Oracle */}
          <OracleChat currentPage={currentPage} />
          
          <CharacterQuiz isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />

          {/* Shard Toast */}
          {showShardToast && (
              <div className="fixed top-24 right-6 z-50 bg-magical-900 border border-magical-gold p-6 rounded shadow-[0_0_30px_gold] animate-float">
                  <h3 className="font-serif text-magical-gold text-xl mb-2">Constellation Complete!</h3>
                  <p className="font-sans text-white text-sm">You have gathered all the shards of wisdom. Use code <span className="font-bold text-magical-gold">STARLIGHT20</span> for 20% off a reading.</p>
              </div>
          )}

          {/* Footer Landscape Parallax */}
          <FooterParallax />

          <footer className="relative z-10 py-8 bg-magical-950 border-t border-magical-gold/10 text-center">
             {/* Footer Fog Effect */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-magical-950 via-magical-950/80 to-transparent pointer-events-none z-0"></div>
            
            <div className="relative z-10">
                <Orrery />
                <p className="font-serif text-magical-silver text-sm mt-4">
                &copy; {new Date().getFullYear()} Speare and Star. Seek Wonder and Wisdom Follows.
                </p>
                <div className="flex justify-center gap-4 mt-4">
                    <button onClick={() => handlePageChange(Page.ADMIN)} className="text-[10px] text-magical-900 hover:text-magical-gold/30 transition-colors uppercase tracking-widest">
                        Staff Login
                    </button>
                    <button onClick={() => handlePageChange(Page.AUTH)} className="text-[10px] text-magical-900 hover:text-magical-gold/30 transition-colors uppercase tracking-widest">
                        Student Login
                    </button>
                </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;