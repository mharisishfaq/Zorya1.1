interface HeaderProps {
  onOpenLab: () => void;
}

export default function Header({ onOpenLab }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full h-32 z-50 px-6 md:px-12 lg:px-24 bg-transparent border-none pointer-events-auto flex items-center justify-center">
      <div className="max-w-7xl w-full flex justify-between items-center relative">
        {/* Navigation Links - Left */}
        <nav className="flex items-center gap-8 text-[11px] font-medium uppercase tracking-[3px] text-[#FAFAFA80]">
          <a href="#collections" className="hover:text-[#FAFAFA] transition-colors duration-300">
            Collections
          </a>
          <a href="#heritage" className="hover:text-[#FAFAFA] transition-colors duration-300">
            Heritage
          </a>
          <button 
            onClick={onOpenLab}
            className="hover:text-[#D4AF37] text-left uppercase tracking-[3px] transition-colors duration-300 cursor-pointer"
          >
            Bespoke Lab
          </button>
        </nav>

        {/* Brand Logo - Center */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <a href="/" className="flex flex-col items-center justify-center group">
            <img
              src="/assets/logo/LOGO (2).png"
              alt="Zorya Logo"
              className="h-9 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              onError={(e) => {
                // Fallback if the image doesn't exist
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  const fallback = parent.querySelector('.logo-fallback');
                  if (fallback) fallback.classList.remove('hidden');
                }
              }}
            />
            {/* High-end Serif Text Fallback */}
            <span className="logo-fallback hidden font-serif text-2xl font-bold uppercase tracking-[6px] text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors duration-300">
              ZORYA
            </span>
          </a>
        </div>

        {/* Action Button - Right */}
        <div className="flex items-center">
          <a
            href="#inquire"
            className="px-6 py-2 rounded-full border border-[#D4AF3740] bg-transparent text-[10px] font-bold uppercase tracking-[2px] text-[#D4AF37] hover:bg-[#D4AF3710] hover:border-[#D4AF37] transition-all duration-300"
          >
            Inquire
          </a>
        </div>
      </div>
    </header>
  );
}
