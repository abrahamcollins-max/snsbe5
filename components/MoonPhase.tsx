import React from 'react';

const MoonPhase: React.FC = () => {
  // Simple calculation for moon phase
  // Epoch: New Moon January 6, 2000
  const getMoonPhase = () => {
    const date = new Date();
    const epoch = new Date(2000, 0, 6, 12, 24, 1).getTime();
    const diff = date.getTime() - epoch;
    const days = diff / 86400000;
    const cycle = 29.53059;
    const phaseIndex = (days % cycle) / cycle;

    // 0 = New Moon, 0.5 = Full Moon
    return phaseIndex;
  };

  const phase = getMoonPhase();
  
  // Determine label and icon approximation
  let label = "";
  let path = "";
  
  if (phase < 0.03 || phase > 0.97) { label = "New Moon"; path="M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z"; } // Filled (Dark)
  else if (phase < 0.22) { label = "Waxing Crescent"; path="M12 2a10 10 0 1 1 0 20 5 5 0 0 0 0-20z"; }
  else if (phase < 0.28) { label = "First Quarter"; path="M12 2v20a10 10 0 0 0 0-20z"; }
  else if (phase < 0.47) { label = "Waxing Gibbous"; path="M12 2a10 10 0 1 1 0 20 15 15 0 0 0 0-20z"; }
  else if (phase < 0.53) { label = "Full Moon"; path="M12 2A10 10 0 1 1 12 22A10 10 0 1 1 12 2Z"; } // Outline (Bright)
  else if (phase < 0.72) { label = "Waning Gibbous"; path="M12 2a15 15 0 0 0 0 20 10 10 0 0 1 0-20z"; }
  else if (phase < 0.78) { label = "Last Quarter"; path="M12 2v20a10 10 0 0 1 0-20z"; }
  else { label = "Waning Crescent"; path="M12 2a5 5 0 0 0 0 20 10 10 0 0 1 0-20z"; }

  return (
    <div className="flex flex-col items-center justify-center gap-1 group cursor-help">
      <div className="w-8 h-8 relative">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-magical-silver drop-shadow-[0_0_8px_rgba(192,192,192,0.5)]">
            {/* Background Circle (Shadow) */}
             <circle cx="12" cy="12" r="10" className="text-magical-950 opacity-50" />
            {/* Lit Portion */}
             <path d={path} />
        </svg>
        <div className="absolute inset-0 bg-magical-silver/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <span className="text-[0.6rem] font-serif uppercase tracking-widest text-magical-silver/60 group-hover:text-magical-silver transition-colors">
        {label}
      </span>
    </div>
  );
};

export default MoonPhase;