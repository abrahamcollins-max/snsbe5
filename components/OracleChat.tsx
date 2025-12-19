import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { sendMessageToOracle } from '../services/geminiService';
import { Page } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'oracle';
  text: string;
}

interface OracleChatProps {
    currentPage?: Page;
}

const OracleChat: React.FC<OracleChatProps> = ({ currentPage = Page.HOME }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'oracle', text: 'Greetings, traveler. I am the Oracle of these stars. What wonder dost thou seek?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
        scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Pass the current page as context
      const context = `User is currently viewing the ${currentPage} page.`;
      const responseText = await sendMessageToOracle(userMessage.text, context);
      const oracleMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'oracle',
        text: responseText
      };
      setMessages(prev => [...prev, oracleMessage]);
    } catch (error) {
      // Error handled in service
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end flex-col gap-4 pointer-events-none">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="pointer-events-auto bg-magical-900 border border-magical-gold/30 rounded-full md:rounded-lg shadow-[0_0_50px_rgba(48,43,99,0.8)] w-80 md:w-96 flex flex-col h-[500px] overflow-hidden transition-all duration-500 origin-bottom-right animate-[unroll_0.5s_ease-out_forwards] backdrop-blur-md">
          {/* Header */}
          <div className="bg-magical-800 p-3 border-b border-magical-gold/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-magical-gold animate-spin-slow" />
              <h3 className="font-serif text-magical-lavender font-bold tracking-widest">The Oracle</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-magical-silver hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-magical-900/90 scrollbar-thin scrollbar-thumb-magical-gold/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm font-sans leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-magical-700 text-white rounded-br-none border border-magical-700'
                      : 'bg-magical-800/80 text-magical-lavender rounded-bl-none border border-magical-gold/20 italic'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-magical-800/80 p-3 rounded-lg rounded-bl-none border border-magical-gold/20">
                   <div className="flex gap-1">
                     <span className="w-2 h-2 bg-magical-gold rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                     <span className="w-2 h-2 bg-magical-gold rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                     <span className="w-2 h-2 bg-magical-gold rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                   </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-magical-800 border-t border-magical-gold/20 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask of the stars..."
              className="flex-1 bg-magical-900 border border-magical-gold/30 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-magical-gold font-sans placeholder-magical-silver/50"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              className="bg-magical-gold/20 hover:bg-magical-gold/40 text-magical-gold p-2 rounded transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Crystal Ball Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto group relative w-16 h-16 md:w-20 md:h-20 rounded-full focus:outline-none transition-transform hover:scale-110 duration-300"
        >
          {/* Orb Container */}
          <div className="absolute inset-0 rounded-full overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.3)] bg-magical-800/50 backdrop-blur-sm border border-magical-gold/30 animate-float">
             {/* Inner Swirl */}
             <div className="absolute inset-[-50%] bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.2),transparent)] animate-spin-slow"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-spin-reverse-slow mix-blend-overlay"></div>
             
             {/* Highlights */}
             <div className="absolute top-2 left-3 w-4 h-2 bg-white/40 blur-[2px] rounded-full transform -rotate-45"></div>
             <div className="absolute bottom-2 right-3 w-2 h-1 bg-white/20 blur-[1px] rounded-full transform -rotate-45"></div>

             {/* Icon */}
             <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-magical-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.8)] opacity-80 group-hover:opacity-100 transition-opacity" />
             </div>
          </div>
          
          {/* Outer Ring */}
          <div className="absolute -inset-2 border border-dashed border-magical-gold/20 rounded-full animate-spin-slow pointer-events-none"></div>
        </button>
      )}
    </div>
  );
};

export default OracleChat;