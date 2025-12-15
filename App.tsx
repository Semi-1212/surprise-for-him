import React, { useState } from 'react';
import Landing from './components/Landing';
import MemoryLane from './components/MemoryLane';
import Quiz from './components/Quiz';
import MessageGenerator from './components/MessageGenerator';
import { HeartIcon } from './components/Icons';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-midnight text-slate-200 overflow-x-hidden">
      {/* Landing Overlay */}
      {!isOpen && <Landing onOpen={() => setIsOpen(true)} />}

      {/* Main Content */}
      <div className={`transition-all duration-1000 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {isOpen && (
          <>
            {/* Header */}
            <header className="pt-20 pb-10 text-center px-4">
              <span className="text-gold text-sm font-bold uppercase tracking-[0.2em]">The Man, The Myth, The Legend</span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mt-4 mb-6 leading-tight">
                May Allah Grant You<br />
                <span className="text-gold">Many Years, Seya'koo</span>
              </h1>
              <p className="max-w-xl mx-auto text-slate-400 text-lg">
                To the one who makes my world brighter. Here is a little collection of us and a surprise powered by magic (and code).
              </p>
            </header>

            {/* Content Sections */}
            <div className="space-y-24 pb-24">
              <MemoryLane />
              
              <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent max-w-4xl mx-auto"></div>
              
              <Quiz />

              <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent max-w-4xl mx-auto"></div>

              <MessageGenerator />
            </div>

            {/* Footer */}
            <footer className="text-center pb-12 px-4">
              <div className="flex items-center justify-center gap-2 text-gold mb-4">
                <HeartIcon className="w-5 h-5 fill-current" />
                <span className="font-serif italic text-lg">Love you always</span>
                <HeartIcon className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-600 text-sm">
                Made with ❤️ & React
              </p>
            </footer>
          </>
        )}
      </div>
    </main>
  );
};

export default App;