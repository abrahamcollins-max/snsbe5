import React, { useEffect, useRef } from 'react';

const FooterParallax: React.FC = () => {
  const landscapeRef = useRef<HTMLDivElement>(null);
  const midgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Only update if visible in viewport could be added, but minimal math is fine.
          if (landscapeRef.current) {
            landscapeRef.current.style.transform = `translateY(${scrollY * 0.1}px)`;
          }
          if (midgroundRef.current) {
            midgroundRef.current.style.transform = `translateY(${scrollY * 0.05}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full h-[300px] z-0 pointer-events-none opacity-40">
       {/* Silhouette Landscape */}
       <div 
         ref={landscapeRef}
         className="absolute bottom-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] mix-blend-multiply" 
         style={{ 
           maskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
           willChange: 'transform'
         }}
       ></div>
        <div 
            ref={midgroundRef}
            className="absolute bottom-0 w-full h-32 bg-magical-950"
            style={{ 
                clipPath: 'polygon(0% 100%, 5% 80%, 10% 90%, 15% 70%, 20% 85%, 25% 60%, 30% 80%, 35% 75%, 40% 90%, 50% 50%, 60% 90%, 65% 75%, 70% 85%, 75% 65%, 80% 90%, 85% 75%, 90% 85%, 95% 70%, 100% 100%)',
                willChange: 'transform'
            }}
        ></div>
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-magical-950 to-transparent"></div>
    </div>
  );
};

export default FooterParallax;