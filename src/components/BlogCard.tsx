import { motion } from "motion/react";
import { blogs } from "../constants";

interface BlogCardProps {
  blog: typeof blogs[0];
  onClick: () => void;
}

export default function BlogCard({ blog, onClick }: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 cursor-pointer hover:shadow-md transition-all"
      onClick={onClick}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-stone-100 rounded-lg text-stone-600">
          {blog.icon}
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
          {blog.category}
        </span>
      </div>
      <h3 className="text-xl font-bold text-stone-800 mb-2 leading-tight">
        {blog.title}
      </h3>
      <p className="text-stone-500 text-sm line-clamp-2">
        {blog.excerpt}
      </p>
      <div className="mt-4 flex items-center text-stone-800 font-medium text-sm">
        আরও পড়ুন →
      </div>
    </motion.div>
  );
}
