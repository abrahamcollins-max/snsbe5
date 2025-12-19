import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFinished(true);
      setTimeout(onComplete, 1000); // Wait for fade out
    }, 3500); // Duration of writing animation
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[200] bg-magical-950 flex items-center justify-center transition-opacity duration-1000 ${isFinished ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative">
        <svg width="400" height="150" viewBox="0 0 400 150" className="overflow-visible">
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffd700" />
              <stop offset="50%" stopColor="#ffec8b" />
              <stop offset="100%" stopColor="#b8860b" />
            </linearGradient>
          </defs>
          
          {/* Text Path for "Speare & Star" - Simplified paths for animation */}
          <path 
            d="M 50 100 Q 70 20 100 100 T 150 100 M 170 80 L 190 120 M 210 100 Q 230 20 260 100 M 300 80 Q 320 150 350 80"
            fill="none"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-[draw_3s_ease-in-out_forwards]"
            strokeDasharray="600"
            strokeDashoffset="600"
          />
          
          {/* Ghost Pen Tip */}
          <circle r="4" fill="#ffd700" className="animate-[draw_3s_ease-in-out_forwards]" style={{ offsetPath: "path('M 50 100 Q 70 20 100 100 T 150 100 M 170 80 L 190 120 M 210 100 Q 230 20 260 100 M 300 80 Q 320 150 350 80')", offsetDistance: '0%' }}>
            <animate attributeName="offsetDistance" from="0%" to="100%" dur="3s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" />
            <animate attributeName="opacity" values="1;0" dur="3.2s" fill="freeze" />
          </circle>
        </svg>

        <h1 className="absolute inset-0 flex items-center justify-center font-serif text-5xl text-transparent bg-clip-text bg-gradient-to-r from-magical-gold to-wood-light opacity-0 animate-[inkReveal_2s_ease-out_1s_forwards]">
          Speare <span className="font-script mx-2 text-6xl">&</span> Star
        </h1>
      </div>
    </div>
  );
};

export default Preloader;