
import React from 'react';
import { TIMELINE, POEMS } from '../data';
import { Calendar, History, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArchivePage: React.FC = () => {
  // Group poems by year
  const poemsByYear = POEMS.reduce((acc, poem) => {
    const year = new Date(poem.date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(poem);
    return acc;
  }, {} as Record<string, typeof POEMS>);

  const years = Object.keys(poemsByYear).sort((a, b) => b.localeCompare(a));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-16">
        <h1 className="text-4xl font-poetic text-stone-800 mb-4 flex items-center justify-center gap-3">
          <History className="text-orange-800" /> কাব্যযাত্রা ও আর্কাইভ
        </h1>
        <p className="text-stone-500 italic">সময়ের স্রোতে শব্দের বিবর্তন</p>
      </header>

      {/* Timeline */}
      <section className="mb-24">
        <h2 className="text-2xl font-poetic text-stone-800 mb-12 text-center underline underline-offset-8 decoration-orange-200">টাইমলাইন</h2>
        <div className="relative border-l-2 border-stone-200 ml-4 md:ml-24 space-y-12 pb-8">
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative pl-8 md:pl-16">
              <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-orange-700 border-4 border-white shadow-sm"></div>
              <div className="absolute -left-20 top-0 hidden md:block text-orange-900 font-bold text-lg">
                {item.year}
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition">
                <span className="md:hidden block text-orange-900 font-bold mb-2">{item.year}</span>
                <h3 className="text-xl font-poetic text-stone-800 mb-2">{item.milestone}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Yearly Archive */}
      <section>
        <h2 className="text-2xl font-poetic text-stone-800 mb-12 text-center underline underline-offset-8 decoration-orange-200">বছরভিত্তিক কবিতা</h2>
        <div className="space-y-16">
          {years.map(year => (
            <div key={year} className="relative">
              <div className="flex items-center gap-4 mb-8">
                <Calendar className="text-orange-300 w-5 h-5" />
                <h3 className="text-3xl font-poetic text-stone-400">{year}</h3>
                <div className="flex-grow h-[1px] bg-stone-100"></div>
              </div>
              <div className="grid gap-4">
                {poemsByYear[year].map(poem => (
                  <Link 
                    key={poem.id}
                    to={`/poems/${poem.id}`}
                    className="flex justify-between items-center p-4 bg-white border border-stone-50 rounded-xl hover:bg-orange-50 hover:border-orange-100 transition group"
                  >
                    <div className="flex items-center gap-4">
                       <Clock className="w-4 h-4 text-stone-300 group-hover:text-orange-400" />
                       <span className="font-poetic text-lg text-stone-700 group-hover:text-stone-900">{poem.title}</span>
                    </div>
                    <span className="text-xs text-stone-400 uppercase tracking-widest">{poem.category}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-24 text-center">
        <div className="inline-block p-10 bg-orange-50 rounded-full">
           <p className="text-stone-400 italic max-w-sm">"পথ চলা শেষ হয়নি এখনো, নতুন কোনো এক ভোরে হয়তো আবার দেখা হবে নতুন এক কাব্যযাত্রায়..."</p>
        </div>
      </div>
    </div>
  );
};

export default ArchivePage;
