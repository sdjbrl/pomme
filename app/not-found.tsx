import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center bg-white">
      <p className="text-[#6e6e73] text-[14px] font-semibold tracking-widest uppercase mb-4">
        404
      </p>
      <h1 className="text-[#1d1d1f] text-[48px] md:text-[64px] font-bold tracking-tight mb-4">
        Page introuvable.
      </h1>
      <p className="text-[#6e6e73] text-[17px] mb-8 max-w-[400px]">
        La page que vous recherchez n&rsquo;existe pas ou a ete deplacee.
      </p>
      <Link
        href="/"
        className="min-h-[44px] px-6 bg-[#0071e3] text-white text-[17px] font-medium rounded-full hover:bg-[#0077ed] transition-colors duration-200 flex items-center justify-center"
      >
        Retour a l&rsquo;accueil
      </Link>
    </div>
  );
}
