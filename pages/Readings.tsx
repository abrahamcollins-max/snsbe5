import React from 'react';
import { Moon, Sun, Heart } from 'lucide-react';
import ScrollButton from '../components/ScrollButton';
import HeroParticles from '../components/HeroParticles';
import HolographicCard from '../components/HolographicCard';
import StarShard from '../components/StarShard';

interface ReadingsProps {
    onCollectShard: (id: string) => void;
}

const Readings: React.FC<ReadingsProps> = ({ onCollectShard }) => {
  return (
    <div className="relative min-h-screen">
      <StarShard id="shard-readings" onCollect={onCollectShard} className="top-32 left-[20%]" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <HeroParticles className="opacity-40" />
        <div className="absolute top-[5%] right-[10%] w-[400px] h-[400px] bg-magical-silver/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-magical-gold/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="pt-40 px-6 max-w-7xl mx-auto relative z-10">
         <div className="text-center mb-24 relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-magical-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
           <h1 className="font-serif text-4xl md:text-6xl text-white mb-6 relative z-10 tracking-tight">Astrology Readings</h1>
           <p className="text-magical-rose font-script text-2xl relative z-10 opacity-90">"The stars above us, govern our conditions"</p>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 px-4">
            {/* Card 1 */}
            <HolographicCard className="bg-magical-950/60 border border-magical-gold/20 p-10 rounded-t-[100px] rounded-b-lg text-center hover:bg-magical-900/60 transition-all duration-500 group shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.05)] flex flex-col items-center relative overflow-hidden">
               <div className="absolute inset-0 rounded-t-[100px] rounded-b-lg border-2 border-magical-gold/5 pointer-events-none group-hover:border-magical-gold/20 transition-colors"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-magical-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               
               <div className="w-16 h-16 mx-auto mb-8 bg-magical-gold/5 rounded-full flex items-center justify-center text-magical-gold group-hover:scale-110 transition-transform duration-700 border border-magical-gold/20 mt-4 relative z-10">
                 <Sun size={32} strokeWidth={1.5} />
               </div>
               <h3 className="font-serif text-2xl text-parchment mb-4 tracking-wide relative z-10">Personal Readings</h3>
               <p className="text-magical-lavender/80 mb-10 text-sm leading-relaxed flex-grow font-sans relative z-10">
                 A deep dive into your natal chart. Discover the character you were born to play. Includes analysis of your Sun, Moon, and Rising signs.
               </p>
               <div className="relative z-10">
                  <ScrollButton label="Book Now" className="w-48 scale-90" />
               </div>
            </HolographicCard>

            {/* Card 2 - Center elevated */}
            <HolographicCard className="bg-magical-950/60 border border-magical-gold/20 p-10 rounded-t-[100px] rounded-b-lg text-center hover:bg-magical-900/60 transition-all duration-500 group relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(255,192,203,0.1)] flex flex-col items-center transform md:-translate-y-6 z-10">
               <div className="absolute inset-0 bg-gradient-to-b from-magical-rose/5 to-transparent pointer-events-none opacity-50"></div>
               <div className="absolute inset-0 rounded-t-[100px] rounded-b-lg border-2 border-magical-rose/10 pointer-events-none group-hover:border-magical-rose/30 transition-colors"></div>

               <div className="w-16 h-16 mx-auto mb-8 bg-magical-rose/10 rounded-full flex items-center justify-center text-magical-rose group-hover:scale-110 transition-transform duration-700 border border-magical-rose/20 mt-4 relative z-10">
                 <Heart size={32} strokeWidth={1.5} />
               </div>
               <h3 className="font-serif text-2xl text-parchment mb-4 tracking-wide relative z-10">Mommy & Me</h3>
               <p className="text-magical-lavender/80 mb-10 text-sm leading-relaxed flex-grow font-sans relative z-10">
                 Understanding the celestial bond between parent and child. Learn how to nurture their specific nature and support their destiny.
               </p>
               <div className="relative z-10">
                  <ScrollButton label="Book Now" className="w-48 scale-90" />
               </div>
            </HolographicCard>

            {/* Card 3 */}
            <HolographicCard className="bg-magical-950/60 border border-magical-gold/20 p-10 rounded-t-[100px] rounded-b-lg text-center hover:bg-magical-900/60 transition-all duration-500 group shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(192,192,192,0.05)] flex flex-col items-center relative overflow-hidden">
               <div className="absolute inset-0 rounded-t-[100px] rounded-b-lg border-2 border-magical-gold/5 pointer-events-none group-hover:border-magical-gold/20 transition-colors"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-magical-silver/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

               <div className="w-16 h-16 mx-auto mb-8 bg-magical-silver/5 rounded-full flex items-center justify-center text-magical-silver group-hover:scale-110 transition-transform duration-700 border border-magical-silver/20 mt-4 relative z-10">
                 <Moon size={32} strokeWidth={1.5} />
               </div>
               <h3 className="font-serif text-2xl text-parchment mb-4 tracking-wide relative z-10">Coaching Calls</h3>
               <p className="text-magical-lavender/80 mb-10 text-sm leading-relaxed flex-grow font-sans relative z-10">
                 Monthly subscription calls for students and parents. Educational coaching on the curriculum and life guidance through the stars.
               </p>
               <div className="relative z-10">
                  <ScrollButton label="Subscribe" className="w-48 scale-90" />
               </div>
            </HolographicCard>
         </div>

         <div className="mt-24 text-center max-w-2xl mx-auto p-10 border-t border-b border-magical-gold/10 bg-magical-950/30 backdrop-blur-sm relative overflow-hidden">
           <div className="absolute inset-0 bg-magical-gold/5 opacity-0 hover:opacity-100 transition-opacity duration-1000"></div>
           <p className="font-serif italic text-2xl text-magical-silver/70 font-light relative z-10">
             "It is not in the stars to hold our destiny but in ourselves."
           </p>
           <p className="mt-6 text-magical-gold/80 font-serif text-sm uppercase tracking-widest relative z-10">— William Shakespeare</p>
         </div>
      </div>
    </div>
  );
};

export default Readings;