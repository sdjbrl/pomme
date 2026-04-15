"use client";

import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

interface NewProductsSectionProps {
  products: Product[];
}

export default function NewProductsSection({
  products,
}: NewProductsSectionProps) {
  return (
    <section className="py-20 px-6 bg-white" aria-label="Nouveautes">
      <div className="max-w-[1200px] mx-auto">
        <motion.h2
          className="text-[#1d1d1f] text-[40px] md:text-[48px] font-bold tracking-tight mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          Nouveautes.
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
