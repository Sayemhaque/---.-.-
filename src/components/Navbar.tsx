import { motion } from "motion/react";
import { Brain } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-stone-50/80 backdrop-blur-md border-bottom border-stone-200">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-stone-900" />
          <span className="text-xl font-bold tracking-tight text-stone-900">
            কৃত্তিম-বুদ্ধিমত্তা<span className="text-stone-400">.পাতা.বাংলা</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">হোম</a>
          <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">ব্লগ</a>
          <a href="#" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">সম্পর্কে</a>
          <button className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition-colors">
            সাবস্ক্রাইব
          </button>
        </div>
      </div>
    </nav>
  );
}
