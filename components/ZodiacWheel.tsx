import React from 'react';
import { Star } from 'lucide-react';

const ZodiacWheel: React.FC = () => {
  const zodiacData = [
    { symbol: '♈', name: 'Aries', date: 'Mar 21 - Apr 19' },
    { symbol: '♉', name: 'Taurus', date: 'Apr 20 - May 20' },
    { symbol: '♊', name: 'Gemini', date: 'May 21 - Jun 20' },
    { symbol: '♋', name: 'Cancer', date: 'Jun 21 - Jul 22' },
    { symbol: '♌', name: 'Leo', date: 'Jul 23 - Aug 22' },
    { symbol: '♍', name: 'Virgo', date: 'Aug 23 - Sep 22' },
    { symbol: '♎', name: 'Libra', date: 'Sep 23 - Oct 22' },
    { symbol: '♏', name: 'Scorpio', date: 'Oct 23 - Nov 21' },
    { symbol: '♐', name: 'Sagittarius', date: 'Nov 22 - Dec 21' },
    { symbol: '♑', name: 'Capricorn', date: 'Dec 22 - Jan 19' },
    { symbol: '♒', name: 'Aquarius', date: 'Jan 20 - Feb 18' },
    { symbol: '♓', name: 'Pisces', date: 'Feb 19 - Mar 20' }
  ];

  const radius = 280;
  const innerRadius = 160;
  const center = 300;

  return (
    <div className="relative w-[90vw] max-w-[340px] md:max-w-[600px] aspect-square mx-auto group isolate flex items-center justify-center">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-magical-gold/5 blur-[100px] rounded-full animate-pulse z-0"></div>

      {/* SVG Chart */}
      <svg 
        viewBox="0 0 600 600" 
        className="w-full h-full absolute inset-0 animate-[spin_120s_linear_infinite] group-hover:[animation-play-state:paused] will-change-transform"
        style={{ overflow: 'visible' }}
      >
        <defs>
            <radialGradient id="wheelGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#050314" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0f0c29" stopOpacity="1" />
            </radialGradient>
        </defs>

        {/* Outer Rim Background */}
        <circle cx={center} cy={center} r={radius} fill="url(#wheelGradient)" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="2" />
        <circle cx={center} cy={center} r={innerRadius} fill="none" stroke="rgba(212, 175, 55, 0.2)" strokeWidth="1" />
        <circle cx={center} cy={center} r={radius - 10} fill="none" stroke="rgba(212, 175, 55, 0.1)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Sectors and Lines */}
        {zodiacData.map((sign, index) => {
            const angle = (index * 30) - 90; // Start at 12 o'clock (Aries typically starts at 9 or 0 depending on system, visual center top is -90deg)
            const rad = (angle * Math.PI) / 180;
            const x1 = center + innerRadius * Math.cos(rad);
            const y1 = center + innerRadius * Math.sin(rad);
            const x2 = center + radius * Math.cos(rad);
            const y2 = center + radius * Math.sin(rad);

            // Calculate center of sector for text
            const textAngle = angle + 15;
            const textRad = (textAngle * Math.PI) / 180;
            const textR = (radius + innerRadius) / 2;
            const tx = center + textR * Math.cos(textRad);
            const ty = center + textR * Math.sin(textRad);

            // Name position (inner)
            const nameR = innerRadius - 20;
            const nameTx = center + nameR * Math.cos(textRad);
            const nameTy = center + nameR * Math.sin(textRad);

            // Starburst Line (from center to inner ring)
            const starX = center + (innerRadius - 40) * Math.cos(rad);
            const starY = center + (innerRadius - 40) * Math.sin(rad);

            return (
                <g key={index}>
                    {/* Divider Lines */}
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
                    
                    {/* Inner Starburst Lines */}
                    <line x1={center} y1={center} x2={starX} y2={starY} stroke="rgba(212, 175, 55, 0.1)" strokeWidth="0.5" />

                    {/* Sector Arc (Highlight on hover) */}
                    {/* Note: SVG arcs are complex, skipping for simplicity in favor of cleaner lines */}

                    {/* Zodiac Symbol */}
                    <text 
                        x={tx} 
                        y={ty} 
                        textAnchor="middle" 
                        dominantBaseline="central" 
                        fill="#d4af37" 
                        className="font-serif text-3xl md:text-4xl drop-shadow-md"
                        style={{ transform: `rotate(${textAngle + 90}deg)`, transformOrigin: `${tx}px ${ty}px` }}
                    >
                        {sign.symbol}
                    </text>
                    
                    {/* Zodiac Name */}
                    <text
                        x={nameTx}
                        y={nameTy}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="rgba(255,255,255,0.4)"
                        className="font-sans text-[10px] uppercase tracking-widest"
                         style={{ transform: `rotate(${textAngle + 90}deg)`, transformOrigin: `${nameTx}px ${nameTy}px` }}
                    >
                        {sign.name.toUpperCase()}
                    </text>
                </g>
            );
        })}

        {/* Inner Hub Decoration */}
        <circle cx={center} cy={center} r={innerRadius - 40} fill="none" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="2" />
        
        {/* Triangle Patterns (Aspect Lines) */}
        <polygon 
            points={`${center + (innerRadius-40)*Math.cos(0)},${center + (innerRadius-40)*Math.sin(0)} ${center + (innerRadius-40)*Math.cos(2.09)},${center + (innerRadius-40)*Math.sin(2.09)} ${center + (innerRadius-40)*Math.cos(4.18)},${center + (innerRadius-40)*Math.sin(4.18)}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
        />
         <polygon 
            points={`${center + (innerRadius-40)*Math.cos(1.04)},${center + (innerRadius-40)*Math.sin(1.04)} ${center + (innerRadius-40)*Math.cos(3.14)},${center + (innerRadius-40)*Math.sin(3.14)} ${center + (innerRadius-40)*Math.cos(5.23)},${center + (innerRadius-40)*Math.sin(5.23)}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
        />

      </svg>

      {/* Center Piece (Shakespeare) - Static (Does not rotate) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] z-20">
         {/* Ornate Frame */}
         <div className="relative w-full h-full rounded-full border-[6px] border-magical-gold/40 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden bg-black group-hover:scale-105 transition-transform duration-700">
            
            {/* Overlay for antique look */}
            <div className="absolute inset-0 bg-sepia mix-blend-overlay opacity-20 z-20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,black_100%)] z-20"></div>

            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/800px-Shakespeare.jpg" 
              alt="William Shakespeare" 
              className="w-full h-full object-cover grayscale brightness-90 contrast-125"
            />
            
            {/* Glass Shine */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent z-30 opacity-40"></div>
         </div>
         
         {/* Center Label */}
         <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap">
             <Star className="w-4 h-4 text-magical-gold mx-auto mb-1 animate-spin-slow" />
             <span className="font-serif text-magical-gold tracking-widest text-xs uppercase">The Bard</span>
         </div>
      </div>

    </div>
  );
};

export default ZodiacWheel;