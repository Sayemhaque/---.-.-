import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Navbar from "./components/Navbar";
import BlogCard from "./components/BlogCard";
import { blogs } from "./constants";

export default function App() {
  const [selectedBlog, setSelectedBlog] = useState<typeof blogs[0] | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <header className="mb-20 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block px-3 py-1 bg-stone-200 rounded-full text-[10px] uppercase font-bold tracking-widest text-stone-600 mb-6"
          >
            ভবিষ্যতের প্রযুক্তি আজই জানুন
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-stone-900 leading-[1.1] mb-8"
          >
            কৃত্তিম বুদ্ধিমত্তা: <br />
            <span className="text-stone-400 italic">নতুন যুগের সূচনা</span>
          </motion.h1 >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-stone-500 max-w-2xl leading-relaxed"
          >
            বাংলায় কৃত্তিম বুদ্ধিমত্তা (AI) এর মৌলিক ধারণা, সুবিধা, অসুবিধা এবং আমাদের জীবনে এর প্রভাব নিয়ে বিস্তারিত আলোচনা।
          </motion.p>
        </header>

        {/* Blog Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard 
              key={blog.id} 
              blog={blog} 
              onClick={() => setSelectedBlog(blog)} 
            />
          ))}
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-stone-200 text-center">
          <p className="text-stone-400 text-sm">
            © ২০২৬ কৃত্তিম-বুদ্ধিমত্তা.পাতা.বাংলা | সকল স্বত্ব সংরক্ষিত
          </p>
        </footer>
      </main>

      {/* Blog Detail Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-stone-900/40 backdrop-blur-sm"
            onClick={() => setSelectedBlog(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors"
              >
                <X className="w-5 h-5 text-stone-600" />
              </button>

              <div className="p-8 md:p-16">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-stone-100 rounded-lg text-stone-600">
                    {selectedBlog.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    {selectedBlog.category}
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-8 leading-tight">
                  {selectedBlog.title}
                </h2>
                <div 
                  className="blog-content text-stone-700 text-lg"
                  dangerouslySetInnerHTML={{ __html: selectedBlog.content }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
