import React from 'react';
import { Page } from '../types';
import { Compass, BookOpen, Sparkles, Feather, Drama } from 'lucide-react';
import ScrollButton from '../components/ScrollButton';
import HeroParticles from '../components/HeroParticles';
import ZodiacWheel from '../components/ZodiacWheel';
import ZodiacWelcome from '../components/ZodiacWelcome';
import StarShard from '../components/StarShard';
import InkText from '../components/InkText';

interface HomeProps {
  setPage: (page: Page) => void;
  onCollectShard: (id: string) => void;
  openQuiz: () => void;
}

const Home: React.FC<HomeProps> = ({ setPage, onCollectShard, openQuiz }) => {
  return (
    <div className="min-h-screen pt-20 flex flex-col items-center w-full">
      
      {/* Hidden Shard */}
      <StarShard id="shard-home" onCollect={onCollectShard} className="top-40 right-[10%]" />

      {/* Hero Section: The Cosmic Stage */}
      <section className="relative w-full min-h-[85vh] flex flex-col items-center justify-center px-4 overflow-visible pb-20">
        
        {/* Spotlight Effect - Optimized blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[100%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-magical-800/40 via-magical-950/80 to-transparent pointer-events-none -z-10 blur-xl will-change-transform"></div>
        
        {/* Ethereal Shakespeare Portrait - Enlarged and Shifted */}
        <div className="absolute -right-[15%] top-1/2 -translate-y-1/2 h-[160%] w-[70%] max-w-[1200px] pointer-events-none z-0 hidden lg:block overflow-visible mix-blend-screen opacity-80 select-none">
            {/* The Spirit Image */}
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/800px-Shakespeare.jpg" 
                alt="Spirit of the Bard"
                className="w-full h-full object-contain opacity-[0.18] grayscale contrast-125"
                style={{ 
                    maskImage: 'radial-gradient(circle at center, black 30%, transparent 65%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 65%)',
                    filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.15))'
                }}
            />
            
            {/* Illumination Source */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-magical-gold/10 blur-[120px] rounded-full animate-pulse"></div>
            
            {/* Casting Light rays leftwards */}
            <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-magical-gold/5 to-transparent blur-3xl opacity-40 transform -skew-x-12 origin-bottom"></div>
        </div>

        <HeroParticles />
        
        <div className="max-w-7xl w-full text-center relative z-10 mt-10">
          
          {/* Super Title */}
          <div className="mb-4 flex justify-center items-center gap-2 opacity-80">
             <div className="h-[1px] w-8 md:w-12 bg-magical-gold/50"></div>
             <span className="font-sans uppercase tracking-[0.4em] text-[0.6rem] md:text-xs text-magical-gold">Est. MMXXIII</span>
             <div className="h-[1px] w-8 md:w-12 bg-magical-gold/50"></div>
          </div>

          {/* Main Title - Stage Presence - Fluid Text Sizing */}
          <div className="relative inline-block mb-10 w-full">
             {/* Nebula Glow behind text */}
             <div className="absolute inset-0 bg-magical-gold/10 blur-3xl scale-150 rounded-full animate-pulse"></div>
             
             <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] tracking-widest relative letterpress flex flex-col md:flex-row items-center justify-center gap-2 md:gap-8 z-10 w-full">
                <span className="relative text-shimmer hover:scale-105 transition-transform duration-700 cursor-default">
                  SPEARE
                </span>
                {/* Ampersand - Static */}
                <span className="font-script text-magical-gold text-5xl md:text-7xl lg:text-8xl font-thin opacity-80 py-2 md:py-0">
                  &
                </span>
                <span className="relative text-shimmer hover:scale-105 transition-transform duration-700 cursor-default">
                  STAR
                </span>
             </h1>
          </div>

          {/* Subtitle Box */}
          <div className="relative inline-block group max-w-[90vw]">
             <div className="absolute inset-0 bg-magical-gold/5 blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <h2 className="relative font-serif text-base md:text-2xl text-magical-lavender tracking-[0.2em] md:tracking-[0.3em] mb-12 uppercase border-y border-magical-gold/30 py-4 md:py-6 px-6 md:px-12 glass-crystal rounded-full shadow-2xl mx-auto">
                Mystery Homeschool Curriculum
                {/* Decorative Endpoints */}
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 md:w-2 md:h-2 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 md:w-2 md:h-2 bg-magical-gold rounded-full shadow-[0_0_5px_gold]"></div>
             </h2>
          </div>

          <p className="font-script text-2xl md:text-5xl text-magical-gold/90 mb-12 drop-shadow-md max-w-4xl mx-auto leading-relaxed px-4">
            "Seek Wonder and Wisdom Follows"
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-16 mt-8 md:mt-12 items-center w-full px-4">
            <ScrollButton 
              label="Explore Curriculum" 
              onClick={() => setPage(Page.CURRICULUM)} 
              className="w-full md:w-64"
            />
            <ScrollButton 
              label="Astrology Readings" 
              onClick={() => setPage(Page.READINGS)} 
              className="w-full md:w-64"
            />
          </div>
        </div>
      </section>

      {/* Transition Fade */}
      <div className="h-32 w-full bg-gradient-to-b from-transparent to-magical-950/40 -mt-20 relative z-10 pointer-events-none"></div>

      {/* Zodiac Section with Quiz CTA */}
      <section className="w-full relative py-20 overflow-visible z-20 px-4">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent via-magical-gold/30 to-transparent"></div>
         <ZodiacWheel />
         
         <div className="text-center mt-12 relative z-20">
            <button 
                onClick={openQuiz}
                className="group relative inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-magical-900/80 border border-magical-gold/30 rounded-full hover:bg-magical-800 transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] hover:-translate-y-1"
            >
                <div className="absolute inset-0 bg-magical-gold/5 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-magical-gold animate-spin-slow group-hover:scale-125 transition-transform" />
                <span className="font-serif text-base md:text-lg text-magical-lavender tracking-wider group-hover:text-white">Which Character Are Thou?</span>
            </button>
         </div>
      </section>

      {/* Moved Zodiac Welcome Section */}
      <section className="w-full relative z-20 py-10 px-4">
         <ZodiacWelcome />
      </section>

      {/* Introduction Content */}
      <section className="w-full max-w-6xl px-4 md:px-6 py-24 grid md:grid-cols-2 gap-16 items-center glass-crystal rounded-[2rem] animate-shimmer-border my-12 mx-auto relative overflow-visible z-10">
        
        <div className="hidden md:block absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-magical-gold/40 rounded-tl-3xl"></div>
        <div className="hidden md:block absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-magical-gold/40 rounded-tr-3xl"></div>
        <div className="hidden md:block absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-magical-gold/40 rounded-bl-3xl"></div>
        <div className="hidden md:block absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-magical-gold/40 rounded-br-3xl"></div>

        <div className="space-y-8 font-sans text-lg text-magical-lavender/90 leading-relaxed relative z-10 p-2 md:p-4">
           <h3 className="font-serif text-3xl md:text-4xl text-shimmer mb-6 flex items-center gap-4">
             <Compass className="text-magical-gold w-8 h-8 opacity-80 animate-spin-slow flex-shrink-0" /> The Vision
           </h3>
           <p className="border-l-2 border-magical-gold/40 pl-6 italic text-lg md:text-xl font-serif text-magical-silver/80">
             "Providing a brilliant forum to broaden young minds and hearts."
           </p>
           
           <InkText>
             Combining ancient arts with modern day inspiration, we arrive at a curriculum that raises every child to the status of a <strong className="text-magical-gold font-serif text-xl">King or Queen</strong>.
           </InkText>
           
           <InkText delay={500}>
             Young people need to express themselves and Shakespeare is an elegant way of aiming every young mind towards the greatness that lies within them.
           </InkText>
        </div>
        
        <div className="relative h-full min-h-[300px] md:min-h-[400px] flex items-center justify-center border-4 border-double border-wood-light/20 p-10 rounded-full bg-magical-900/60 shadow-inner group overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-spin-reverse-slow"></div>
           <div className="text-center relative z-10">
              <BookOpen className="w-20 h-20 md:w-24 md:h-24 text-parchment/60 mx-auto mb-6 drop-shadow-lg" />
              <p className="font-script text-2xl md:text-3xl text-parchment/80 leading-normal drop-shadow-md">
                "All the world's a stage,<br/>And all the men and women merely players..."
              </p>
           </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="w-full px-4 md:px-6 py-24 bg-gradient-to-t from-magical-950 via-magical-900/30 to-transparent relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center relative z-10">
          {[
            { 
              icon: <Sparkles className="w-10 h-10" />, 
              title: "The Signs", 
              desc: "Learn Astrology and how Shakespeare used the stars in his plays." 
            },
            { 
              icon: <Drama className="w-10 h-10" />, 
              title: "The Curriculum", 
              desc: "1-12th Grades homeschool materials addressing performing arts & moral design." 
            },
            { 
              icon: <Compass className="w-10 h-10" />, 
              title: "The Readings", 
              desc: "Natal charts, solar returns, and cosmic guidance for the homeschooling journey." 
            }
          ].map((item, idx) => (
            <div 
                key={idx} 
                className="relative p-8 md:p-10 rounded-xl glass-crystal transition-all duration-500 group hover:-translate-y-2 shadow-lg hover:shadow-magical-gold/10 hover:border-magical-gold/30"
                style={{ animationDelay: `${idx * 1.5}s` }}
            >
              <div className="absolute inset-0 bg-magical-gold/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              
              <div className="relative z-10 inline-flex p-5 rounded-full bg-magical-950 text-magical-gold mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,215,0,0.1)] border border-magical-gold/20">
                {item.icon}
              </div>
              
              <h3 className="relative z-10 font-serif text-2xl text-parchment-light mb-4 tracking-wide group-hover:text-white transition-colors">{item.title}</h3>
              <p className="relative z-10 font-sans text-magical-lavender/70 leading-relaxed text-sm">{item.desc}</p>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-magical-gold/30 to-transparent group-hover:w-32 transition-all"></div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;