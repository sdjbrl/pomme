"use client";

import { motion } from "framer-motion";
import { Wifi, Zap, Shield, Cpu } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Performance P3",
    description:
      "Nos puces P3 offrent une puissance de calcul et une efficacite energetique inegalees.",
  },
  {
    icon: Wifi,
    title: "Connexion parfaite",
    description:
      "Tous vos appareils Pomme travaillent ensemble de maniere fluide et intuitive.",
  },
  {
    icon: Shield,
    title: "Securite integree",
    description:
      "Votre vie privee et vos donnees sont proteges a chaque niveau du systeme.",
  },
  {
    icon: Cpu,
    title: "IA embarquee",
    description:
      "L'intelligence artificielle Pomme fonctionne directement sur votre appareil.",
  },
];

export default function EcosystemSection() {
  return (
    <section
      className="py-24 px-6 bg-white"
      aria-label="L'ecosysteme Pomme"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="text-[#1d1d1f] text-[40px] md:text-[56px] font-bold tracking-tight mb-4">
            L&rsquo;ecosysteme Pomme.
          </h2>
          <p className="text-[#6e6e73] text-[19px] max-w-[600px] mx-auto">
            Chaque appareil est con\u00e7u pour fonctionner ensemble. Une
            experience unifiee, sans friction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <div className="w-16 h-16 bg-[#f5f5f7] rounded-2xl flex items-center justify-center mb-5">
                  <Icon size={28} className="text-[#1d1d1f]" aria-hidden="true" />
                </div>
                <h3 className="text-[#1d1d1f] text-[19px] font-semibold mb-2 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-[#6e6e73] text-[15px] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
