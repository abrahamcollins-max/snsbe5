import React, { useEffect, useState } from 'react';
import { NavItem, Page } from '../types';
import { Star, Volume2, VolumeX, Eye, Glasses, Moon, Sun, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  audioEnabled: boolean;
  setAudioEnabled: (v: boolean) => void;
  accessibilityMode: boolean;
  setAccessibilityMode: (v: boolean) => void;
  moonlightMode: boolean;
  setMoonlightMode: (v: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
    currentPage, setPage, audioEnabled, setAudioEnabled, 
    accessibilityMode, setAccessibilityMode,
    moonlightMode, setMoonlightMode
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Auth check - safely handle response
    supabase.auth.getSession().then(({ data }) => setSession(data?.session ?? null));
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));

    return () => {
        window.removeEventListener('scroll', handleScroll);
        subscription.unsubscribe();
    };
  }, []);

  const navItems: NavItem[] = [
    { label: 'Home', path: Page.HOME },
    { label: 'Curriculum', path: Page.CURRICULUM },
    { label: 'Readings', path: Page.READINGS },
    { label: 'Wonders', path: Page.WONDERS },
    { label: 'About', path: Page.ABOUT },
    { label: 'Contact', path: Page.CONTACT },
  ];

  const handleNav = (page: Page) => {
    setPage(page);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-40 top-0 left-0 border-b transition-all duration-700 ${
        isScrolled 
            ? 'bg-magical-900/80 backdrop-blur-md border-magical-gold/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)]' 
            : 'bg-transparent border-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <div 
            className="flex-shrink-0 cursor-pointer flex items-center gap-3 group" 
            onClick={() => handleNav(Page.HOME)}
          >
             <div className="relative">
                <Star className="w-8 h-8 text-magical-gold fill-magical-gold/20 group-hover:rotate-180 transition-transform duration-700" />
                <div className="absolute inset-0 bg-magical-gold blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
             </div>
             <div className="flex flex-col">
                <span className="font-serif text-xl tracking-widest text-white">SPEARE <span className="text-magical-gold">&</span> STAR</span>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-magical-silver">Mystery Homeschool Curriculum</span>
             </div>
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-4 mr-8 ml-auto">
             <button onClick={() => setAudioEnabled(!audioEnabled)} className="text-magical-gold/50 hover:text-magical-gold transition-colors" title="Toggle Ambience">
                {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
             </button>
             <button onClick={() => setMoonlightMode(!moonlightMode)} className={`transition-colors ${moonlightMode ? 'text-magical-silver' : 'text-magical-gold/50 hover:text-magical-gold'}`} title="Moonlight Mode">
                {moonlightMode ? <Moon size={18} /> : <Sun size={18} />}
             </button>
             <button onClick={() => setAccessibilityMode(!accessibilityMode)} className={`transition-colors ${accessibilityMode ? 'text-magical-gold' : 'text-magical-gold/50 hover:text-magical-gold'}`} title="Scholar's Spectacles (High Contrast)">
                {accessibilityMode ? <Glasses size={18} /> : <Eye size={18} />}
             </button>
             <div className="w-px h-6 bg-magical-gold/20 mx-2"></div>
             <button 
                onClick={() => handleNav(Page.AUTH)} 
                className={`transition-colors flex items-center gap-2 text-xs font-serif tracking-widest uppercase ${currentPage === Page.AUTH ? 'text-magical-gold' : 'text-magical-gold/50 hover:text-magical-gold'}`}
             >
                <User size={16} />
                {session ? 'Profile' : 'Log In'}
             </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-baseline space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path as Page)}
                  className={`group relative px-3 py-2 rounded-md text-sm font-serif tracking-wide transition-all duration-300 ${
                    currentPage === item.path
                      ? 'text-magical-gold scale-105'
                      : 'text-magical-lavender hover:text-white hover:scale-105'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {/* Constellation Lines */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                     <div className="absolute -top-2 left-1/2 w-1 h-1 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
                     <div className="absolute -bottom-2 left-1/2 w-1 h-1 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
                     <svg className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)]" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(255,215,0,0.3)" strokeWidth="1" />
                     </svg>
                  </div>
                   {currentPage === item.path && (
                      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-magical-gold shadow-[0_0_8px_gold]"></div>
                   )}
                </button>
              ))}
            </div>
          </div>

          {/* Wax Seal Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-4">
             {/* Mobile Controls */}
             <button onClick={() => setAudioEnabled(!audioEnabled)} className="text-magical-gold/50">
                {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
             </button>
             <button onClick={() => setMoonlightMode(!moonlightMode)} className="text-magical-gold/50">
                {moonlightMode ? <Moon size={18} /> : <Sun size={18} />}
             </button>
             
             {/* The Seal */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-12 h-12 flex items-center justify-center group focus:outline-none"
            >
              <div className={`
                 absolute inset-0 bg-red-900 rounded-full shadow-lg border-2 border-red-950
                 flex items-center justify-center overflow-hidden transition-all duration-300
                 ${isOpen ? 'scale-110 rotate-12' : 'scale-100 rotate-0'}
              `}>
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
                  {/* Cracks appear when open */}
                  <div className={`absolute inset-0 border-t-2 border-l-2 border-black/20 opacity-0 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}></div>
                  <span className="font-serif font-bold text-red-950 text-xs tracking-widest">MENU</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-magical-900/95 border-b border-magical-gold/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path as Page)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium font-serif ${
                  currentPage === item.path
                    ? 'text-magical-gold bg-magical-800'
                    : 'text-magical-lavender hover:text-white hover:bg-magical-800'
                }`}
              >
                {item.label}
              </button>
            ))}
             <button
                onClick={() => handleNav(Page.AUTH)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium font-serif ${
                  currentPage === Page.AUTH
                    ? 'text-magical-gold bg-magical-800'
                    : 'text-magical-lavender hover:text-white hover:bg-magical-800'
                }`}
              >
                {session ? 'My Profile' : 'Log In / Sign Up'}
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;