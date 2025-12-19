import React, { useEffect, useRef, useState } from 'react';
import { Feather, Search, Star } from 'lucide-react';

const MagicCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'text' | 'zoom'>('default');
  
  // Track state in ref to avoid dependency cycles in event listeners
  const cursorModeRef = useRef<'default' | 'pointer' | 'text' | 'zoom'>('default');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let throttleCounter = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Direct DOM update for performance - using cursorRef.current ensures we hit the active node
      if (cursorRef.current) {
         cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      }

      // Cursor Mode Logic
      // Optimization: Removed window.getComputedStyle as it forces layout reflows causing "stuck" cursor lag.
      const target = e.target as HTMLElement;
      let newMode: 'default' | 'pointer' | 'text' | 'zoom' = 'default';
      
      const tagName = target.tagName;
      const role = target.getAttribute('role');

      if (tagName === 'INPUT' || tagName === 'TEXTAREA' || target.isContentEditable) {
        newMode = 'text';
      } else if (
          tagName === 'A' || 
          tagName === 'BUTTON' || 
          role === 'button' ||
          target.closest('a') || 
          target.closest('button') || 
          target.closest('[role="button"]')
      ) {
        newMode = 'pointer';
      } else if (tagName === 'IMG' || target.closest('.living-portrait')) {
        newMode = 'zoom';
      }

      // Only update state if changed to minimize re-renders
      if (cursorModeRef.current !== newMode) {
          cursorModeRef.current = newMode;
          setCursorMode(newMode);
      }

      // Particle Spawning
      throttleCounter++;
      if (throttleCounter % 6 === 0) { 
        addParticle(clientX, clientY);
      }
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      life: number;
      decay: number;
      color: string;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 0.5; 
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5; 
        this.life = 1.0; 
        this.decay = Math.random() * 0.05 + 0.02; // Faster decay
        this.color = '212, 175, 55'; // Gold
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.size -= this.decay * 0.5;
      }

      draw() {
        if (!ctx || this.life <= 0) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.life})`;
        ctx.fill();
      }
    }

    const addParticle = (x: number, y: number) => {
        if (particles.length > 30) return; // Strict limit on particle count
        particles.push(new Particle(x, y));
    }

    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 z-[9999] pointer-events-none"
      />
      
      {/* Main Cursor Element */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 z-[10000] pointer-events-none will-change-transform flex items-center justify-center"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div className={`transition-all duration-300 relative flex items-center justify-center ${cursorMode === 'pointer' ? 'scale-125' : 'scale-100'}`}>
             
             {/* Center Glow */}
             <div className="absolute inset-0 bg-magical-gold blur-md rounded-full opacity-30 animate-pulse"></div>
             
             {/* The Star/Cursor Body with High Contrast Layering */}
             {cursorMode === 'text' ? (
                 <div className="relative">
                    {/* White Halo for Visibility */}
                    <Feather className="absolute inset-0 w-8 h-8 text-white -rotate-45 opacity-80" strokeWidth={3} />
                    <Feather className="relative w-8 h-8 text-magical-gold -rotate-45 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" strokeWidth={1.5} />
                 </div>
             ) : cursorMode === 'zoom' ? (
                 <div className="relative">
                    <Search className="absolute inset-0 w-6 h-6 text-white opacity-80" strokeWidth={3} />
                    <Search className="relative w-6 h-6 text-magical-silver drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" strokeWidth={1.5} />
                 </div>
             ) : (
                <div className="relative">
                    {/* Rotating Star for Pointer */}
                    <div className={`transition-transform duration-500 ${cursorMode === 'pointer' ? 'rotate-180 scale-110' : 'rotate-0'}`}>
                        {/* High Contrast Underlay */}
                        <Star className="absolute inset-0 w-6 h-6 text-white opacity-80" strokeWidth={3} />
                        {/* Gold Overlay */}
                        <Star 
                            className="relative w-6 h-6 text-magical-gold fill-magical-gold/20 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]" 
                            strokeWidth={1.5} 
                        />
                    </div>
                    {/* Central bright dot */}
                    <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_4px_white] z-20"></div>
                </div>
             )}
        </div>
      </div>
    </>
  );
};

export default MagicCursor;