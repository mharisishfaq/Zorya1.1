import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'about' | 'lab';
  setCurrentPage: (page: 'home' | 'about' | 'lab') => void;
  gemFilter: 'all' | 'cut' | 'raw';
  setGemFilter: (filter: 'all' | 'cut' | 'raw') => void;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  gemFilter,
  setGemFilter,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateToHomeAndScroll = (targetId?: string) => {
    setCurrentPage('home');
    setGemFilter('all');
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      // Otherwise scroll snap-container to top
      const container = document.querySelector('.snap-container');
      if (container) {
        container.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full h-32 z-50 px-8 md:px-16 lg:px-28 xl:px-36 bg-transparent border-none pointer-events-auto flex items-center justify-center">
        <div className="max-w-7xl w-full flex justify-between items-center relative">
          
          {/* Navigation Links - Left (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => navigateToHomeAndScroll()}
              className={`hover:text-gold transition-colors duration-300 cursor-pointer text-sm tracking-widest uppercase font-medium pb-1 ${
                currentPage === 'home' && gemFilter === 'all'
                  ? 'text-gold border-b border-gold font-semibold'
                  : 'text-white/60'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateToHomeAndScroll('specimen-gallery')}
              className="hover:text-gold transition-colors duration-300 cursor-pointer text-sm tracking-widest uppercase font-medium pb-1 text-white/60"
            >
              What We Offer
            </button>
          </nav>

          {/* Brand Logo - Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <button
              onClick={() => navigateToHomeAndScroll()}
              className="flex flex-col items-center justify-center group cursor-pointer"
            >
              <img
                src="/assets/logo/zorya-logo.png"
                alt="Zoraya Gems Logo"
                className="h-12 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                     const fallback = parent.querySelector('.logo-fallback');
                     if (fallback) fallback.classList.remove('hidden');
                  }
                }}
              />
              <span className="logo-fallback hidden font-serif text-2xl font-bold uppercase tracking-[6px] text-[#FAFAFA] group-hover:text-gold transition-colors duration-300">
                ZORAYA
              </span>
            </button>
          </div>

          {/* Action Links - Right (Desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => {
                setCurrentPage('about');
                setGemFilter('all');
              }}
              className={`hover:text-gold transition-colors duration-300 cursor-pointer text-sm tracking-widest uppercase font-medium pb-1 ${
                currentPage === 'about'
                  ? 'text-gold border-b border-gold font-semibold'
                  : 'text-white/60'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => {
                setCurrentPage('lab');
                setGemFilter('all');
              }}
              className={`hover:text-gold transition-colors duration-300 cursor-pointer text-sm tracking-widest uppercase font-medium pb-1 ${
                currentPage === 'lab'
                  ? 'text-gold border-b border-gold font-semibold'
                  : 'text-white/60'
              }`}
            >
              Cosmic Bonus (Lab)
            </button>
            <a
              href="#inquire"
              className="px-6 py-2.5 rounded-full border border-gold/30 bg-transparent text-[10px] font-bold uppercase tracking-[2px] text-gold hover:bg-gold hover:text-black transition-all duration-300 pointer-events-auto"
            >
              Inquire
            </a>
          </div>

          {/* Mobile Menu Button - Toggle Mobile Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white/80 hover:text-gold transition-colors p-2 z-50 cursor-pointer absolute right-2 md:right-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 text-center pointer-events-auto lg:hidden animate-fade-in">
          <button
            onClick={() => navigateToHomeAndScroll()}
            className={`text-xl tracking-widest uppercase font-medium hover:text-gold transition-colors ${
              currentPage === 'home' && gemFilter === 'all' ? 'text-gold font-semibold' : 'text-white/60'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateToHomeAndScroll('specimen-gallery')}
            className="text-xl tracking-widest uppercase font-medium text-white/60 hover:text-gold transition-colors"
          >
            What We Offer
          </button>
          <button
            onClick={() => {
              setCurrentPage('about');
              setGemFilter('all');
              setMobileMenuOpen(false);
            }}
            className={`text-xl tracking-widest uppercase font-medium hover:text-gold transition-colors ${
              currentPage === 'about' ? 'text-gold font-semibold' : 'text-white/60'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => {
              setCurrentPage('lab');
              setGemFilter('all');
              setMobileMenuOpen(false);
            }}
            className={`text-xl tracking-widest uppercase font-medium hover:text-gold transition-colors ${
              currentPage === 'lab' ? 'text-gold font-semibold' : 'text-white/60'
            }`}
          >
            Cosmic Bonus (Lab)
          </button>
          <a
            href="#inquire"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 px-8 py-3 rounded-full border border-gold text-gold text-xs font-bold uppercase tracking-[2px] hover:bg-gold hover:text-black transition-all duration-300"
          >
            Inquire
          </a>
        </div>
      )}
    </>
  );
}
