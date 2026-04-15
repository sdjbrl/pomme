"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    question: "Quelle est la duree de garantie des produits Pomme ?",
    answer:
      "Tous les produits Pomme sont couverts par une garantie legale de deux ans. Nous proposons egalement PommeProtect, notre extension de garantie, qui couvre les dommages accidentels pendant 1 ou 2 ans supplementaires avec reparations a tarif preferentiel.",
  },
  {
    question: "Comment effectuer un retour ou un echange ?",
    answer:
      "Vous disposez de 14 jours apres la reception de votre commande pour retourner tout produit non ouvert. Pour les produits ouverts presentant un defaut, contactez notre support. Les retours sont gratuits depuis la France metropolitaine. Le remboursement est effectue sous 5 a 7 jours ouvrables.",
  },
  {
    question: "Les produits Pomme sont-ils compatibles entre eux ?",
    answer:
      "Oui, tous les appareils Pomme sont con\u00e7us pour fonctionner ensemble de maniere transparente. Continuez une tache commencee sur votre Pomme Phone directement sur votre Pomme Book. Transferez des photos sans cable. Deverrouillez votre Pomme Desk avec votre Pomme Watch. L'ecosysteme Pomme simplifie votre quotidien numerique.",
  },
  {
    question: "Comment mettre a jour mon appareil Pomme ?",
    answer:
      "Les mises a jour du systeme sont disponibles directement depuis les Parametres de votre appareil, dans la section Mise a jour du systeme. Nous recommandons d'activer les mises a jour automatiques pour beneficier des dernieres ameliorations de securite et fonctionnalites des leur disponibilite.",
  },
  {
    question: "Proposez-vous des solutions de financement ?",
    answer:
      "Oui, nous proposons le paiement en 3, 6 ou 12 fois sans frais pour tout achat superieur a 299 EUR. Pour les professionnels, des solutions de leasing et de financement sur mesure sont disponibles. Contactez notre equipe commerciale pour en savoir plus.",
  },
  {
    question: "Comment contacter le support technique Pomme ?",
    answer:
      "Notre support est disponible 7j/7 de 8h a 22h par chat en ligne, telephone ou email. Pour les reparations hors garantie, nos centres de service agrees sont repartis dans toute la France. Vous pouvez prendre rendez-vous directement depuis cette page.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleItem(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className="divide-y divide-[#d2d2d7]">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index}>
            <button
              onClick={() => toggleItem(index)}
              className="w-full flex items-center justify-between py-5 text-left min-h-[44px]"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              id={`faq-question-${index}`}
            >
              <span className="text-[#1d1d1f] text-[17px] font-medium pr-8">
                {item.question}
              </span>
              <span className="flex-shrink-0 text-[#6e6e73]" aria-hidden="true">
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-[#6e6e73] text-[15px] leading-relaxed pb-5">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
