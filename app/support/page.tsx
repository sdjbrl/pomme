import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Shield, MessageCircle, Wrench } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Assistance, garantie, reparations et documentation Pomme. Notre equipe est disponible 7j/7 pour vous aider.",
};

const supportLinks = [
  {
    icon: BookOpen,
    title: "Documentation",
    description: "Guides d'utilisation, tutoriels et manuels pour tous vos appareils Pomme.",
    href: "#",
    cta: "Consulter",
  },
  {
    icon: Shield,
    title: "Garantie et reparations",
    description: "Verifiez votre couverture de garantie et prenez rendez-vous pour une reparation.",
    href: "#",
    cta: "En savoir plus",
  },
  {
    icon: MessageCircle,
    title: "Chat en direct",
    description: "Notre equipe est disponible 7j/7 de 8h a 22h pour repondre a vos questions.",
    href: "#",
    cta: "Demarrer le chat",
  },
  {
    icon: Wrench,
    title: "Diagnostic",
    description: "Diagnostiquez votre appareil et obtenez une estimation de reparation en ligne.",
    href: "#",
    cta: "Lancer le diagnostic",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="text-[#1d1d1f] text-[48px] md:text-[64px] font-bold tracking-tight mb-4">
            Support Pomme.
          </h1>
          <p className="text-[#6e6e73] text-[19px]">
            Comment pouvons-nous vous aider aujourd&rsquo;hui ?
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Support cards */}
        <section aria-label="Options de support" className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group bg-[#f5f5f7] rounded-2xl p-6 flex flex-col gap-4 hover:bg-[#ebebed] transition-colors duration-200"
                  aria-label={item.title}
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <Icon
                      size={22}
                      className="text-[#1d1d1f]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="text-[#1d1d1f] text-[17px] font-semibold mb-1">
                      {item.title}
                    </h2>
                    <p className="text-[#6e6e73] text-[13px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-[#0071e3] text-[14px] font-medium mt-auto group-hover:underline">
                    {item.cta} &rsaquo;
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section aria-label="Questions frequentes" className="max-w-[800px]">
          <h2 className="text-[#1d1d1f] text-[32px] font-bold tracking-tight mb-8">
            Questions frequentes.
          </h2>
          <FaqAccordion />
        </section>

        {/* Contact CTA */}
        <section
          className="mt-20 bg-[#f5f5f7] rounded-2xl p-10 text-center"
          aria-label="Contacter le support"
        >
          <h2 className="text-[#1d1d1f] text-[24px] font-bold tracking-tight mb-3">
            Vous n&rsquo;avez pas trouve votre reponse ?
          </h2>
          <p className="text-[#6e6e73] text-[17px] mb-6">
            Notre equipe est la pour vous. Contactez-nous par chat, telephone ou
            email.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="#"
              className="min-h-[44px] px-6 bg-[#0071e3] text-white text-[17px] font-medium rounded-full hover:bg-[#0077ed] transition-colors duration-200 flex items-center justify-center"
            >
              Chat en direct
            </Link>
            <Link
              href="#"
              className="min-h-[44px] px-6 border border-[#0071e3] text-[#0071e3] text-[17px] font-medium rounded-full hover:bg-[#0071e3]/5 transition-colors duration-200 flex items-center justify-center"
            >
              Envoyer un email
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
