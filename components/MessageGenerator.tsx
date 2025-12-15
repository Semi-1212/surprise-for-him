import React, { useState } from 'react';
import { generateAppreciationMessage } from '../services/geminiService';
import { MessageTone } from '../types';
import { SparklesIcon } from './Icons';

const MessageGenerator: React.FC = () => {
  const [traits, setTraits] = useState('');
  const [tone, setTone] = useState<MessageTone>(MessageTone.ROMANTIC);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!traits.trim()) return;
    
    setIsLoading(true);
    setGeneratedMessage('');
    
    // Simulate a small delay for dramatic effect if API is too fast
    const minDelay = new Promise(resolve => setTimeout(resolve, 1500));
    
    const [msg] = await Promise.all([
        generateAppreciationMessage("Seya'koo", traits, tone),
        minDelay
    ]);

    setGeneratedMessage(msg);
    setIsLoading(false);
  };

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-1 rounded-2xl shadow-2xl border border-slate-700">
        <div className="bg-midnight rounded-xl p-6 md:p-10">
          <div className="flex items-center gap-2 mb-6 text-gold">
            <SparklesIcon className="w-6 h-6" />
            <h2 className="text-2xl font-bold text-white">AI Love Letter Generator</h2>
          </div>
          
          <p className="text-slate-400 mb-6">
            Tell the AI a few things about Seya'koo (e.g., "he loves pizza," "he works hard," "he gives great hugs"), 
            and it will write a custom love note for you to read to him!
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                What makes him special?
              </label>
              <textarea
                value={traits}
                onChange={(e) => setTraits(e.target.value)}
                placeholder="e.g. He always makes me coffee, he loves football, he has the cutest laugh..."
                className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.values(MessageTone).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      tone === t 
                        ? 'bg-gold text-midnight' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !traits}
              className={`w-full py-3 rounded-lg font-bold text-lg mt-4 flex items-center justify-center gap-2 transition-all ${
                isLoading || !traits
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-gold hover:bg-goldhover text-midnight hover:shadow-lg hover:shadow-gold/20'
              }`}
            >
              {isLoading ? (
                <>
                  <SparklesIcon className="w-5 h-5 animate-spin" />
                  Generating Magic...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5" />
                  Write Message
                </>
              )}
            </button>
          </div>

          {generatedMessage && (
            <div className="mt-8 animate-fade-in p-6 bg-slate-800/50 rounded-lg border border-gold/30">
              <h3 className="text-gold text-sm font-bold uppercase tracking-widest mb-4">Generated Note</h3>
              <p className="text-lg leading-relaxed text-slate-200 italic font-serif">
                "{generatedMessage}"
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MessageGenerator;