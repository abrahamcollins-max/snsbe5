import React, { useState, useEffect } from 'react';
import { Book, Star, Music, Users, Sun, Moon, Sparkles, Loader2 } from 'lucide-react';
import ScrollButton from '../components/ScrollButton';
import HeroParticles from '../components/HeroParticles';
import HolographicCard from '../components/HolographicCard';
import StarShard from '../components/StarShard';
import RoseBullet from '../components/RoseBullet';
import { supabase } from '../lib/supabase';
import { CurriculumItem } from '../types';

interface CurriculumProps {
    onCollectShard: (id: string) => void;
    onAuthRequest?: () => void;
}

const Curriculum: React.FC<CurriculumProps> = ({ onCollectShard, onAuthRequest }) => {
  const [curriculumItems, setCurriculumItems] = useState<CurriculumItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurriculum = async () => {
        const { data, error } = await supabase
            .from('curriculum')
            .select('*')
            .order('grade', { ascending: true });
        
        if (!error && data) {
            setCurriculumItems(data);
        }
        setLoading(false);
    };
    fetchCurriculum();
  }, []);

  return (
    <div className="relative min-h-screen">
       <StarShard id="shard-curriculum" onCollect={onCollectShard} className="bottom-20 left-10" />

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <HeroParticles className="opacity-50" />
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-magical-gold/5 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[5%] w-[600px] h-[600px] bg-magical-lavender/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="pt-40 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-magical-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
          <h1 className="font-serif text-5xl md:text-7xl text-shimmer mb-6 drop-shadow-lg tracking-tight letterpress">The Curriculum</h1>
          <p className="text-magical-gold font-script text-3xl opacity-90">"To Thine Own Self Be True"</p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-magical-gold/50 to-transparent mx-auto mt-10"></div>
        </div>

        {/* Introduction Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
           <div className="space-y-10">
              <HolographicCard className="glass-crystal p-12 rounded-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-magical-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                  <h2 className="font-serif text-3xl text-parchment mb-6 border-b border-magical-gold/10 pb-4 inline-block relative z-10">Overview</h2>
                  <div className="space-y-6 text-magical-silver/90 font-sans text-lg leading-loose relative z-10">
                    <p>
                      Speare and Star provides a unique homeschool curriculum that marries the classic education of Shakespearean literature with the introspective wisdom of Astrology.
                    </p>
                    <p>
                      Our materials are designed not just to teach reading and acting, but to cultivate the <span className="text-magical-gold font-serif">Moral Design</span> of the student. We believe performing arts is a gateway to understanding human nature and one's own destiny.
                    </p>
                  </div>
              </HolographicCard>

              {/* Rosicrucian Elements: Seven-Petaled Rose List */}
              <div className="glass-crystal p-10 rounded-lg relative overflow-hidden">
                 <div className="absolute -top-10 -right-10 w-32 h-32 bg-magical-rose/10 rounded-full blur-2xl"></div>
                 <h3 className="font-serif text-2xl text-magical-rose mb-8 relative z-10 flex items-center gap-3">
                    The Hidden Wisdom
                    <span className="h-px flex-grow bg-gradient-to-r from-magical-rose/40 to-transparent"></span>
                 </h3>
                 <ul className="space-y-5 relative z-10">
                    {[
                        "The integration of Solar and Lunar archetypes in character study.",
                        "Rhetoric as a tool for moral clarity and sovereign expression.",
                        "The alchemy of turning stage fright into presence.",
                        "Unlocking the 'Rose of the Heart' through poetic verse.",
                        "Navigating the seasons of life with astrological foresight."
                    ].map((item, i) => (
                        <li key={i} className="flex items-start text-magical-lavender/90 font-sans text-lg group">
                            <RoseBullet className="mt-1" />
                            <span className="group-hover:text-magical-rose transition-colors duration-300">{item}</span>
                        </li>
                    ))}
                 </ul>
              </div>
           </div>

           {/* Features Grid */}
           <div className="grid grid-cols-1 gap-6">
                {[
                    { icon: <Music className="w-6 h-6" />, title: "Performing Arts", desc: "Voice, movement, and stagecraft techniques." },
                    { icon: <Star className="w-6 h-6" />, title: "Astrology", desc: "Planetary correspondences for every character." },
                    { icon: <Book className="w-6 h-6" />, title: "Literature", desc: "Deep reading and historical context analysis." },
                    { icon: <Users className="w-6 h-6" />, title: "Coaching", desc: "Monthly guidance for parents and students." }
                ].map((item, idx) => (
                   <div key={idx} className="glass-crystal p-8 rounded-sm hover:border-magical-gold/30 transition-all duration-300 flex items-center gap-6 group hover:bg-magical-900/60 relative overflow-hidden">
                      <div className="absolute inset-0 bg-magical-gold/5 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full blur-xl"></div>
                      <div className="flex-shrink-0 text-magical-gold/80 p-4 bg-magical-950 rounded-full shadow-inner group-hover:text-magical-gold group-hover:scale-110 transition-all border border-magical-gold/10 relative z-10">
                          {item.icon}
                      </div>
                      <div className="relative z-10">
                        <h4 className="font-serif text-parchment/80 text-lg tracking-wide uppercase mb-1">{item.title}</h4>
                        <p className="text-magical-silver/60 text-sm font-sans">{item.desc}</p>
                      </div>
                   </div>
                ))}
            </div>
        </div>

        {/* 12 Grades Grid */}
        <div className="mb-24">
            <h2 className="font-serif text-4xl text-center text-white mb-16 relative">
                <span className="relative z-10 px-4 bg-magical-950/80">The 12-Year Journey</span>
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-magical-gold/30 to-transparent -z-0"></div>
            </h2>
            
            {loading ? (
                <div className="flex justify-center">
                    <Loader2 className="w-10 h-10 text-magical-gold animate-spin" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {curriculumItems.map((item, idx) => (
                        <HolographicCard 
                            key={idx}
                            className="glass-crystal rounded-lg p-8 relative overflow-hidden group hover:bg-magical-900/80 min-h-[320px] flex flex-col"
                        >
                            {/* Planet Watermark */}
                            <div className="absolute -top-4 -right-4 text-[8rem] opacity-[0.03] font-serif pointer-events-none select-none text-magical-gold">
                                {idx + 1}
                            </div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-serif uppercase tracking-widest text-magical-gold/60 border border-magical-gold/20 px-2 py-1 rounded">
                                        Grade {item.grade}
                                    </span>
                                    <Sparkles className="w-4 h-4 text-magical-gold/40 group-hover:text-magical-gold transition-colors" />
                                </div>

                                <h3 className="font-serif text-xl text-parchment-light mb-2 group-hover:text-white transition-colors">
                                    {item.play}
                                </h3>
                                
                                <div className="flex items-center gap-2 mb-4 text-magical-rose/80 font-sans text-sm">
                                    <Moon className="w-3 h-3" />
                                    <span className="uppercase tracking-wider text-[0.65rem]">{item.planet}</span>
                                </div>

                                <div className="w-full h-px bg-magical-gold/10 mb-4 group-hover:bg-magical-gold/30 transition-colors"></div>

                                <p className="text-magical-silver/70 text-sm font-sans leading-relaxed mb-6 flex-grow">
                                    {item.description}
                                </p>
                                
                                <div className="mt-auto">
                                    <p className="text-xs text-magical-gold/50 font-serif italic">Theme: {item.theme}</p>
                                </div>
                            </div>
                        </HolographicCard>
                    ))}
                </div>
            )}
        </div>

        {/* CTA Section */}
        <div className="mb-24 relative glass-crystal p-12 md:p-20 rounded-xl text-center overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="font-serif text-4xl text-white mb-6">The Stage is Yours</h3>
            <p className="text-magical-lavender/80 text-lg mb-12">
              A dedicated sanctuary for students to upload their filmed performances and share their journey with the Speare and Star community.
            </p>
            
            <div 
                onClick={onAuthRequest}
                className="inline-flex flex-col items-center justify-center w-full max-w-lg h-48 bg-magical-950/50 rounded-lg border border-dashed border-magical-gold/20 hover:border-magical-gold/50 transition-all duration-300 cursor-pointer group hover:bg-magical-950/70 relative overflow-hidden"
            >
                 <div className="absolute inset-0 bg-magical-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                 <div className="w-12 h-12 rounded-full bg-magical-900 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg border border-magical-gold/10 text-magical-gold relative z-10">
                   <span className="text-2xl font-light">+</span>
                 </div>
                 <p className="text-parchment font-serif text-lg tracking-wide relative z-10">Member Access Only</p>
                 <p className="text-xs text-magical-silver/40 mt-1 font-serif uppercase tracking-widest relative z-10">Log in to upload performance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Curriculum;