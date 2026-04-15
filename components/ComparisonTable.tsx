import type { Product } from "@/types/product";
import { formatPrice } from "@/data/products";

interface ComparisonTableProps {
  products: Product[];
}

// Collect all unique spec labels across compared products
function getAllSpecLabels(products: Product[]): string[] {
  const labels = new Set<string>();
  products.forEach((p) => p.specs.forEach((s) => labels.add(s.label)));
  return Array.from(labels);
}

export default function ComparisonTable({ products }: ComparisonTableProps) {
  if (products.length < 2) return null;

  const labels = getAllSpecLabels(products);

  return (
    <section
      className="mt-16 overflow-x-auto"
      aria-label="Comparatif des produits"
    >
      <h2 className="text-[#1d1d1f] text-[28px] font-bold tracking-tight mb-8">
        Comparer la gamme.
      </h2>
      <table className="w-full border-collapse min-w-[600px]" role="table">
        <caption className="sr-only">Comparatif des specifications</caption>
        <thead>
          <tr className="border-b border-[#d2d2d7]">
            <th
              scope="col"
              className="text-left py-4 pr-6 text-[14px] font-semibold text-[#6e6e73] w-[180px]"
            >
              Specification
            </th>
            {products.map((p) => (
              <th
                key={p.id}
                scope="col"
                className="text-left py-4 pr-6 text-[14px] font-semibold text-[#1d1d1f]"
              >
                <span className="block">{p.name}</span>
                <span className="block font-normal text-[#0071e3]">
                  {formatPrice(p.price)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label) => (
            <tr key={label} className="border-b border-[#d2d2d7]">
              <th
                scope="row"
                className="text-left py-3 pr-6 text-[13px] font-medium text-[#6e6e73]"
              >
                {label}
              </th>
              {products.map((p) => {
                const spec = p.specs.find((s) => s.label === label);
                return (
                  <td
                    key={p.id}
                    className="py-3 pr-6 text-[13px] text-[#1d1d1f]"
                  >
                    {spec?.value ?? "—"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
