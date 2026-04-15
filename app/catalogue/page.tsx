import type { Metadata } from "next";
import { products, categoryMeta } from "@/data/products";
import CatalogueClient from "@/components/CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Explorez toute la gamme Pomme : smartphones, ordinateurs, tablettes, montres connectees, audio et accessoires.",
};

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <header className="mb-12">
          <p className="text-[#6e6e73] text-[14px] font-semibold tracking-widest uppercase mb-3">
            Store
          </p>
          <h1 className="text-[#1d1d1f] text-[48px] md:text-[64px] font-bold tracking-tight">
            Tous les produits.
          </h1>
        </header>

        <CatalogueClient products={products} categories={categoryMeta} />
      </div>
    </div>
  );
}
