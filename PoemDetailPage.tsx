
import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Copy, Download, Share2, Sun, Moon, Type, Plus, Minus, ArrowLeft, Heart } from 'lucide-react';
import { POEMS } from '../data';

const PoemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const poem = POEMS.find(p => p.id === id);

  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(20);
  const [lineSpacing, setLineSpacing] = useState(1.8);
  const [isCopied, setIsCopied] = useState(false);

  if (!poem) return <Navigate to="/poems" replace />;

  const handleCopy = () => {
    const textToCopy = `${poem.title}\n\n${poem.content}\n\n— নাহিদ আল আসাদ পিয়াস\nউৎস: কাব্যভূমি (নাহিদ আল আসাদ পিয়াসের অফিসিয়াল ওয়েবসাইট)`;
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: poem.title,
        text: `নাহিদ আল আসাদ পিয়াসের কবিতা: ${poem.title}`,
        url: window.location.href,
      });
    } else {
      alert('ইউআরএল কপি করা হয়েছে: ' + window.location.href);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-stone-900 text-stone-300' : 'bg-[#fdfbf7] text-stone-800'}`}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        
        {/* Reader Controls (Sticky) */}
        <div className="no-print sticky top-24 z-50 bg-inherit/90 backdrop-blur py-4 border-b border-stone-200/20 mb-12 flex flex-wrap justify-between items-center gap-4">
          <Link to="/poems" className="flex items-center gap-2 text-sm hover:text-orange-500 transition">
            <ArrowLeft className="w-4 h-4" /> ফিরে যান
          </Link>
          
          <div className="flex items-center gap-4 bg-stone-100 dark:bg-stone-800 p-1 rounded-full px-4">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-full transition">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="h-4 w-[1px] bg-stone-300 dark:bg-stone-600"></div>
            <div className="flex items-center gap-2">
              <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-full">
                <Minus className="w-3 h-3" />
              </button>
              <Type className="w-4 h-4" />
              <button onClick={() => setFontSize(Math.min(32, fontSize + 2))} className="p-2 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-full">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={handleCopy} className={`p-3 rounded-full transition flex items-center gap-2 ${isCopied ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'}`}>
              <Copy className="w-4 h-4" /> {isCopied ? 'কপি হয়েছে' : 'কপি'}
            </button>
            <button onClick={handleDownload} className="p-3 bg-stone-100 dark:bg-stone-800 rounded-full hover:bg-stone-200 dark:hover:bg-stone-700 transition">
              <Download className="w-4 h-4" />
            </button>
            <button onClick={handleShare} className="p-3 bg-stone-100 dark:bg-stone-800 rounded-full hover:bg-stone-200 dark:hover:bg-stone-700 transition">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Poem Content */}
        <article className="animate-in fade-in zoom-in-95 duration-700 print:bg-white print:text-black">
          <header className="text-center mb-16">
            <span className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4 block">
              {poem.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-poetic font-bold mb-6">
              {poem.title}
            </h1>
            <p className="text-stone-400 dark:text-stone-500 italic">
              — নাহিদ আল আসাদ পিয়াস
            </p>
          </header>

          <div 
            className="poem-content font-poetic mx-auto text-center"
            style={{ 
              fontSize: `${fontSize}px`, 
              lineHeight: lineSpacing,
              maxWidth: '600px'
            }}
          >
            {poem.content}
          </div>

          <footer className="mt-20 pt-10 border-t border-stone-200 dark:border-stone-800 text-center space-y-4">
            <p className="text-xs text-stone-400 italic">
              রচনাকাল: {new Date(poem.date).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <div className="flex justify-center gap-6 no-print">
               <div className="flex items-center gap-2 text-sm text-stone-500">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" /> ২৫ জন ভালোবেসেছেন
               </div>
            </div>
            <p className="text-sm text-stone-500 dark:text-stone-600 no-print">
              © নাহিদ আল আসাদ পিয়াস। অনুমতি ব্যতীত পুনঃপ্রকাশ নিষিদ্ধ।
            </p>
          </footer>
        </article>

        {/* Navigation */}
        <div className="mt-16 pt-8 no-print flex justify-between">
          {/* Simple relative next/prev could be added here */}
        </div>
      </div>
    </div>
  );
};

export default PoemDetailPage;
