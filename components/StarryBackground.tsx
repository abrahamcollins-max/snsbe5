import React, { useEffect, useRef } from 'react';

const StarryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no transparency
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    interface Star {
        x: number;
        y: number;
        size: number;
        baseOpacity: number;
        twinkleSpeed: number;
        phase: number;
        color: string;
    }

    let stars: Star[] = [];
    let scrollY = window.scrollY;
    let time = 0;
    
    // Brighter Palette
    const palette = ['#ffffff', '#fffceb', '#ffe4e1', '#e6e6fa', '#ffd700'];

    const createGradients = () => {
        // We will draw the gradient in the loop to allow for subtle shifting if desired, 
        // or keep it static for max performance. 
        // For "dynamic background" request, we will use a static base and overlay a pulsing nebula.
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initStars();
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const initStars = () => {
      stars = [];
      // Increased density slightly for "brighter" feel, but kept safe for performance
      const count = Math.min(150, (width * height) / 10000); 
      
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2.0 + 0.5, // Slightly larger stars
          baseOpacity: Math.random() * 0.5 + 0.3, // Brighter base opacity
          twinkleSpeed: Math.random() * 0.05 + 0.02,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    };

    let animationId: number;
    const animate = () => {
      time += 0.01;
      
      // Dynamic Background: Deep Space Blue/Purple base
      // We redraw background every frame to clear previous frame
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#02010a');
      gradient.addColorStop(0.5, '#090516'); 
      gradient.addColorStop(1, '#0e0821');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle Nebula Pulse (Large glowing orb moving slowly)
      const nebulaX = Math.sin(time * 0.5) * (width * 0.2) + (width * 0.5);
      const nebulaY = Math.cos(time * 0.3) * (height * 0.1) + (height * 0.5);
      const nebulaGradient = ctx.createRadialGradient(nebulaX, nebulaY, 0, nebulaX, nebulaY, width * 0.6);
      nebulaGradient.addColorStop(0, 'rgba(48, 43, 99, 0.15)'); // Subtle purple
      nebulaGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = nebulaGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        
        // Parallax effect
        let y = (star.y - scrollY * 0.1); // Reduced parallax speed for stability
        
        // Wrap logic
        if (y < 0) y = height + (y % height);
        if (y > height) y = y % height;

        // Dynamic Twinkle Math
        // Sine wave oscillation based on time + unique phase + speed
        const twinkle = Math.sin(time * 5 * star.twinkleSpeed + star.phase);
        // Map sine (-1 to 1) to opacity range. 
        // We want stars to go from their base opacity to fully bright (1.0)
        const currentOpacity = Math.max(0.1, Math.min(1, star.baseOpacity + (twinkle * 0.4)));

        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = star.color;
        
        // Using rect is faster than arc
        ctx.beginPath();
        ctx.rect(star.x, y, star.size, star.size);
        ctx.fill();
        
        // Add a subtle glow to larger stars only (performance optimization)
        if (star.size > 1.8 && currentOpacity > 0.6) {
             ctx.globalAlpha = currentOpacity * 0.3;
             ctx.beginPath();
             ctx.rect(star.x - 1, y - 1, star.size + 2, star.size + 2);
             ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none will-change-transform" />
  );
};

export default StarryBackground;