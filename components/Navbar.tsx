
import React, { useState, useEffect } from 'react';
import { Locale } from '../cms/content';

interface NavbarProps {
  content: {
    logo: string;
    logoBadge: string;
    links: { label: string; href: string }[];
    cta: string;
  };
  currentLocale: Locale;
  onToggleLanguage: () => void;
  onNavigate: (href: string) => void;
  onOpenApp: () => void;
  showLanguageToggle?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ content, currentLocale, onToggleLanguage, onNavigate, onOpenApp, showLanguageToggle = true }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'padel-gradient shadow-2xl py-8 border-b border-white/5' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <button 
          onClick={(e) => handleLinkClick(e, '#')}
          className="max-w-max flex items-center gap-2 group"
        >
          <img src="/mainLogo.png" alt="Logo" className="h-16 w-auto" />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {content.links.map((link) => (
            <button 
              key={link.label} 
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-semibold text-sm uppercase tracking-wide hover:text-lime-400 transition-colors text-slate-200"
            >
              {link.label}
            </button>
          ))}
          
          {showLanguageToggle && (
            <button 
              onClick={onToggleLanguage}
              className="px-3 py-1 rounded border border-slate-700 text-slate-400 text-xs font-bold transition-all hover:bg-white/10"
            >
              {currentLocale.toUpperCase()}
            </button>
          )}

          <button 
            onClick={() => window.open('https://app.padelscore.pro')}
            className="bg-lime-accent hover:bg-lime-400 text-slate-900 px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 shadow-md shadow-lime-500/10"
          >
            {content.cta}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          {showLanguageToggle && (
             <button 
              onClick={onToggleLanguage}
              className="px-2 py-1 rounded border border-slate-700 text-slate-400 text-[10px] font-bold"
            >
              {currentLocale.toUpperCase()}
            </button>
          )}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden padel-gradient border-b border-slate-800 absolute top-full left-0 w-full animate-in fade-in slide-in-from-top-4 duration-300 shadow-2xl">
          <div className="px-4 pt-2 pb-8 space-y-4">
            {content.links.map((link) => (
              <button 
                key={link.label} 
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block w-full text-left text-xl font-bold text-white py-4 border-b border-white/5"
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => { onOpenApp(); setIsMenuOpen(false); }}
              className="w-full bg-lime-accent text-slate-900 py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform shadow-xl mt-4"
            >
              {content.cta}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
