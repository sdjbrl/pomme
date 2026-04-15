import Link from "next/link";

const footerSections = [
  {
    title: "Produits",
    links: [
      { label: "Pomme Phone", href: "/category/phones" },
      { label: "Pomme Book", href: "/category/laptops" },
      { label: "Ordinateurs", href: "/category/desktops" },
      { label: "Pomme Tab", href: "/category/tablets" },
      { label: "Pomme Watch", href: "/category/watches" },
      { label: "Audio", href: "/category/audio" },
      { label: "Accessoires", href: "/category/accessories" },
    ],
  },
  {
    title: "Store",
    links: [
      { label: "Catalogue", href: "/catalogue" },
      { label: "Nouveautes", href: "/catalogue?filter=new" },
      { label: "Meilleures ventes", href: "/catalogue" },
      { label: "Financement", href: "/support" },
      { label: "Reprise", href: "/support" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Assistance", href: "/support" },
      { label: "Garantie", href: "/support" },
      { label: "Reparations", href: "/support" },
      { label: "Documentation", href: "/support" },
      { label: "Contact", href: "/support" },
    ],
  },
  {
    title: "Pomme",
    links: [
      { label: "A propos", href: "/" },
      { label: "Environnement", href: "/" },
      { label: "Confidentialite", href: "/" },
      { label: "Accessibilite", href: "/" },
      { label: "Conditions generales", href: "/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="bg-[#f5f5f7] border-t border-[#d2d2d7] mt-auto"
      role="contentinfo"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-[#d2d2d7]">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-[#1d1d1f] text-[12px] font-semibold mb-4 tracking-wide uppercase">
                {section.title}
              </h3>
              <ul className="space-y-2" role="list">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#6e6e73] text-[12px] hover:text-[#1d1d1f] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[#6e6e73] text-[12px]">
            Copyright &copy; 2025 Pomme Inc. Tous droits reserves.
            <span className="mx-2 text-[#d2d2d7]" aria-hidden="true">|</span>
            Fondateurs : Sa&iuml;d Ahm. &amp; Kawthar Ahm.
          </p>
          <div className="flex gap-4">
            <Link
              href="/"
              className="text-[#6e6e73] text-[12px] hover:text-[#1d1d1f] transition-colors duration-200"
            >
              Confidentialite
            </Link>
            <span className="text-[#d2d2d7]" aria-hidden="true">|</span>
            <Link
              href="/"
              className="text-[#6e6e73] text-[12px] hover:text-[#1d1d1f] transition-colors duration-200"
            >
              Conditions
            </Link>
            <span className="text-[#d2d2d7]" aria-hidden="true">|</span>
            <Link
              href="/"
              className="text-[#6e6e73] text-[12px] hover:text-[#1d1d1f] transition-colors duration-200"
            >
              Plan du site
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
