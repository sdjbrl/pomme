"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ProductVariant } from "@/types/product";

interface ProductVariantSelectorProps {
  colorVariants: ProductVariant[];
  storageVariants: ProductVariant[];
  productName: string;
  price: number;
  formattedPrice: string;
}

export default function ProductVariantSelector({
  colorVariants,
  storageVariants,
  productName,
  price: _price,
  formattedPrice,
}: ProductVariantSelectorProps) {
  const [selectedColor, setSelectedColor] = useState<string>(
    colorVariants[0]?.value ?? ""
  );
  const [selectedStorage, setSelectedStorage] = useState<string>(
    storageVariants[0]?.value ?? ""
  );
  const [addedToCart, setAddedToCart] = useState(false);

  const selectedColorLabel =
    colorVariants.find((v) => v.value === selectedColor)?.label ?? "";

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Color selector */}
      {colorVariants.length > 0 && (
        <div>
          <p className="text-[#1d1d1f] text-[14px] font-semibold mb-3">
            Couleur:{" "}
            <span className="font-normal text-[#6e6e73]">
              {selectedColorLabel}
            </span>
          </p>
          <div
            className="flex gap-3 flex-wrap"
            role="radiogroup"
            aria-label="Choisir une couleur"
          >
            {colorVariants.map((variant) => (
              <button
                key={variant.value}
                role="radio"
                aria-checked={selectedColor === variant.value}
                aria-label={variant.label}
                disabled={!variant.available}
                onClick={() => setSelectedColor(variant.value)}
                className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                  selectedColor === variant.value
                    ? "border-[#0071e3] scale-110"
                    : "border-[#d2d2d7] hover:border-[#86868b]"
                } ${!variant.available ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
                style={{ backgroundColor: variant.value }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Storage selector */}
      {storageVariants.length > 0 && (
        <div>
          <p className="text-[#1d1d1f] text-[14px] font-semibold mb-3">
            Stockage
          </p>
          <div
            className="flex gap-2 flex-wrap"
            role="radiogroup"
            aria-label="Choisir la capacite de stockage"
          >
            {storageVariants.map((variant) => (
              <button
                key={variant.value}
                role="radio"
                aria-checked={selectedStorage === variant.value}
                disabled={!variant.available}
                onClick={() => setSelectedStorage(variant.value)}
                className={`min-h-[44px] px-4 rounded-xl border text-[14px] font-medium transition-all duration-200 ${
                  selectedStorage === variant.value
                    ? "border-[#0071e3] text-[#0071e3] bg-[#0071e3]/5"
                    : "border-[#d2d2d7] text-[#1d1d1f] hover:border-[#86868b]"
                } ${!variant.available ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
              >
                {variant.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div>
        <p className="text-[#1d1d1f] text-[28px] font-semibold tracking-tight">
          {formattedPrice}
        </p>
        <p className="text-[#6e6e73] text-[12px] mt-1">
          Ou payez en 12x sans frais
        </p>
      </div>

      {/* Add to cart */}
      <motion.button
        onClick={handleAddToCart}
        className="w-full min-h-[50px] bg-[#0071e3] text-white text-[17px] font-medium rounded-full hover:bg-[#0077ed] transition-colors duration-200 disabled:opacity-60"
        whileTap={{ scale: 0.98 }}
        aria-label={`Ajouter ${productName} au panier`}
      >
        {addedToCart ? "Ajoute au panier !" : "Ajouter au panier"}
      </motion.button>

      <p className="text-[#6e6e73] text-[12px] text-center">
        Livraison gratuite. Retours sous 14 jours.
      </p>
    </div>
  );
}
