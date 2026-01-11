
import React from 'react';
import { POET_BIO } from '../data';
import { Mail, Facebook, Instagram, Twitter, Heart, Sparkles } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-1 space-y-8 sticky top-28">
          <div className="relative group">
            <img 
              src="https://picsum.photos/seed/nahid/800/1000" 
              alt="নাহিদ আল আসাদ পিয়াস" 
              className="rounded-3xl shadow-2xl grayscale group-hover:grayscale-0 transition duration-700"
            />
            <div className="absolute inset-0 border-2 border-orange-200 rounded-3xl m-2 opacity-30"></div>
          </div>
          
          <div className="space-y-4 text-center">
            <h1 className="text-2xl font-poetic font-bold text-stone-800">{POET_BIO.name}</h1>
            <p className="text-stone-500 italic text-sm">কবি ও স্বপ্নদ্রষ্টা</p>
            
            <div className="flex justify-center gap-4 text-stone-400">
              <a href="#" className="hover:text-orange-600 transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-orange-600 transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-orange-600 transition"><Twitter className="w-5 h-5" /></a>
              <a href="mailto:contact@piyas.com" className="hover:text-orange-600 transition"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-12">
          <section>
            <h2 className="text-3xl font-poetic text-stone-800 mb-6 flex items-center gap-3">
              <Heart className="text-orange-500 w-6 h-6" /> হৃদয়ের কথা
            </h2>
            <div className="prose prose-stone lg:prose-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                আমার জন্ম এক শান্ত মফস্বল শহরে, যেখানে বিকেলগুলো দীর্ঘ ছিল আর সন্ধ্যাগুলো আসত একরাশ রূপকথা নিয়ে। ছোটবেলা থেকেই আমি চারপাশের নৈশব্দ্যকে অনুভব করতে পারতাম। যখন সমবয়সীরা মাঠে খেলায় মত্ত, আমি তখন নদীর ঘাটে বসে দেখতাম বাতাসের সাথে জলের মিতালী।
              </p>
              <p>
                কবিতার সাথে আমার সখ্যতা আসলে জীবনকে আরও নিবিড়ভাবে দেখার চেষ্টা থেকেই। আমার শব্দগুলো হয়তো সাধারণ, কিন্তু তাতে মিশে আছে অগণিত সাধারণ মানুষের না বলা দীর্ঘশ্বাস। আমি বিশ্বাস করি, একটি সঠিক শব্দ অনেক সময় একটি থমকে যাওয়া জীবনকে পূর্ণতা দিতে পারে।
              </p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
            <h2 className="text-2xl font-poetic text-stone-800 mb-6 flex items-center gap-3">
              <Sparkles className="text-orange-400 w-6 h-6" /> অনুপ্রেরণা ও দর্শন
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed italic border-l-4 border-orange-200 pl-6 py-2">
              "{POET_BIO.philosophy}"
            </p>
            <p className="text-stone-600 leading-relaxed">
              আমার লেখার মূল অনুপ্রেরণা জীবন নিজেই। মানুষের ভাঙা-গড়ার খেলা, প্রেমের দহন আর নিঃস্বার্থ দেশপ্রেম আমার কলমের কালিতে প্রাণ পায়। প্রকৃতির প্রতিটি ঋতু আমার মনে ভিন্ন ভিন্ন কাব্যের ঝংকার তোলে।
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-poetic text-stone-800 mb-6">ভবিষ্যৎ পরিকল্পনা</h2>
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 text-stone-600">
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-orange-500 font-bold">•</span> 
                  খুব শীঘ্রই প্রথম কাব্যগ্রন্থ "ছায়ার আল্পনা" পাঠকদের হাতে তুলে দেওয়ার স্বপ্ন দেখি।
                </li>
                <li className="flex gap-3">
                  <span className="text-orange-500 font-bold">•</span> 
                  তরুণ লেখকদের নিয়ে একটি নিয়মিত কাব্য আসর গড়ে তোলার ইচ্ছে আছে।
                </li>
                <li className="flex gap-3">
                  <span className="text-orange-500 font-bold">•</span> 
                  কবিতার অডিও ভিজ্যুয়াল নিয়ে নতুন কিছু করার পরিকল্পনা করছি।
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
