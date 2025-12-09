import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion } from 'framer-motion';
import { Sparkles, Loader2, Quote } from 'lucide-react';

// NOTE: In a real production app, move API keys to backend proxy.
// For this demo, we assume process.env.API_KEY is available.
const API_KEY = process.env.API_KEY || '';

export const DailyVerseAI: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    if (!API_KEY) {
      setError('API Key is missing. Please check configuration.');
      return;
    }

    setLoading(true);
    setError('');
    setContent('');

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const model = 'gemini-2.5-flash';
      
      const prompt = `Provide a short, encouraging Christian bible verse and a 1-sentence thought about "${topic}". Format as JSON with keys: "verse" (text + reference) and "thought". Keep it uplifting.`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
      });

      const text = response.text;
      if (text) {
        const json = JSON.parse(text);
        setContent(json);
      }
    } catch (err) {
      console.error(err);
      setError('Could not connect to spiritual guidance at this moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inspiration" className="py-24 px-6 relative bg-eternal-blue/10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-eternal-blue/20 px-4 py-2 rounded-full mb-6 border border-eternal-blue/30">
             <Sparkles className="w-4 h-4 text-eternal-gold" />
             <span className="text-sm font-semibold text-eternal-gold">AI Spiritual Companion</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
            Find Clarity in <span className="text-eternal-red italic">The Word</span>
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Feeling anxious, joyful, or uncertain? Enter your emotion or a topic below to receive a personalized verse and encouraging thought powered by Gemini.
          </p>
        </motion.div>

        <div className="relative max-w-lg mx-auto mb-12 group">
          <div className="absolute inset-0 bg-gradient-to-r from-eternal-red to-blue-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
          <div className="relative bg-eternal-navy rounded-full p-2 flex items-center border border-white/10 shadow-2xl">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Peace, Anxiety, Hope..."
              className="flex-1 bg-transparent border-none outline-none text-white px-6 placeholder-gray-500 font-sans"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white text-eternal-navy px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors disabled:opacity-70 flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Reveal'}
            </button>
          </div>
        </div>

        {error && <p className="text-red-400 mb-6">{error}</p>}

        {content && (
           <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-gradient-to-br from-eternal-blue/40 to-eternal-navy border border-white/5 p-10 rounded-[2.5rem] relative overflow-hidden"
           >
              <Quote className="absolute top-8 left-8 text-white/5 w-24 h-24 rotate-180" />
              <div className="relative z-10">
                  <h3 className="text-2xl font-serif text-white mb-4 leading-relaxed">
                    "{(content as any).verse}"
                  </h3>
                  <div className="h-px w-24 bg-eternal-red mx-auto my-6" />
                  <p className="text-gray-300 font-sans tracking-wide">
                    {(content as any).thought}
                  </p>
              </div>
           </motion.div>
        )}
      </div>
    </section>
  );
};
