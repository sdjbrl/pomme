"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { formatPrice } from "@/data/products";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  price: number;
  image: string;
  productSlug: string;
  categorySlug: string;
  isDark?: boolean;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function HeroSection({
  title,
  subtitle,
  price,
  image,
  productSlug,
  categorySlug,
  isDark = false,
}: HeroSectionProps) {
  const textColor = isDark ? "text-white" : "text-[#1d1d1f]";
  const subtitleColor = isDark ? "text-gray-300" : "text-[#6e6e73]";
  const bgColor = isDark ? "bg-[#1d1d1f]" : "bg-[#f5f5f7]";

  return (
    <section
      className={`relative min-h-[calc(100vh-44px)] flex flex-col items-center justify-center ${bgColor} overflow-hidden`}
      aria-label="Produit vedette"
    >
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 pt-16 pb-12 max-w-[900px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className={`text-[12px] font-semibold tracking-widest uppercase mb-3 ${subtitleColor}`}
          variants={itemVariants}
        >
          Nouveau
        </motion.p>

        <motion.h1
          className={`text-[48px] md:text-[72px] lg:text-[96px] font-bold tracking-tight leading-none mb-4 ${textColor}`}
          variants={itemVariants}
        >
          {title}
        </motion.h1>

        <motion.p
          className={`text-[19px] md:text-[24px] font-light max-w-[600px] mb-2 ${subtitleColor}`}
          variants={itemVariants}
        >
          {subtitle}
        </motion.p>

        <motion.p
          className={`text-[17px] mb-8 ${subtitleColor}`}
          variants={itemVariants}
        >
          A partir de{" "}
          <span className={`font-semibold ${textColor}`}>
            {formatPrice(price)}
          </span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 items-center"
          variants={itemVariants}
        >
          <Link
            href={`/product/${productSlug}`}
            className="min-h-[44px] px-6 bg-[#0071e3] text-white text-[17px] font-medium rounded-full hover:bg-[#0077ed] transition-colors duration-200 flex items-center justify-center"
          >
            Decouvrir
          </Link>
          <Link
            href={`/category/${categorySlug}`}
            className="min-h-[44px] px-6 bg-transparent text-[#0071e3] text-[17px] font-medium rounded-full border border-[#0071e3] hover:bg-[#0071e3]/5 transition-colors duration-200 flex items-center justify-center"
          >
            Voir la gamme
          </Link>
        </motion.div>
      </motion.div>

      {/* Hero image */}
      <motion.div
        className="relative w-full max-w-[700px] mx-auto px-6 pb-12"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <Image
          src={image}
          alt={`${title} - image principale`}
          width={700}
          height={525}
          className="w-full h-auto rounded-2xl object-cover"
          priority
        />
      </motion.div>
    </section>
  );
}
