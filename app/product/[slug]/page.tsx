import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
  formatPrice,
} from "@/data/products";
import SpecsTable from "@/components/SpecsTable";
import ProductVariantSelector from "@/components/ProductVariantSelector";
import ProductCard from "@/components/ProductCard";
import type { CategoryMeta } from "@/types/product";
import { categoryMeta } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produit introuvable" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Pomme`,
      description: product.tagline,
      locale: "fr_FR",
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);
  const category = categoryMeta.find(
    (c) => c.slug === product.category
  ) as CategoryMeta | undefined;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav
        className="max-w-[1200px] mx-auto px-6 pt-8 pb-0"
        aria-label="Fil d'Ariane"
      >
        <ol className="flex items-center gap-2 text-[12px] text-[#6e6e73]">
          <li>
            <Link href="/" className="hover:text-[#1d1d1f] transition-colors">
              Pomme
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {category && (
            <>
              <li>
                <Link
                  href={`/category/${product.category}`}
                  className="hover:text-[#1d1d1f] transition-colors"
                >
                  {category.label}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li
            className="text-[#1d1d1f] font-medium truncate max-w-[200px]"
            aria-current="page"
          >
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product main section */}
      <article className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Product image */}
          <div className="relative">
            {product.isNew && (
              <span className="inline-block bg-[#0071e3] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
                Nouveau
              </span>
            )}
            <div className="relative aspect-square bg-[#f5f5f7] rounded-2xl overflow-hidden">
              <Image
                src={product.image}
                alt={`${product.name} - vue principale`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h1 className="text-[#1d1d1f] text-[32px] md:text-[40px] font-bold tracking-tight mb-2">
                {product.name}
              </h1>
              <p className="text-[#6e6e73] text-[19px] mb-4">
                {product.tagline}
              </p>
              <p className="text-[#1d1d1f] text-[17px] leading-relaxed">
                {product.description}
              </p>
            </div>

            <ProductVariantSelector
              colorVariants={product.colorVariants}
              storageVariants={product.storageVariants}
              productName={product.name}
              price={product.price}
              formattedPrice={formatPrice(product.price)}
            />
          </div>
        </div>

        {/* Specs */}
        <div className="mt-20 max-w-[700px]">
          <SpecsTable specs={product.specs} />
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20" aria-label="Vous aimerez aussi">
            <h2 className="text-[#1d1d1f] text-[28px] font-bold tracking-tight mb-8">
              Vous aimerez aussi.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
