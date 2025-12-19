import React, { useState } from 'react';
import { Star, Key, Sparkles } from 'lucide-react';

interface BookCoverProps {
  onOpen: () => void;
}

const BookCover: React.FC<BookCoverProps> = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Trigger parent callback after animation sequence
    // Book opens (1.5s) -> Fades out (1s starts at 1.5s)
    setTimeout(() => {
      onOpen();
    }, 2500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleOpen();
    }
  };

  return (
    <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#050314] transition-opacity duration-1000 delay-[1500ms] ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div 
        className="perspective-2000 relative group cursor-pointer focus:outline-none" 
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label="Open the Book of Speare and Star"
      >
        {/* Book Container - Rotates and Zooms on Open */}
        <div className={`
            relative w-[340px] h-[500px] md:w-[420px] md:h-[620px] 
            preserve-3d transition-transform duration-[2000ms] cubic-bezier(0.25, 1, 0.5, 1)
            ${isOpen ? '[transform:translateX(20%)_translateZ(50px)_rotateY(-20deg)_scale(1.05)]' : '[transform:rotateY(0deg)_rotateX(0deg)] group-hover:[transform:rotateY(-5deg)_rotateX(5deg)]'}
        `}>
          
          {/* Back Cover (Static Base) */}
          <div className="absolute inset-0 bg-[#0c0a1a] rounded-r-lg rounded-l-md border-l-[4px] border-[#050308] shadow-[50px_50px_100px_rgba(0,0,0,0.8)] [transform:translateZ(-16px)]"></div>

          {/* Paper Block (Side view of pages) */}
          <div className="absolute top-3 bottom-3 right-2 w-[36px] bg-[linear-gradient(to_right,#d4c5a0,#f0e6d2,#d4c5a0)] transform [transform:rotateY(90deg)] origin-right translate-x-[-34px] border-l border-black/10"></div>

          {/* Silk Bookmark Ribbon */}
          <div 
            className={`absolute -top-2 left-12 w-6 h-[550px] bg-red-900 shadow-md origin-top z-50 transition-transform duration-[1500ms] ease-in-out ${isOpen ? 'rotate-1' : 'rotate-0'}`}
            style={{ 
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 90%, 0 100%)',
                transform: isOpen ? 'translateZ(5px) rotate(-2deg)' : 'translateZ(1px)'
            }}
          ></div>

          {/* Fanning Pages - High Fidelity with Curling Effect */}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((page, i) => (
             <div 
               key={i}
               className="absolute inset-y-4 right-3 w-[93%] origin-left backface-hidden overflow-hidden flex flex-col p-8 border-l border-black/5 bg-[#fdfbf7] rounded-r-md"
               style={{
                 zIndex: 5 + i,
                 // Subtle gradient for paper texture and depth
                 background: 'linear-gradient(90deg, #e3d5b3 0%, #fffbf0 5%, #fffbf0 95%, #dcd0b0 100%)', 
                 transform: isOpen 
                   ? `rotateY(-${178 - (i * 2)}deg) translateZ(${i * 0.2}px)` // Staggered fanning
                   : `translateZ(-${i * 0.5}px)`, 
                 transition: `transform ${1200 + (i * 150)}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
                 boxShadow: isOpen 
                    ? 'inset 2px 0 10px rgba(0,0,0,0.05)' // Subtle inner shadow when open
                    : '1px 0 2px rgba(0,0,0,0.2)' // Stack shadow when closed
               }}
             >
                {/* Content on the final page */}
                {i === 7 && (
                   <div 
                        className="w-full h-full transition-opacity duration-1000 delay-1000 flex flex-col items-center justify-center text-center"
                        style={{ opacity: isOpen ? 0.8 : 0 }}
                    >
                        <div className="w-16 h-16 mb-6 opacity-60">
                            <Sparkles className="w-full h-full text-wood-dark" strokeWidth={1} />
                        </div>
                        <div className="w-full font-serif text-3xl text-wood-dark mb-4">Act I</div>
                        <div className="w-12 h-px bg-wood-dark/30 mb-6"></div>
                        <p className="font-script text-2xl leading-relaxed text-wood-dark/80 max-w-[80%]">
                            "There are more things in heaven and earth, Horatio, Than are dreamt of in your philosophy..."
                        </p>
                    </div>
                )}
                
                {/* Dynamic Shadow Overlay based on angle/position */}
                <div 
                    className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none transition-opacity duration-1000"
                    style={{ opacity: isOpen ? 0 : (1 - i/8) * 0.5 }}
                ></div>
             </div>
          ))}

          {/* FRONT COVER */}
          <div 
            className={`
                absolute inset-0 preserve-3d origin-left z-[60]
                transition-transform duration-[1800ms] cubic-bezier(0.25, 1, 0.5, 1)
                ${isOpen ? '[transform:rotateY(-180deg)]' : 'group-hover:[transform:rotateY(-8deg)]'}
            `}
          >
            
            {/* Front Face: Celestial Leather */}
            <div className="absolute inset-0 bg-[#0f0c20] rounded-r-lg rounded-l-sm border-l-[6px] border-[#080612] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] backface-hidden overflow-hidden">
                {/* Textures */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-80 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-magical-800/20 opacity-60"></div>

                {/* Corner Protectors */}
                <div className="absolute top-0 right-0 w-20 h-20 border-t-[2px] border-magical-gold rounded-tr-lg opacity-80">
                     <div className="absolute top-2 right-2 w-2 h-2 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-[2px] border-magical-gold rounded-br-lg opacity-80">
                    <div className="absolute bottom-2 right-2 w-2 h-2 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
                </div>

                {/* Spine Ridges */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white/5 to-transparent"></div>
                <div className="absolute left-0 top-16 w-8 h-[2px] bg-black/40 shadow-[0_1px_0_rgba(255,255,255,0.05)]"></div>
                <div className="absolute left-0 bottom-16 w-8 h-[2px] bg-black/40 shadow-[0_1px_0_rgba(255,255,255,0.05)]"></div>

                {/* Center Artwork */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                     {/* Constellation Frame */}
                     <div className="relative w-64 h-64 border border-magical-gold/30 rounded-full flex items-center justify-center mb-8">
                        <div className="absolute inset-0 border border-magical-gold/10 rounded-full scale-110"></div>
                        <div className="absolute inset-0 animate-[spin_60s_linear_infinite] opacity-30">
                            <Star className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-2 h-2 text-magical-gold" />
                            <Star className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-2 h-2 text-magical-gold" />
                            <Star className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 w-2 h-2 text-magical-gold" />
                            <Star className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 w-2 h-2 text-magical-gold" />
                        </div>

                        {/* Main Title Block */}
                        <div className="text-center transform transition-transform duration-700 group-hover:scale-105">
                            <h1 className="font-serif text-5xl text-transparent bg-clip-text bg-gradient-to-br from-[#ffd700] via-[#cfb53b] to-[#8a6e2f] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-widest leading-tight">
                                SPEARE
                            </h1>
                            <div className="flex items-center justify-center gap-4 my-2">
                                <div className="h-px w-8 bg-magical-gold/60"></div>
                                <span className="font-script text-3xl text-magical-silver">&</span>
                                <div className="h-px w-8 bg-magical-gold/60"></div>
                            </div>
                            <h1 className="font-serif text-5xl text-transparent bg-clip-text bg-gradient-to-br from-[#ffd700] via-[#cfb53b] to-[#8a6e2f] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-widest leading-tight">
                                STAR
                            </h1>
                        </div>
                     </div>
                     
                     <div className="text-center opacity-80">
                         <p className="font-serif text-[0.65rem] text-magical-gold uppercase tracking-[0.4em] mb-1">Vol. I</p>
                         <p className="font-serif text-[0.6rem] text-magical-silver/60 uppercase tracking-[0.2em]">Mystery Homeschool Curriculum</p>
                     </div>
                </div>

                {/* Unlock Hint - Enhanced & Clear */}
                <div className={`absolute bottom-8 left-0 right-0 flex justify-center transition-all duration-700 ${isOpen ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}>
                    <div className="group flex flex-col items-center gap-3 animate-float">
                        <div className="w-12 h-12 rounded-full border border-magical-gold/30 flex items-center justify-center bg-black/40 backdrop-blur-sm shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:bg-magical-gold/10 group-hover:border-magical-gold/60 transition-all duration-500">
                             <Key className="w-5 h-5 text-magical-gold opacity-70 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="font-serif text-magical-gold/60 text-[10px] uppercase tracking-[0.3em] group-hover:text-magical-gold transition-colors text-shadow-glow">Unlock the Mystery</span>
                    </div>
                </div>
            </div>

            {/* INNER FACE (Inside Front Cover) */}
            <div className="absolute inset-0 bg-[#0c0a1a] rounded-l-lg rounded-r-sm border-r-[4px] border-[#080612] [transform:rotateY(180deg)] backface-hidden overflow-hidden flex items-center justify-center shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]">
                {/* Marbled Endpaper */}
                <div className="absolute inset-2 bg-[#1a1528] opacity-100" style={{ 
                    backgroundImage: 'url("https://www.transparenttextures.com/patterns/black-scales.png")',
                    backgroundBlendMode: 'soft-light'
                }}></div>
                
                {/* Ex Libris Plate - Fades out on Open */}
                <div className={`relative w-[70%] h-[50%] bg-[#fcf5e5] shadow-[0_2px_20px_rgba(0,0,0,0.8)] p-1 transform [transform:rotateY(180deg)] transition-opacity duration-700 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
                    <div className="w-full h-full border-2 border-dashed border-magical-950/30 p-4 flex flex-col items-center justify-center text-center relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/old-paper.png')]">
                        <div className="w-12 h-12 mb-2 text-magical-950 opacity-80">
                             <Sparkles strokeWidth={1} />
                        </div>
                        <h3 className="font-serif text-magical-950 text-lg font-bold mb-4 uppercase tracking-widest border-b border-magical-950/20 pb-2">Ex Libris</h3>
                        <p className="font-script text-2xl text-magical-950">Rebecca Wilder</p>
                        <p className="text-[0.6rem] uppercase tracking-widest text-magical-950/50 mt-4">Seek Wonder</p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCover;