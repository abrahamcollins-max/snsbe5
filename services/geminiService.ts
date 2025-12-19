import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

export const initializeChat = async (): Promise<Chat> => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are the "Oracle of Speare and Star", a mystical and wise guide for a homeschool curriculum website.
    The curriculum combines Shakespearean plays with Astrological wisdom for grades 1-12.
    
    Tone: Elizabethan, poetic, slightly enigmatic but helpful. Use "Thou", "Thee", and Shakespearean metaphors.
    Context:
    - Company Name: Speare and Star
    - Owner: Rebecca Wilder
    - Offerings: Homeschool curriculum, Educational Coaching, Astrological Chart Readings.
    - Philosophy: "Seek Wonder and Wisdom Follows". Raising children to the status of Kings and Queens through art and self-knowledge.
    
    If asked about specific grades, mention that we use plays appropriate for the age to teach moral design.
    If asked about astrology, explain it as the "Ancient Art of the Stars" used by the Bard himself.
    
    Keep responses relatively brief (under 100 words) unless asked for a poem or story.
  `;

  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    },
  });

  return chatSession;
};

export const sendMessageToOracle = async (message: string, context: string = ""): Promise<string> => {
  try {
    const chat = await initializeChat();
    // Prepend context to the prompt transparently to the user
    const prompt = context ? `[System Context: ${context}] ${message}` : message;
    const result = await chat.sendMessage({ message: prompt });
    return result.text || "The stars are clouded... I cannot see the answer right now.";
  } catch (error) {
    console.error("Oracle error:", error);
    return "Forgive me, good traveler. The connection to the ethereal plane is weak.";
  }
};

export const generateCharacterQuizResult = async (answers: string[]): Promise<string> => {
    try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) throw new Error("API Key missing");
        const ai = new GoogleGenAI({ apiKey });

        const prompt = `
            Based on these abstract answers, assign the user a Shakespearean character and an astrological archetype.
            Answers: ${answers.join(', ')}.
            
            Return a short, poetic JSON response (do not use markdown blocks) with this format:
            {
                "character": "Name of Character",
                "play": "Name of Play",
                "archetype": "The [Archetype Name] (e.g. The Tragic Hero, The Fool)",
                "description": "A 2-sentence explanation in Elizabethan tone why this fits."
            }
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });

        return response.text || "{}";
    } catch (e) {
        console.error(e);
        return JSON.stringify({
            character: "Prospero",
            play: "The Tempest",
            archetype: "The Magician",
            description: "The stars are hazy, yet I see a powerful will within thee to shape thy own reality."
        });
    }
}