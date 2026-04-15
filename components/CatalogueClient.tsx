"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import type { Product, ProductCategory } from "@/types/product";
import type { CategoryMeta } from "@/types/product";

interface CatalogueClientProps {
  products: Product[];
  categories: CategoryMeta[];
}

const ALL_TAB = "all";

export default function CatalogueClient({
  products,
  categories,
}: CatalogueClientProps) {
  const [activeTab, setActiveTab] = useState<string>(ALL_TAB);

  const filteredProducts =
    activeTab === ALL_TAB
      ? products
      : products.filter((p) => p.category === (activeTab as ProductCategory));

  const tabs = [
    { value: ALL_TAB, label: "Tout" },
    ...categories.map((c) => ({ value: c.slug, label: c.label })),
  ];

  return (
    <div>
      {/* Filter tabs */}
      <div
        className="flex gap-2 flex-wrap mb-10"
        role="tablist"
        aria-label="Filtrer par categorie"
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`min-h-[44px] px-5 rounded-full text-[14px] font-medium transition-all duration-200 ${
              activeTab === tab.value
                ? "bg-[#1d1d1f] text-white"
                : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#ebebed]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Products grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="tabpanel"
          aria-label={`Produits ${activeTab === ALL_TAB ? "tous" : activeTab}`}
        >
          {filteredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProducts.length === 0 && (
        <p className="text-[#6e6e73] text-center py-20 text-[17px]">
          Aucun produit dans cette categorie.
        </p>
      )}
    </div>
  );
}
