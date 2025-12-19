import React from 'react';

const Orrery: React.FC = () => {
  return (
    <div className="relative w-64 h-64 mx-auto my-10 pointer-events-none opacity-60">
      {/* Sun */}
      <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-magical-gold rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_30px_gold] animate-pulse z-20"></div>

      {/* Orbit 1 (Mercury) */}
      <div className="absolute top-1/2 left-1/2 w-20 h-20 border border-magical-silver/20 rounded-full -translate-x-1/2 -translate-y-1/2">
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-gray-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] origin-[50%_40px]"></div>
      </div>

      {/* Orbit 2 (Venus) */}
      <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-magical-silver/20 rounded-full -translate-x-1/2 -translate-y-1/2">
         <div className="absolute top-0 left-1/2 w-3 h-3 bg-magical-rose rounded-full -translate-x-1/2 -translate-y-1/2 animate-[spin_7s_linear_infinite] origin-[50%_64px]"></div>
      </div>

      {/* Orbit 3 (Earth) */}
      <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-magical-silver/20 rounded-full -translate-x-1/2 -translate-y-1/2">
         <div className="absolute top-0 left-1/2 w-3 h-3 bg-blue-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-[spin_12s_linear_infinite] origin-[50%_96px]"></div>
      </div>

       {/* Orbit 4 (Mars) */}
       <div className="absolute top-1/2 left-1/2 w-60 h-60 border border-magical-silver/20 rounded-full -translate-x-1/2 -translate-y-1/2">
         <div className="absolute top-0 left-1/2 w-2 h-2 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-[spin_20s_linear_infinite] origin-[50%_120px]"></div>
      </div>
    </div>
  );
};

export default Orrery;