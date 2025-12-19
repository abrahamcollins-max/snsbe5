import React, { useState, useEffect, useRef } from 'react';

interface ScrollButtonProps {
  onClick?: () => void;
  label: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  anchor?: 'center' | 'left' | 'right';
}

const ScrollButton: React.FC<ScrollButtonProps> = ({ 
    onClick, 
    label, 
    className = '', 
    type = 'button', 
    fullWidth = false,
    anchor = 'center'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            // Check if mobile/tablet (touch device or small screen)
            const isMobile = window.matchMedia('(hover: none)').matches || window.innerWidth < 1024;
            
            if (isMobile) {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        setIsInView(true);
                    }, 100);
                } else {
                    setIsInView(false);
                }
            }
        },
        { threshold: 0.6 } // Trigger when 60% visible
    );

    const currentRef = containerRef.current;
    if (currentRef) {
        observer.observe(currentRef);
    }

    return () => {
        if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const isOpen = isHovered || isInView;

  // If fullWidth, operate as standard block
  if (fullWidth) {
    return (
        <div ref={containerRef} className={`relative flex justify-center items-center h-20 w-full ${className}`}>
            <button
            type={type}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative flex items-center justify-center isolate w-full"
            >
               <ButtonContent isHovered={isOpen} label={label} />
            </button>
        </div>
    );
  }

  // Anchor alignment classes for the floating wrapper
  const getAnchorContainerClass = () => {
      if (anchor === 'right') return 'right-0 justify-end';
      if (anchor === 'left') return 'left-0 justify-start';
      return 'left-1/2 -translate-x-1/2 justify-center';
  };

  return (
    // Fixed size placeholder to reserve layout space without shifting siblings
    <div ref={containerRef} className={`relative h-20 w-16 pointer-events-none ${className}`}>
        
        {/* Interactive Floating Container handles expansion direction via Flexbox alignment */}
        <div 
            className={`
                absolute top-0 h-full flex items-center pointer-events-auto z-30
                ${getAnchorContainerClass()}
            `}
            style={{ minWidth: '100%' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <button
            type={type}
            onClick={onClick}
            className={`group relative flex items-center justify-center isolate`}
            >
               <ButtonContent isHovered={isOpen} label={label} />
            </button>
        </div>
    </div>
  );
};

// Extracted internal content to reuse between modes
const ButtonContent: React.FC<{isHovered: boolean, label: string}> = ({ isHovered, label }) => (
    <>
        {/* Glow Effect on Open */}
        <div className={`absolute inset-0 bg-magical-gold/60 blur-[40px] transition-opacity duration-1000 -z-10 rounded-full ${isHovered ? 'opacity-80' : 'opacity-0'}`}></div>

        {/* Left Roller */}
        <div 
            className={`
            absolute z-20 h-16 w-6 bg-gradient-to-r from-wood-dark via-wood-DEFAULT to-wood-light 
            rounded-l-sm rounded-r-lg shadow-[5px_5px_15px_rgba(0,0,0,0.8)] border-r border-wood-dark
            flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${isHovered ? 'translate-x-[calc(-50%-4px)]' : 'translate-x-[calc(50%-2px)]'}
            left-0
            ring-1 ring-inset ring-magical-gold/20
            `}
        >
            {/* Roller Finials */}
            <div className="absolute -top-1 w-7 h-2 bg-magical-gold rounded-full shadow-sm animate-pulse" style={{ animationDuration: '3s' }}></div>
            <div className="absolute -bottom-1 w-7 h-2 bg-magical-gold rounded-full shadow-sm animate-pulse" style={{ animationDuration: '3s' }}></div>
            <div className="w-[1px] h-[80%] bg-wood-dark/50"></div>
            
            {/* Shimmer Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>

        {/* Parchment Body (The Reveal) */}
        <div 
            className={`
            relative z-10 h-12 bg-parchment flex items-center justify-center 
            shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] 
            border-y border-parchment-dark
            overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${isHovered ? 'w-[240px] px-8 opacity-100 animate-shimmer-border' : 'w-0 px-0 opacity-0'}
            `}
            style={{
                borderColor: isHovered ? 'rgba(255, 215, 0, 0.4)' : undefined
            }}
        >
            {/* Paper Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/old-paper.png')] opacity-50 mix-blend-multiply"></div>
            
            {/* Shimmering Borders */}
            <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-magical-gold/60 to-transparent opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : ''}`}></div>
            <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-magical-gold/60 to-transparent opacity-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : ''}`}></div>

            {/* Text */}
            <span className={`
            relative z-10 font-serif font-bold text-magical-950 tracking-[0.2em] text-sm uppercase whitespace-nowrap
            transition-all duration-500 delay-100
            ${isHovered ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}
            `}>
            {label}
            </span>
        </div>

        {/* Right Roller */}
        <div 
            className={`
            absolute z-20 h-16 w-6 bg-gradient-to-l from-wood-dark via-wood-DEFAULT to-wood-light 
            rounded-r-sm rounded-l-lg shadow-[-5px_5px_15px_rgba(0,0,0,0.8)] border-l border-wood-dark
            flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${isHovered ? 'translate-x-[calc(50%+4px)]' : 'translate-x-[calc(-50%+2px)]'}
            right-0
            ring-1 ring-inset ring-magical-gold/20
            `}
        >
            {/* Roller Finials */}
            <div className="absolute -top-1 w-7 h-2 bg-magical-gold rounded-full shadow-sm animate-pulse" style={{ animationDuration: '3s' }}></div>
            <div className="absolute -bottom-1 w-7 h-2 bg-magical-gold rounded-full shadow-sm animate-pulse" style={{ animationDuration: '3s' }}></div>
            <div className="w-[1px] h-[80%] bg-wood-dark/50"></div>

             {/* Shimmer Overlay */}
             <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>

        {/* Wax Seal (Visible only when closed) */}
        <div className={`absolute z-30 transition-all duration-500 ${isHovered ? 'opacity-0 scale-150' : 'opacity-100 scale-100'}`}>
            <div className="w-10 h-10 bg-red-800 rounded-full border-2 border-red-900 shadow-lg flex items-center justify-center text-red-950 font-serif font-bold text-xs relative overflow-hidden group-hover:border-magical-gold/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 animate-pulse"></div>
                S&S
            </div>
        </div>
    </>
);

export default ScrollButton;