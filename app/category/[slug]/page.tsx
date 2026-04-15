import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  products,
  getCategoryMeta,
  getProductsByCategory,
  categoryMeta,
} from "@/data/products";
import type { ProductCategory } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import ComparisonTable from "@/components/ComparisonTable";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categoryMeta.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = getCategoryMeta(slug);

  if (!meta) {
    return { title: "Categorie introuvable" };
  }

  return {
    title: meta.label,
    description: meta.description,
    openGraph: {
      title: `${meta.label} | Pomme`,
      description: meta.description,
      locale: "fr_FR",
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const meta = getCategoryMeta(slug);

  if (!meta) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(slug as ProductCategory);
  // Only compare up to 3 products for the comparison table
  const compareProducts = categoryProducts.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Category hero */}
      <section
        className="relative bg-[#f5f5f7] overflow-hidden"
        aria-label={`Categorie ${meta.label}`}
      >
        <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-0 flex flex-col items-center text-center">
          <p className="text-[#6e6e73] text-[14px] font-semibold tracking-widest uppercase mb-4">
            {meta.label}
          </p>
          <h1 className="text-[#1d1d1f] text-[40px] md:text-[64px] font-bold tracking-tight mb-4 max-w-[800px]">
            {meta.headline}
          </h1>
          <p className="text-[#6e6e73] text-[17px] md:text-[19px] max-w-[600px] mb-8">
            {meta.description}
          </p>
        </div>

        <div className="relative w-full max-w-[1000px] mx-auto px-6 mt-4">
          <Image
            src={meta.heroImage}
            alt={`${meta.label} hero`}
            width={1000}
            height={500}
            className="w-full h-auto object-cover rounded-t-2xl"
            priority
          />
        </div>
      </section>

      {/* Products grid */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <h2 className="text-[#1d1d1f] text-[28px] font-bold tracking-tight mb-8">
          Choisissez votre {meta.label}.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoryProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Comparison table */}
        {compareProducts.length >= 2 && (
          <ComparisonTable products={compareProducts} />
        )}
      </div>
    </div>
  );
}
