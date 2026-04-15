"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="group block bg-[#f5f5f7] rounded-2xl overflow-hidden hover:bg-[#ebebed] transition-colors duration-300"
        aria-label={`${product.name} - ${formatPrice(product.price)}`}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="relative aspect-[4/3] overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            loading="lazy"
          />
          {product.isNew && (
            <span className="absolute top-3 left-3 bg-[#0071e3] text-white text-[11px] font-semibold px-2 py-1 rounded-full">
              Nouveau
            </span>
          )}
        </motion.div>

        <div className="p-5">
          <h3 className="text-[#1d1d1f] font-semibold text-[17px] leading-tight tracking-tight mb-1">
            {product.name}
          </h3>
          <p className="text-[#6e6e73] text-[14px] mb-3 line-clamp-2">
            {product.tagline}
          </p>
          <p className="text-[#1d1d1f] font-semibold text-[15px]">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
