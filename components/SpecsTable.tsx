import type { ProductSpec } from "@/types/product";

interface SpecsTableProps {
  specs: ProductSpec[];
  title?: string;
}

export default function SpecsTable({
  specs,
  title = "Caracteristiques techniques",
}: SpecsTableProps) {
  return (
    <section aria-label={title}>
      <h2 className="text-[#1d1d1f] text-[21px] font-semibold tracking-tight mb-4">
        {title}
      </h2>
      <table className="w-full border-collapse" role="table">
        <caption className="sr-only">{title}</caption>
        <tbody>
          {specs.map((spec, i) => (
            <tr
              key={spec.label}
              className={`border-t border-[#d2d2d7] ${
                i === 0 ? "border-t-0" : ""
              }`}
            >
              <th
                scope="row"
                className="text-[#6e6e73] text-[14px] font-medium text-left py-3 pr-6 w-[40%] align-top"
              >
                {spec.label}
              </th>
              <td className="text-[#1d1d1f] text-[14px] py-3 align-top">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
