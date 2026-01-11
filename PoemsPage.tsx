
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart } from 'lucide-react';
import { POEMS } from '../data';
import { Category } from '../types';

const CATEGORIES: (Category | 'সব')[] = ['সব', 'প্রেম', 'বিরহ', 'জীবন', 'দেশ', 'আত্মা', 'প্রকৃতি'];

const PoemsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<(Category | 'সব')>('সব');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorite_poems');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const newFavs = favorites.includes(id) 
      ? favorites.filter(fid => fid !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('favorite_poems', JSON.stringify(newFavs));
  };

  const filteredPoems = useMemo(() => {
    return POEMS.filter(poem => {
      const matchesSearch = poem.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          poem.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'সব' || poem.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-poetic text-stone-800 mb-4">কবিতা সমগ্র</h1>
        <p className="text-stone-500 italic max-w-lg mx-auto">
          শব্দের ভাঁজে খুঁজে নিন আপনার হৃদয়ের সাথে মিশে যাওয়া অনুভূতিগুলো
        </p>
      </header>

      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 mb-12 flex flex-col md:flex-row gap-6 items-center sticky top-20 z-40 bg-white/90 backdrop-blur">
        <div className="relative w-full md:flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="শিরোনাম বা কবিতার কথা দিয়ে খুঁজুন..."
            className="w-full pl-12 pr-4 py-3 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                selectedCategory === cat 
                ? 'bg-orange-800 text-white shadow-md' 
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredPoems.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPoems.map(poem => (
            <Link 
              key={poem.id} 
              to={`/poems/${poem.id}`}
              className="group bg-white p-6 border border-stone-100 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              <button 
                onClick={(e) => toggleFavorite(e, poem.id)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full hover:bg-orange-50 transition"
              >
                <Heart className={`w-5 h-5 ${favorites.includes(poem.id) ? 'fill-red-500 text-red-500' : 'text-stone-300'}`} />
              </button>
              
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold uppercase tracking-widest mb-4">
                {poem.category}
              </span>
              <h3 className="text-xl font-poetic text-stone-800 mb-3 group-hover:text-orange-900">{poem.title}</h3>
              <p className="text-stone-500 line-clamp-4 italic mb-6 leading-relaxed text-sm">
                {poem.content}
              </p>
              <div className="flex justify-between items-center text-[10px] text-stone-400 font-medium">
                <span>{new Date(poem.date).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span className="text-orange-700 font-bold opacity-0 group-hover:opacity-100 transition">পড়ুন &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-stone-50 rounded-3xl border border-dashed border-stone-200">
          <p className="text-stone-400 italic">দুঃখিত, আপনার খোঁজা শব্দটি দিয়ে কোনো কবিতা পাওয়া যায়নি।</p>
        </div>
      )}
    </div>
  );
};

export default PoemsPage;
