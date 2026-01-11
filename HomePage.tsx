
import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, Book, ArrowRight } from 'lucide-react';
import { POEMS, POET_BIO } from '../data';

const HomePage: React.FC = () => {
  const featuredPoems = POEMS.filter(p => p.featured);
  const todaysPoem = POEMS[Math.floor(Math.random() * POEMS.length)];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 text-center py-12">
        <Quote className="w-12 h-12 text-orange-200 mx-auto mb-6 opacity-60" />
        <h1 className="text-4xl md:text-6xl font-poetic font-bold text-stone-800 mb-8 leading-tight">
          কবিতা হলো আত্মার <span className="text-orange-700 italic">নিঃশব্দ হাহাকার</span>
        </h1>
        <p className="text-xl text-stone-600 leading-relaxed mb-12 italic">
          "{POET_BIO.shortIntro}"
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/poems" className="px-8 py-3 bg-stone-800 text-white rounded-full hover:bg-stone-700 transition flex items-center gap-2">
            কবিতা পড়ুন <Book className="w-4 h-4" />
          </Link>
          <Link to="/about" className="px-8 py-3 border border-stone-300 text-stone-700 rounded-full hover:bg-stone-50 transition">
            কবির পরিচয়
          </Link>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-orange-50 py-20 border-y border-orange-100">
        <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-poetic text-stone-800 mb-6">কাব্যদর্শন</h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              {POET_BIO.philosophy}
            </p>
            <p className="text-lg text-stone-600 italic">
              — নাহিদ আল আসাদ পিয়াস
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/poet/600/600" 
              alt="Nature Inspiration" 
              className="rounded-2xl shadow-xl grayscale hover:grayscale-0 transition duration-1000"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200 rounded-full -z-10 opacity-30"></div>
          </div>
        </div>
      </section>

      {/* Featured Poems */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-orange-700 font-medium tracking-widest uppercase text-xs">সৃজনশীলতা</span>
            <h2 className="text-3xl font-poetic text-stone-800 mt-2">নির্বাচিত কবিতা</h2>
          </div>
          <Link to="/poems" className="text-orange-700 hover:underline flex items-center gap-1 font-medium">
            সব কবিতা দেখুন <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPoems.map(poem => (
            <Link 
              key={poem.id} 
              to={`/poems/${poem.id}`}
              className="group bg-white p-8 border border-stone-100 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <span className="text-xs text-orange-400 font-bold mb-4 block uppercase tracking-tighter">{poem.category}</span>
              <h3 className="text-2xl font-poetic text-stone-800 mb-4 group-hover:text-orange-800 transition">{poem.title}</h3>
              <p className="text-stone-500 line-clamp-3 mb-6 italic leading-relaxed">
                {poem.content}
              </p>
              <div className="flex items-center text-xs text-stone-400 gap-2">
                <span>{new Date(poem.date).toLocaleDateString('bn-BD')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Today's Selection */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-stone-900 text-stone-300 p-10 md:p-16 rounded-3xl relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-transparent to-orange-500"></div>
          <span className="bg-orange-800/30 text-orange-400 px-4 py-1 rounded-full text-xs mb-6 inline-block">আজকের বিশেষ কবিতা</span>
          <h2 className="text-3xl md:text-4xl font-poetic text-white mb-8">{todaysPoem.title}</h2>
          <p className="text-lg md:text-xl font-poetic leading-loose mb-10 whitespace-pre-wrap italic">
            {todaysPoem.content.split('\n').slice(0, 4).join('\n')}...
          </p>
          <Link 
            to={`/poems/${todaysPoem.id}`}
            className="inline-block border-b border-orange-500 text-orange-500 hover:text-white transition pb-1"
          >
            পুরোটা পড়ুন
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
