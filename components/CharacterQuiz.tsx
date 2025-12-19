import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import ScrollButton from './ScrollButton';
import { generateCharacterQuizResult } from '../services/geminiService';

interface CharacterQuizProps {
  isOpen: boolean;
  onClose: () => void;
}

const CharacterQuiz: React.FC<CharacterQuizProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const questions = [
    {
      q: "In the face of betrayal, what calls to your heart?",
      options: ["Revenge, cold and swift", "Forgiveness and peace", "To flee into the wild", "To laugh at the absurdity"]
    },
    {
      q: "Which celestial body guides your path?",
      options: ["The burning Sun (Glory)", "The shifting Moon (Emotion)", "The distant Stars (Fate)", "The wandering Comet (Change)"]
    },
    {
      q: "What is your greatest weapon?",
      options: ["My Sword", "My Wit", "My Silence", "My Love"]
    }
  ];

  const handleAnswer = async (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setLoading(true);
      const jsonStr = await generateCharacterQuizResult(newAnswers);
      // Clean up JSON string if necessary (Gemini sometimes adds markdown blocks)
      const cleanJson = jsonStr.replace(/```json|```/g, '');
      try {
          setResult(JSON.parse(cleanJson));
      } catch {
          setResult({
              character: "The Unknown Player",
              play: "Life's Stage",
              archetype: "The Mystery",
              description: "The stars are unusually quiet, but your spirit shines bright nonetheless."
          });
      }
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-magical-950/90 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-lg bg-magical-900 border border-magical-gold/30 rounded-lg p-8 shadow-[0_0_50px_rgba(255,215,0,0.2)] animate-float">
        <button onClick={onClose} className="absolute top-4 right-4 text-magical-silver hover:text-white">
          <X />
        </button>

        {!result ? (
            !loading ? (
                <div className="text-center space-y-8">
                    <h2 className="font-serif text-3xl text-magical-gold">Question {step + 1}</h2>
                    <p className="font-serif text-xl text-white italic">{questions[step].q}</p>
                    <div className="grid gap-4">
                        {questions[step].options.map((opt, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleAnswer(opt)}
                                className="p-4 rounded border border-magical-gold/20 hover:bg-magical-gold/10 hover:border-magical-gold transition-all text-magical-lavender font-sans"
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-20">
                    <Sparkles className="w-12 h-12 text-magical-gold mx-auto animate-spin-slow mb-6" />
                    <p className="font-serif text-xl text-white animate-pulse">Consulting the Star Charts...</p>
                </div>
            )
        ) : (
            <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-magical-gold/10 rounded-full mx-auto flex items-center justify-center border border-magical-gold/40">
                    <Sparkles className="w-10 h-10 text-magical-gold" />
                </div>
                <h2 className="font-serif text-sm uppercase tracking-widest text-magical-silver">You are</h2>
                <h1 className="font-serif text-4xl text-shimmer">{result.character}</h1>
                <p className="font-script text-2xl text-magical-gold">{result.play}</p>
                
                <div className="bg-magical-950/50 p-6 rounded border border-magical-gold/10">
                    <h3 className="text-magical-rose font-serif mb-2">{result.archetype}</h3>
                    <p className="text-magical-lavender/80 italic font-sans text-sm leading-relaxed">"{result.description}"</p>
                </div>

                <div className="pt-4">
                    <ScrollButton label="Close" onClick={onClose} />
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default CharacterQuiz;