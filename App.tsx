
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Feather, BookOpen, User, Archive as ArchiveIcon, Search, Menu, X, ArrowUp } from 'lucide-react';

import HomePage from './pages/HomePage';
import PoemsPage from './pages/PoemsPage';
import PoemDetailPage from './pages/PoemDetailPage';
import AboutPage from './pages/AboutPage';
import ArchivePage from './pages/ArchivePage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'মূল পাতা', path: '/', icon: Home },
    { name: 'কবিতা সমগ্র', path: '/poems', icon: BookOpen },
    { name: 'জীবনকথা', path: '/about', icon: User },
    { name: 'আর্কাইভ', path: '/archive', icon: ArchiveIcon },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#fdfbf7]/80 backdrop-blur-md border-b border-orange-100 no-print">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold font-poetic text-orange-900 flex items-center gap-2">
          <Feather className="w-6 h-6" />
          নাহিদ আল আসাদ পিয়াস
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-orange-700 ${
                location.pathname === link.path ? 'text-orange-800 underline underline-offset-8' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#fdfbf7] border-b border-orange-100 px-4 py-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-gray-700 font-medium p-2 hover:bg-orange-50 rounded-lg"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-stone-900 text-stone-400 py-12 no-print">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <h3 className="font-poetic text-2xl text-stone-200 mb-4">নাহিদ আল আসাদ পিয়াস</h3>
      <p className="max-w-md mx-auto mb-8 text-sm italic">"শব্দের বুনন আর অনুভূতির কারিগর"</p>
      
      <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs">&copy; {new Date().getFullYear()} নাহিদ আল আসাদ পিয়াস। সর্বস্বত্ব সংরক্ষিত।</p>
        <p className="text-xs">ডিজাইন ও ডেভেলপ: কাব্যভূমি টিম</p>
      </div>
      <p className="mt-4 text-[10px] text-stone-600">
        সতর্কবার্তা: কবির অনুমতি ছাড়া কোনো কবিতা বাণিজ্যিকভাবে ব্যবহার করা দণ্ডনীয় অপরাধ।
      </p>
    </div>
  </footer>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col selection:bg-orange-200">
        <Navbar />
        <main className="flex-grow pt-24 pb-12">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/poems" element={<PoemsPage />} />
            <Route path="/poems/:id" element={<PoemDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/archive" element={<ArchivePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
