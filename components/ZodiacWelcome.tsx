import React, { useState } from 'react';
import { Star, Loader2, Sparkles, Calendar } from 'lucide-react';

const ZodiacWelcome: React.FC = () => {
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [sign, setSign] = useState<{name: string, trait: string} | null>(null);

  const determineSign = (dateString: string) => {
    setLoading(true);
    setSign(null);

    // Simulate calculation time for effect
    setTimeout(() => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        
        let signName = "";
        let trait = "";

        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) { signName = "Aquarius"; trait = "The Visionary"; }
        else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) { signName = "Pisces"; trait = "The Dreamer"; }
        else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) { signName = "Aries"; trait = "The Warrior"; }
        else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) { signName = "Taurus"; trait = "The Builder"; }
        else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) { signName = "Gemini"; trait = "The Messenger"; }
        else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) { signName = "Cancer"; trait = "The Protector"; }
        else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) { signName = "Leo"; trait = "The King"; }
        else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) { signName = "Virgo"; trait = "The Healer"; }
        else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) { signName = "Libra"; trait = "The Diplomat"; }
        else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) { signName = "Scorpio"; trait = "The Alchemist"; }
        else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) { signName = "Sagittarius"; trait = "The Philosopher"; }
        else { signName = "Capricorn"; trait = "The Ruler"; }

        setSign({ name: signName, trait });
        setLoading(false);
    }, 1500);
  };

  return (
    <div className="relative max-w-lg mx-auto mt-12 mb-8 text-center group">
       {/* Ornate Frame Layers */}
       <div className="absolute -inset-1 bg-gradient-to-r from-magical-gold/20 via-magical-800/20 to-magical-gold/20 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity duration-1000"></div>
       <div className="absolute inset-0 bg-magical-950/90 rounded-lg border border-magical-gold/30 shadow-[0_0_30px_rgba(0,0,0,0.5)]"></div>

       {/* Decorative Corners */}
       <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-magical-gold/50 rounded-tl-lg pointer-events-none"></div>
       <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-magical-gold/50 rounded-tr-lg pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-magical-gold/50 rounded-bl-lg pointer-events-none"></div>
       <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-magical-gold/50 rounded-br-lg pointer-events-none"></div>

      <div className="relative z-10 p-10 min-h-[220px] flex flex-col justify-center items-center">
        
        {/* Background Ambience */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none mix-blend-screen"></div>

        {!sign && !loading && (
          <div className="w-full animate-fadeIn space-y-8">
            <div className="space-y-2">
                <Sparkles className="w-6 h-6 text-magical-gold mx-auto opacity-80 animate-pulse" />
                <p className="font-serif text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-parchment-light via-magical-gold to-parchment-light tracking-wide drop-shadow-sm pb-1">
                When did the stars welcome you?
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch max-w-md mx-auto">
               <div className="relative flex-grow group/input">
                 <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Calendar className="w-5 h-5 text-magical-gold/50 group-focus-within/input:text-magical-gold transition-colors" />
                 </div>
                 <input 
                   type="date" 
                   className="w-full bg-magical-900/50 border border-magical-gold/30 rounded-md py-3 pl-12 pr-4 text-magical-lavender font-sans focus:outline-none focus:border-magical-gold focus:bg-magical-900 focus:shadow-[0_0_15px_rgba(255,215,0,0.15)] transition-all cursor-pointer placeholder-magical-gold/30"
                   style={{ colorScheme: 'dark' }}
                   onChange={(e) => setDate(e.target.value)}
                 />
               </div>
               
               <button 
                 onClick={() => date && determineSign(date)}
                 disabled={!date}
                 className="
                    relative px-8 py-3 bg-magical-gold/10 hover:bg-magical-gold/20 
                    border border-magical-gold/40 hover:border-magical-gold 
                    rounded-md text-magical-gold font-serif uppercase tracking-[0.15em] text-sm 
                    transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed
                    shadow-[0_0_10px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]
                    group/btn overflow-hidden
                 "
               >
                 <span className="relative z-10 group-hover/btn:tracking-[0.25em] transition-all duration-300">Reveal</span>
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
               </button>
            </div>
          </div>
        )}

        {loading && (
            <div className="relative z-10 animate-fadeIn flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="absolute inset-0 bg-magical-gold/20 blur-xl rounded-full"></div>
                    <Loader2 className="w-12 h-12 text-magical-gold animate-spin relative z-10" />
                </div>
                <p className="font-serif text-magical-silver text-lg tracking-widest animate-pulse">Consulting the Ephemeris...</p>
            </div>
        )}

        {sign && !loading && (
          <div className="space-y-4 relative z-10 animate-[float_4s_ease-in-out_infinite]">
             <div className="flex justify-center mb-2 relative">
               <div className="absolute inset-0 bg-magical-gold/20 blur-2xl rounded-full animate-pulse"></div>
               <div className="relative p-4 border border-magical-gold/30 rounded-full bg-magical-950/80">
                 <Star className="text-magical-gold w-10 h-10 animate-spin-slow" />
               </div>
             </div>
             
             <div className="animate-[inkReveal_1s_ease-out_forwards] space-y-2">
                  <p className="font-serif text-xl text-magical-silver tracking-wider">The Heavens have marked you as</p>
                  <p className="font-serif text-5xl text-magical-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]">{sign.name}</p>
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-magical-gold/50 to-transparent mx-auto my-3"></div>
                  <p className="font-script text-4xl text-magical-lavender/90">"{sign.trait}"</p>
             </div>
             
             <button 
                  onClick={() => setSign(null)} 
                  className="text-xs text-magical-silver/40 hover:text-magical-gold mt-8 uppercase tracking-widest transition-colors border-b border-transparent hover:border-magical-gold/30 pb-1"
             >
                 Chart Another
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ZodiacWelcome;