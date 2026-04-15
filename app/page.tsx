import type { Metadata } from "next";
import { products, categoryMeta } from "@/data/products";
import HeroSection from "@/components/HeroSection";
import NewProductsSection from "@/components/NewProductsSection";
import CategoryGrid from "@/components/CategoryGrid";
import EcosystemSection from "@/components/EcosystemSection";

export const metadata: Metadata = {
  title: "Pomme - Technologie. Reimaginee.",
  description:
    "Decouvrez la gamme complete Pomme : Pomme Phone Pro Max, Pomme Book, Pomme Tab et plus. Design minimaliste, performance exceptionnelle.",
};

export default function HomePage() {
  const featuredProduct = products.find((p) => p.slug === "pomme-phone-pro-max");
  const newProducts = products.filter((p) => p.isNew).slice(0, 3);

  if (!featuredProduct) {
    return null;
  }

  return (
    <>
      <HeroSection
        title={featuredProduct.name}
        subtitle={featuredProduct.tagline}
        price={featuredProduct.price}
        image={featuredProduct.image}
        productSlug={featuredProduct.slug}
        categorySlug="phones"
        isDark={false}
      />

      <NewProductsSection products={newProducts} />

      <CategoryGrid categories={categoryMeta} />

      <EcosystemSection />
    </>
  );
}
