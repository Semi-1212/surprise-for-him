import React from 'react';
import { Memory } from '../types';
import { HeartIcon } from './Icons';

// --------------------------------------------------------------------------
// 👋 INSTRUCTIONS FOR PHOTOS:
// 1-3. Upload photos of HIM.
// 4.  Upload a photo of YOURSELF.
//
// 1. Upload your photo to a free image host like imgur.com.
// 2. Paste the link inside the quotes for 'imageUrl' below.
// --------------------------------------------------------------------------

// ✅ import images from the same components folder
import sb1 from './sb1.jpg';
import sb2 from './sb2.jpg';
import sb3 from './sb3.jpg';
import sa from './sa.jpg';

const memories: Memory[] = [
  {
    id: 1,
    title: "That Smile I Adore",
    description: "This is one of my favorite pictures of you. Your happiness here is contagious and it reminds me why I fell for you.",
    imageUrl: sb1,
    date: "My Favorite View",
  },
  {
    id: 2,
    title: "In Your Element",
    description: "I love watching you when you are focused and doing what you love. You inspire me so much.",
    imageUrl: sb2,
    date: "Pure Passion",
  },
  {
    id: 3,
    title: "A Moment to Remember",
    description: "Even though I'm not in this picture, I remember this day clearly because you looked so handsome.",
    imageUrl: sb3,
    date: "Unforgettable",
  },
  {
    id: 4,
    title: "Me, Loving You",
    description: "And here is a picture of me. Just a reminder of the one who is praying for your happiness every single day.",
    imageUrl: sa,
    date: "Yours Forever",
  }
];

const MemoryLane: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <HeartIcon className="w-6 h-6 text-gold" />
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-gold to-yellow-200 bg-clip-text text-transparent">
          Why You Are Special
        </h2>
        <HeartIcon className="w-6 h-6 text-gold" />
      </div>

      <div className="space-y-12">
        {memories.map((memory, index) => (
          <div
            key={memory.id}
            className={`flex flex-col md:flex-row gap-6 items-center ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-1/2 relative group">
              <div className="absolute inset-0 bg-gold blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-xl"></div>
              <img
                src={memory.imageUrl}
                alt={memory.title}
                className="relative rounded-xl shadow-2xl w-full h-64 object-cover border-2 border-slate-700 transform transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left">
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                {memory.date}
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-3 text-white">
                {memory.title}
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {memory.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MemoryLane;
