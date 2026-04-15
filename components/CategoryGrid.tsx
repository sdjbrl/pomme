"use client";

import { motion } from "framer-motion";
import CategorySection from "./CategorySection";
import type { CategoryMeta } from "@/types/product";

interface CategoryGridProps {
  categories: CategoryMeta[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section className="py-20 px-6 bg-white" aria-label="Nos categories">
      <div className="max-w-[1200px] mx-auto">
        <motion.h2
          className="text-[#1d1d1f] text-[40px] md:text-[48px] font-bold tracking-tight mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          Explorer.
        </motion.h2>

        {/* Two-column grid for categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First category spans full width */}
          <div className="md:col-span-2">
            <CategorySection
              category={categories[0]}
              variant="dark"
            />
          </div>
          {categories.slice(1, 3).map((cat, i) => (
            <CategorySection
              key={cat.slug}
              category={cat}
              variant={i % 2 === 0 ? "light" : "dark"}
            />
          ))}
          {categories.slice(3, 5).map((cat, i) => (
            <CategorySection
              key={cat.slug}
              category={cat}
              variant={i % 2 === 0 ? "dark" : "light"}
            />
          ))}
          {categories.slice(5).map((cat) => (
            <CategorySection key={cat.slug} category={cat} variant="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
