import React, { useEffect, useRef } from 'react';
import LivingPortrait from '../components/LivingPortrait';
import DropCap from '../components/DropCap';
import StarShard from '../components/StarShard';
import { Star } from 'lucide-react';

interface AboutProps {
    onCollectShard: (id: string) => void;
}

const About: React.FC<AboutProps> = ({ onCollectShard }) => {
  const marginiaRightRef = useRef<HTMLDivElement>(null);
  const marginiaLeftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (marginiaRightRef.current) {
              marginiaRightRef.current.style.transform = `translateY(${scrollY * 0.1}px) rotate(3deg)`;
          }
          if (marginiaLeftRef.current) {
              marginiaLeftRef.current.style.transform = `translateY(${scrollY * -0.05}px) rotate(-2deg)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="pt-40 px-6 min-h-screen max-w-7xl mx-auto relative">
      <StarShard id="shard-about" onCollect={onCollectShard} className="top-[500px] left-10" />

      {/* Floating Marginia - Direct DOM manipulation for performance */}
      <div 
        ref={marginiaRightRef}
        className="hidden xl:block absolute top-40 right-0 w-48 text-magical-gold/30 font-script text-xl pointer-events-none will-change-transform" 
      >
          <p>Nota Bene: The stars incline, they do not compel.</p>
          <div className="w-12 h-12 border border-magical-gold/20 rounded-full mt-4 flex items-center justify-center">
             <Star className="w-6 h-6" />
          </div>
      </div>
       <div 
        ref={marginiaLeftRef}
        className="hidden xl:block absolute top-[600px] left-0 w-48 text-magical-silver/30 font-script text-xl pointer-events-none will-change-transform" 
       >
          <p>Curriculum Vitae: To Seek Wonder.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        
        <div className="md:col-span-7 space-y-8 text-lg text-magical-lavender/90 font-sans leading-relaxed relative z-10 order-2 md:order-1">
          <h1 className="font-serif text-4xl md:text-5xl text-shimmer mb-8 border-b border-magical-gold/20 pb-4 inline-block letterpress">Inspired & Enchanted</h1>
          <div className="relative">
            <DropCap letter="W" />
            <p className="pt-2">
              elcome. I am the creator of Speare and Star, born from a desire to broaden young minds and hearts.
            </p>
          </div>
          <p>
            My journey combines the ancient arts with modern inspiration. I believe that Shakespeare is not merely old text, but an elegant vessel for self-discovery. By stepping into the roles of Kings, Queens, Fools, and Heroes, children learn the vast spectrum of human emotion and moral choice.
          </p>
          
          <p>
            Beyond the stage, I offer <span className="text-magical-gold font-serif">Educational Coaching</span> and <span className="text-magical-gold font-serif">Astrological Readings</span>. The stars offer us a map, and the plays offering us the vehicle. Together, we navigate the mystery of growing up.
          </p>
        </div>

        <div className="md:col-span-5 relative md:mt-20 order-1 md:order-2">
           <div className="relative w-full aspect-[3/4] p-4">
              <div className="absolute inset-0 bg-magical-gold/5 blur-2xl rounded-full"></div>
              
              <LivingPortrait 
                src="https://i.ibb.co/9kgTYphw/Rebecca-Portrait-2.png" 
                alt="Rebecca Wilder"
                className="w-full h-full shadow-2xl"
                frameStyle="cameo"
              />
              
              <div className="text-center mt-6 relative z-10">
                <h2 className="font-serif text-2xl text-white">Rebecca Wilder</h2>
                <p className="text-magical-gold font-script text-xl">Founder & Guide</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;