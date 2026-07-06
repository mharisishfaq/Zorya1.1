import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import CosmicLab from './pages/CosmicLab';
import Preloader from './components/Preloader';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'lab'>('home');
  const [gemFilter, setGemFilter] = useState<'all' | 'cut' | 'raw'>('all');
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [mainContentVisible, setMainContentVisible] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-[#FAFAFA] overflow-x-hidden font-sans">
      {/* Premium preloader animation overlay */}
      {preloaderActive && (
        <Preloader 
          onComplete={() => setPreloaderActive(false)} 
          onHandoffStart={() => setMainContentVisible(true)}
        />
      )}

      {/* Main content wrapper with smooth fade-in when preloader finishes */}
      <div 
        className={`transition-opacity duration-1000 ease-out ${
          mainContentVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Global Navbar */}
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          gemFilter={gemFilter}
          setGemFilter={setGemFilter}
        />

        {/* Page Routing Container */}
        <main className="w-full [&_h2]:mb-12 md:[&_h2]:mb-20 [&_h3]:mb-8 md:[&_h3]:mb-12">
          {currentPage === 'home' && (
            <Home gemFilter={gemFilter} setGemFilter={setGemFilter} />
          )}
          {currentPage === 'about' && <About />}
          {currentPage === 'lab' && <CosmicLab />}
        </main>

        {/* Hard global bottom spacer to ensure comfortable scrolling on all views */}
        <div className="w-full h-32 md:h-48 shrink-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
