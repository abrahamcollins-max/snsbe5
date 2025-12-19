import React, { useRef, useState, useCallback } from 'react';

interface HolographicCardProps {
  children: React.ReactNode;
  className?: string;
}

const HolographicCard: React.FC<HolographicCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState('');
  const [glowStyle, setGlowStyle] = useState({ background: '' });
  const requestRef = useRef<number | undefined>(undefined);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    
    // Persist event values since we're using them in a callback
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (requestRef.current) return;

    requestRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = ((x - centerX) / centerX) * 5; // Max 5 deg
      const rotateX = ((centerY - y) / centerY) * 5; // Max 5 deg

      setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
      
      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;
      setGlowStyle({
        background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.4) 0%, transparent 50%)`
      });

      requestRef.current = undefined;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = undefined;
    }
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg)');
    setGlowStyle({ background: 'none' });
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`relative preserve-3d transition-transform duration-300 ease-out will-change-transform ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {/* Holographic Sheen Overlay */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none rounded-[inherit] opacity-0 group-hover:opacity-40 transition-opacity duration-300"
        style={{
          ...glowStyle,
          mixBlendMode: 'overlay'
        }}
      />
      
      {/* Prism Effect Borders */}
      <div className="absolute -inset-[1px] rounded-[inherit] bg-gradient-to-br from-magical-gold/30 via-transparent to-magical-lavender/30 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"></div>

      {children}
    </div>
  );
};

export default HolographicCard;