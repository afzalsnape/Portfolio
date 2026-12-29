import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onInquireClick: () => void;
}

const NAV_LINKS = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Craft', href: '#craft' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#inquire' },
];

export function Header({ onInquireClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onInquireClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F6F7F9]/92 backdrop-blur-lg border-[#DFE3EA]'
          : 'bg-[#F6F7F9] border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 md:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          className="font-display text-[19px] font-bold tracking-[-0.03em] text-[#11151C] whitespace-nowrap shrink-0 hover:text-[#1E40AF] transition-colors"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Four concise single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#4A5363]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#11151C] transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#1E40AF] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onInquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-white bg-[#11151C] rounded-lg hover:bg-[#1E40AF] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Hire / Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DFE3EA] bg-white text-[#11151C] hover:bg-[#ECEDF1] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[#DFE3EA] bg-white px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-medium text-[#11151C] border-b border-[#ECEDF1] hover:text-[#1E40AF] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-4 w-full py-3 px-4 text-[14px] font-semibold text-white bg-[#11151C] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer min-h-[44px]"
            >
              Hire / Inquire
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
