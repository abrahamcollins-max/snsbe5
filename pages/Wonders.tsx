import React, { useState, useEffect } from 'react';
import ScrollButton from '../components/ScrollButton';
import HeroParticles from '../components/HeroParticles';
import { supabase } from '../lib/supabase';
import { Article } from '../types';
import { Star, Bookmark, Feather, Sparkles, Loader2, Check } from 'lucide-react';

const Wonders: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Newsletter State
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const fetchWonders = async () => {
        const { data, error } = await supabase
            .from('wonders')
            .select('*')
            .order('id', { ascending: false });
        
        if (error) {
            console.error('Error fetching wonders:', error);
        } else {
            setArticles(data || []);
        }
        setLoading(false);
    };

    fetchWonders();
  }, []);

  const handleSubscribe = async () => {
      if (!email || !email.includes('@')) return;
      setSubscribing(true);
      
      const { error } = await supabase.from('subscribers').insert([{ email }]);
      
      if (!error) {
          setSubscribed(true);
          setEmail('');
      } else {
          console.error(error);
          // Optional: handle duplicate email error
          if(error.code === '23505') setSubscribed(true); // Treat as success if already subbed
      }
      setSubscribing(false);
  };

  return (
    <div className="relative min-h-screen">
       {/* Background Ambience */}
       <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <HeroParticles className="opacity-30" />
      </div>

      <div className="pt-40 px-6 max-w-7xl mx-auto relative z-10 pb-20">
        <div className="text-center mb-20 relative">
             <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 drop-shadow-lg tracking-tight letterpress">Wonders & Wisdoms</h1>
             <p className="font-sans text-magical-lavender/70 italic text-xl">"The Archives of the Invisible College"</p>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-magical-gold/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>
        </div>
        
        {loading ? (
            <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 text-magical-gold animate-spin" />
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 auto-rows-min">
            {articles.map((art, index) => (
                <div 
                    key={art.id} 
                    className={`relative group perspective-1000 ${index % 2 === 1 ? 'lg:mt-16' : ''}`} // Stagger effect
                    style={{ transitionDelay: `${index * 100}ms` }}
                >
                    {/* Card Container */}
                    <div 
                        onClick={() => setExpandedId(expandedId === art.id ? null : art.id)}
                        className={`
                            relative p-8 rounded-lg cursor-pointer transition-all duration-500 transform-style-3d
                            ${expandedId === art.id 
                                ? 'bg-parchment-light scale-105 shadow-[0_20px_60px_rgba(0,0,0,0.5)] z-50' 
                                : 'bg-magical-900/60 hover:-translate-y-2 hover:bg-magical-800/60 shadow-lg border border-magical-gold/20'
                            }
                        `}
                    >
                        {/* Magical Glow on Hover (if closed) */}
                        {expandedId !== art.id && (
                            <div className="absolute inset-0 bg-magical-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl rounded-lg"></div>
                        )}

                        {/* Content */}
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <span className={`
                                    text-xs font-serif uppercase tracking-widest px-3 py-1 rounded-full border
                                    ${expandedId === art.id 
                                        ? 'bg-wood-dark text-parchment border-wood-dark' 
                                        : 'bg-magical-950 text-magical-gold border-magical-gold/30'
                                    }
                                `}>
                                    {art.category}
                                </span>
                                <div className={`${expandedId === art.id ? 'text-wood-dark' : 'text-magical-gold/50'}`}>
                                    <Star size={16} />
                                </div>
                            </div>

                            <h3 className={`
                                font-serif text-2xl mb-4 transition-colors duration-300
                                ${expandedId === art.id ? 'text-wood-dark font-bold' : 'text-parchment-light group-hover:text-white'}
                            `}>
                                {art.title}
                            </h3>

                            <div className={`
                                mb-6 transition-all duration-500 overflow-hidden
                                ${expandedId === art.id ? 'max-h-[1500px] opacity-100' : 'max-h-20 opacity-80'}
                            `}>
                                <p className={`font-sans leading-relaxed whitespace-pre-wrap ${expandedId === art.id ? 'text-wood-dark' : 'text-magical-silver/70'}`}>
                                    {expandedId === art.id ? art.full_text : art.snippet}
                                </p>
                                
                                {/* Decorative Divider inside expanded */}
                                {expandedId === art.id && (
                                    <div className="mt-6 pt-4 border-t border-wood-dark/10 flex items-center gap-2 text-wood-dark/50 text-xs uppercase tracking-widest">
                                        <Feather size={12} />
                                        <span>Read time: 5 mins</span>
                                    </div>
                                )}
                            </div>

                            {/* Date Footer */}
                            <div className={`
                                flex items-center gap-2 text-xs font-mono uppercase tracking-widest mt-auto
                                ${expandedId === art.id ? 'text-wood-dark/40' : 'text-magical-silver/30'}
                            `}>
                                <Sparkles size={10} /> {art.date}
                            </div>
                        </div>

                        {/* Corner Decoration */}
                        <div className={`absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 rounded-tr-lg transition-colors duration-300 ${expandedId === art.id ? 'border-wood-dark/20' : 'border-magical-gold/20'}`}></div>
                        <div className={`absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 rounded-bl-lg transition-colors duration-300 ${expandedId === art.id ? 'border-wood-dark/20' : 'border-magical-gold/20'}`}></div>
                    </div>
                </div>
            ))}
            </div>
        )}
        
        {/* Owl Post Section */}
        <div className="mt-32 p-12 bg-magical-900/40 border border-magical-gold/20 rounded-lg text-center max-w-4xl mx-auto shadow-2xl relative overflow-visible group">
          <div className="absolute inset-0 bg-magical-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-2xl rounded-lg"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-magical-950 px-8 py-2 border border-magical-gold/30 rounded-full z-10 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
              <span className="text-magical-gold font-serif tracking-widest uppercase text-sm">Owl Post</span>
          </div>
          
          <div className="relative z-10">
            <h3 className="font-serif text-3xl text-white mb-4 mt-4">Join the Inner Circle</h3>
            <p className="text-magical-lavender/80 mb-10 max-w-lg mx-auto leading-relaxed">Receive the latest news, celestial updates, and curriculum releases delivered straight to your inbox.</p>
            
            {!subscribed ? (
                <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-8 items-center justify-center">
                <input 
                    type="email" 
                    placeholder="Your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full sm:flex-1 bg-transparent border-b border-magical-gold/30 px-4 py-3 text-white focus:outline-none focus:border-magical-gold transition-colors font-serif placeholder-magical-silver/30 text-center sm:text-left h-12" 
                />
                <button 
                    onClick={handleSubscribe}
                    disabled={subscribing}
                    className="px-8 py-3 bg-magical-gold/10 hover:bg-magical-gold/20 text-magical-gold border border-magical-gold/40 rounded font-serif uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] disabled:opacity-50"
                >
                    {subscribing ? 'Sending...' : 'Subscribe'}
                </button>
                </div>
            ) : (
                <div className="flex items-center justify-center gap-2 text-magical-gold text-lg font-serif animate-fadeIn">
                    <Check className="w-6 h-6" />
                    <span>Your correspondence is secured.</span>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wonders;