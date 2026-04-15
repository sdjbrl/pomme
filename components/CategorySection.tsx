"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { CategoryMeta } from "@/types/product";
import { formatPrice } from "@/data/products";

interface CategorySectionProps {
  category: CategoryMeta;
  variant?: "light" | "dark";
}

export default function CategorySection({
  category,
  variant = "light",
}: CategorySectionProps) {
  const isDark = variant === "dark";
  const bg = isDark ? "bg-[#1d1d1f]" : "bg-[#f5f5f7]";
  const textColor = isDark ? "text-white" : "text-[#1d1d1f]";
  const subtitleColor = isDark ? "text-gray-400" : "text-[#6e6e73]";
  const linkColor = isDark ? "text-[#2997ff]" : "text-[#0071e3]";

  return (
    <motion.section
      className={`relative ${bg} rounded-2xl overflow-hidden min-h-[500px] flex flex-col`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      aria-label={`Categorie ${category.label}`}
    >
      <div className="flex-1 flex flex-col items-center text-center px-8 pt-12 pb-6">
        <h2
          className={`text-[32px] md:text-[40px] font-bold tracking-tight mb-2 ${textColor}`}
        >
          {category.label}
        </h2>
        <p className={`text-[17px] mb-1 ${subtitleColor}`}>
          {category.headline}
        </p>
        <p className={`text-[14px] mb-4 ${subtitleColor}`}>
          A partir de{" "}
          <span className={`font-semibold ${textColor}`}>
            {formatPrice(category.startingPrice)}
          </span>
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href={`/category/${category.slug}`}
            className={`text-[17px] font-medium ${linkColor} hover:underline min-h-[44px] flex items-center`}
          >
            En savoir plus
          </Link>
          <Link
            href={`/category/${category.slug}`}
            className={`text-[17px] font-medium ${linkColor} hover:underline min-h-[44px] flex items-center`}
          >
            Acheter &rsaquo;
          </Link>
        </div>
      </div>

      <div className="relative w-full flex-1 min-h-[260px]">
        <Image
          src={category.heroImage}
          alt={`${category.label} - illustration`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          loading="lazy"
        />
      </div>
    </motion.section>
  );
}
