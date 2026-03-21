"use client";

import { BLOG_POSTS } from "@/lib/data/mockData";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs inline-block">03 // Transmissions</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-text-high mb-16 uppercase leading-none">News & Updates</h1>
      </motion.div>

      <div className="flex flex-col gap-8">
        {BLOG_POSTS.map((post, index) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group block border-b border-ghost-border pb-8 hover:border-primary transition-colors cursor-pointer"
          >
            <Link href={`/blog/${post.id}`}>
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-3">
                <time className="text-primary font-mono text-sm tracking-widest">{post.date}</time>
                <h2 className="text-3xl font-display font-bold text-text-high group-hover:text-primary transition-colors">{post.title}</h2>
              </div>
              <p className="text-text-muted text-lg max-w-3xl">{post.excerpt}</p>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
