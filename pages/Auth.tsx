import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Page } from '../types';
import { Star, Mail, Lock, Sparkles, User, ArrowRight } from 'lucide-react';
import HeroParticles from '../components/HeroParticles';

interface AuthProps {
  setPage: (page: Page) => void;
}

const Auth: React.FC<AuthProps> = ({ setPage }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'error'|'success', text: string} | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Stardust sent! Check your email to confirm your constellation.' });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        setPage(Page.HOME);
      }
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <HeroParticles className="opacity-30" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-magical-950/60 backdrop-blur-md border border-magical-gold/30 p-8 md:p-12 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-magical-gold/40 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-magical-gold/40 rounded-bl-lg"></div>

          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-magical-gold/10 rounded-full mx-auto flex items-center justify-center border border-magical-gold/30 mb-4 group-hover:scale-110 transition-transform duration-700">
              <Star className="w-8 h-8 text-magical-gold animate-spin-slow" />
            </div>
            <h1 className="font-serif text-3xl text-shimmer mb-2">
              {isSignUp ? 'Join the College' : 'Member Access'}
            </h1>
            <p className="text-magical-silver/60 text-sm font-sans">
              {isSignUp ? 'Begin your journey into the mystery.' : 'Welcome back, traveler.'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6 relative z-10">
            {isSignUp && (
              <div className="relative group/input">
                 <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                   <User className="w-5 h-5 text-magical-gold/50" />
                 </div>
                 <input
                   type="text"
                   placeholder="Full Name"
                   value={fullName}
                   onChange={(e) => setFullName(e.target.value)}
                   className="w-full bg-magical-900/50 border-b border-magical-gold/30 py-3 pl-10 text-white focus:border-magical-gold outline-none transition-colors placeholder-magical-silver/30"
                   required
                 />
              </div>
            )}

            <div className="relative group/input">
                 <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                   <Mail className="w-5 h-5 text-magical-gold/50" />
                 </div>
                 <input
                   type="email"
                   placeholder="Email Address"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full bg-magical-900/50 border-b border-magical-gold/30 py-3 pl-10 text-white focus:border-magical-gold outline-none transition-colors placeholder-magical-silver/30"
                   required
                 />
            </div>

            <div className="relative group/input">
                 <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                   <Lock className="w-5 h-5 text-magical-gold/50" />
                 </div>
                 <input
                   type="password"
                   placeholder="Password"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full bg-magical-900/50 border-b border-magical-gold/30 py-3 pl-10 text-white focus:border-magical-gold outline-none transition-colors placeholder-magical-silver/30"
                   required
                 />
            </div>

            {message && (
              <div className={`p-3 rounded text-sm text-center ${message.type === 'error' ? 'bg-red-900/20 text-red-200 border border-red-900/50' : 'bg-green-900/20 text-green-200 border border-green-900/50'}`}>
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-magical-gold/10 hover:bg-magical-gold/20 border border-magical-gold/40 text-magical-gold rounded font-serif uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] disabled:opacity-50 flex items-center justify-center gap-2 group/btn"
            >
              {loading ? (
                <Sparkles className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isSignUp ? 'Sign Up' : 'Log In'}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-magical-gold/10 pt-6">
            <button
              onClick={() => { setIsSignUp(!isSignUp); setMessage(null); }}
              className="text-magical-silver/60 hover:text-magical-gold text-sm transition-colors font-sans"
            >
              {isSignUp ? "Already have an account? Log In" : "Need an account? Sign Up"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;