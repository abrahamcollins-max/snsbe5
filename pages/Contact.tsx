import React, { useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown, Sparkles } from 'lucide-react';
import ScrollButton from '../components/ScrollButton';

const Contact: React.FC = () => {
  return (
    <div className="pt-40 px-6 min-h-screen max-w-5xl mx-auto pb-24">
      <h1 className="font-serif text-5xl md:text-6xl text-white mb-16 text-center tracking-tight text-shimmer">Contact Us</h1>
      
      {/* Contact Grid */}
      <div className="grid md:grid-cols-2 gap-16 bg-magical-950/60 p-8 md:p-16 rounded-sm border border-magical-gold/20 backdrop-blur-md shadow-2xl relative overflow-hidden mb-24">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-magical-gold/5 rounded-bl-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-magical-gold/5 rounded-tr-full pointer-events-none"></div>

        {/* Contact Info */}
        <div className="space-y-12 relative z-10 flex flex-col justify-center">
          <div className="border-l-2 border-magical-gold/30 pl-6">
             <h3 className="font-serif text-3xl text-magical-gold mb-3">Get in Touch</h3>
             <p className="text-magical-lavender/70 italic font-serif text-lg">We await your correspondence.</p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 text-magical-lavender group">
                <div className="w-12 h-12 bg-transparent flex items-center justify-center border border-magical-gold/20 rounded-full group-hover:border-magical-gold/60 transition-colors shrink-0">
                    <Mail className="text-magical-gold/80 w-5 h-5" />
                </div>
                <span className="font-sans text-lg tracking-wide break-all">TheatreofAstrology@gmail.com</span>
            </div>
            <div className="flex items-center gap-6 text-magical-lavender group">
                <div className="w-12 h-12 bg-transparent flex items-center justify-center border border-magical-gold/20 rounded-full group-hover:border-magical-gold/60 transition-colors shrink-0">
                    <Phone className="text-magical-gold/80 w-5 h-5" />
                </div>
                <span className="font-sans text-lg tracking-wide">303-888-0205</span>
            </div>
            <div className="flex items-center gap-6 text-magical-lavender group">
                <div className="w-12 h-12 bg-transparent flex items-center justify-center border border-magical-gold/20 rounded-full group-hover:border-magical-gold/60 transition-colors shrink-0">
                    <MapPin className="text-magical-gold/80 w-5 h-5" />
                </div>
                <span className="font-sans text-lg tracking-wide">Based in the Ether (Online)</span>
            </div>
          </div>

          <p className="text-lg text-magical-silver/40 font-serif italic mt-auto">
            "I will tell you who you are." <br/> <span className="text-xs uppercase tracking-widest text-magical-gold/60 not-italic mt-2 block">— Twelfth Night</span>
          </p>
        </div>

        {/* Form - Styled like a ledger/letter */}
        <form className="space-y-8 relative z-10 bg-magical-900/20 p-8 rounded-sm border border-magical-gold/10" onSubmit={(e) => e.preventDefault()}>
          <div className="group">
            <label className="block text-xs font-serif text-magical-gold/70 uppercase tracking-widest mb-2 group-hover:text-magical-gold transition-colors">Name</label>
            <input type="text" className="w-full bg-transparent border-b border-magical-gold/30 py-3 text-white focus:border-magical-gold outline-none transition-all placeholder-transparent" placeholder="Name" />
          </div>
          <div className="group">
            <label className="block text-xs font-serif text-magical-gold/70 uppercase tracking-widest mb-2 group-hover:text-magical-gold transition-colors">Email</label>
            <input type="email" className="w-full bg-transparent border-b border-magical-gold/30 py-3 text-white focus:border-magical-gold outline-none transition-all placeholder-transparent" placeholder="Email" />
          </div>
          <div className="group">
            <label className="block text-xs font-serif text-magical-gold/70 uppercase tracking-widest mb-2 group-hover:text-magical-gold transition-colors">Message</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-magical-gold/30 py-3 text-white focus:border-magical-gold outline-none transition-all resize-none placeholder-transparent" placeholder="Message"></textarea>
          </div>
          
          <div className="pt-6 flex justify-end">
             <ScrollButton label="Send Message" className="w-full" type="submit" />
          </div>
        </form>
      </div>

      {/* FAQ Section */}
      <FAQSection />

    </div>
  );
};

const FAQSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            q: "Is previous theater experience required for students?",
            a: "Not at all. The curriculum is designed to meet students where they are, whether they are natural performers or shy introverts. We focus on 'Moral Design' first—using theater as a tool for character development rather than just technical skill."
        },
        {
            q: "How is astrology integrated into the curriculum?",
            a: "We use astrology as an archetypal framework. For example, when studying 'Henry V', we look at the archetype of Mars (Action and Courage). It serves as a psychological tool for analyzing characters and understanding human nature, rather than predictive fortune-telling."
        },
        {
            q: "Is Speare and Star a secular or religious curriculum?",
            a: "It is a mystery curriculum, focused on universal truths found in nature and art. It respects the divine mystery but is not tied to any specific religious dogma. Families of various faiths have found it enriching."
        },
        {
            q: "What is the expected weekly time commitment?",
            a: "For the core curriculum, we recommend 2-3 hours per week. This includes reading the play, engaging with the astrological workbook, and rehearsing selected monologues."
        },
        {
            q: "Do I need to buy books for every play?",
            a: "While we provide digital excerpts and study guides, we highly recommend purchasing a physical copy of the complete works or individual editions for the tactile experience of reading the Bard."
        }
    ];

    return (
        <div className="max-w-3xl mx-auto">
             <div className="text-center mb-12">
                <Sparkles className="w-6 h-6 text-magical-gold mx-auto mb-4 animate-spin-slow" />
                <h2 className="font-serif text-3xl text-parchment">Frequently Asked Mysteries</h2>
             </div>

             <div className="space-y-4">
                 {faqs.map((item, idx) => (
                     <div 
                        key={idx}
                        className={`
                            border border-magical-gold/20 rounded-lg overflow-hidden transition-all duration-500
                            ${openIndex === idx ? 'bg-magical-900/60 shadow-[0_0_20px_rgba(255,215,0,0.1)]' : 'bg-magical-950/40 hover:bg-magical-900/40'}
                        `}
                     >
                        <button 
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                        >
                            <span className={`font-serif text-lg tracking-wide transition-colors ${openIndex === idx ? 'text-magical-gold' : 'text-magical-lavender'}`}>
                                {item.q}
                            </span>
                            <ChevronDown className={`w-5 h-5 text-magical-gold transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} />
                        </button>

                        <div 
                            className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="p-6 pt-0 text-magical-silver/80 font-sans leading-relaxed border-t border-magical-gold/10 mt-2">
                                {item.a}
                            </div>
                        </div>
                     </div>
                 ))}
             </div>
        </div>
    );
};

export default Contact;