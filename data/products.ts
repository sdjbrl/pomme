import type { Product, CategoryMeta } from "@/types/product";

export const products: Product[] = [
  // --- Smartphones ---
  {
    id: "phone-air",
    slug: "pomme-phone-air",
    name: "Pomme Phone Air",
    tagline: "Legerete redefinie.",
    description:
      "Le Pomme Phone Air repousse les limites de ce qu'un smartphone peut etre. Ultra-fin, etonnamment leger, il offre une experience photographique exceptionnelle avec son capteur 48 MP et une autonomie de 20 heures pour accompagner votre journee.",
    price: 799,
    category: "phones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '6.1" Super OLED' },
      { label: "Capteur", value: "48 MP" },
      { label: "Autonomie", value: "20 heures" },
      { label: "Puce", value: "P2 Bionic" },
      { label: "Stockage", value: "128 Go / 256 Go" },
      { label: "5G", value: "Oui" },
    ],
    colorVariants: [
      { label: "Minuit", value: "#1d1d1f", available: true },
      { label: "Lumiere stellaire", value: "#f5f5f0", available: true },
      { label: "Bleu glacier", value: "#aecbfa", available: true },
    ],
    storageVariants: [
      { label: "128 Go", value: "128gb", available: true },
      { label: "256 Go", value: "256gb", available: true },
    ],
    relatedSlugs: ["pomme-phone-pro", "pomme-phone-pro-max"],
  },
  {
    id: "phone-pro",
    slug: "pomme-phone-pro",
    name: "Pomme Phone Pro",
    tagline: "Pro. Au-dela du possible.",
    description:
      "Le Pomme Phone Pro est con\u00e7u pour ceux qui exigent le meilleur. Avec son capteur 108 MP, son ecran ProMotion 120 Hz et une autonomie de 25 heures, il transforme chaque instant en chef-d'oeuvre.",
    price: 1099,
    category: "phones",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=80",
    isNew: true,
    specs: [
      { label: "Ecran", value: '6.3" ProMotion 120 Hz' },
      { label: "Capteur", value: "108 MP" },
      { label: "Autonomie", value: "25 heures" },
      { label: "Puce", value: "P3 Pro Bionic" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To" },
      { label: "5G", value: "Oui" },
    ],
    colorVariants: [
      { label: "Titane naturel", value: "#c8b89a", available: true },
      { label: "Titane noir", value: "#3a3a3a", available: true },
      { label: "Titane blanc", value: "#f0ede8", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-phone-air", "pomme-phone-pro-max"],
  },
  {
    id: "phone-pro-max",
    slug: "pomme-phone-pro-max",
    name: "Pomme Phone Pro Max",
    tagline: "Le titan de poche.",
    description:
      "Le Pomme Phone Pro Max est notre smartphone le plus puissant. Son grand ecran de 6,7 pouces, son capteur 200 MP et ses 30 heures d'autonomie en font le compagnon ultime pour les professionnels et les creatifs.",
    price: 1299,
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=80",
    isNew: true,
    specs: [
      { label: "Ecran", value: '6.7" ProMotion 120 Hz OLED' },
      { label: "Capteur", value: "200 MP" },
      { label: "Autonomie", value: "30 heures" },
      { label: "Puce", value: "P3 Max Bionic" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To" },
      { label: "5G", value: "Oui" },
    ],
    colorVariants: [
      { label: "Titane desert", value: "#c8a882", available: true },
      { label: "Titane noir", value: "#3a3a3a", available: true },
      { label: "Titane blanc", value: "#f0ede8", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-phone-pro", "pomme-book-air"],
  },

  // --- Ordinateurs portables ---
  {
    id: "book-air",
    slug: "pomme-book-air",
    name: "Pomme Book Air",
    tagline: "Fin. Leger. Revolutionnaire.",
    description:
      "Le Pomme Book Air reinvente la notion de portabilite. Avec la puce P3, une autonomie de 18 heures et un design ultra-fin, il est le MacBook de toutes les aventures.",
    price: 1299,
    category: "laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '13.6" Liquid Retina' },
      { label: "Puce", value: "P3" },
      { label: "RAM", value: "8 Go / 16 Go" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To" },
      { label: "Autonomie", value: "18 heures" },
      { label: "Poids", value: "1.24 kg" },
    ],
    colorVariants: [
      { label: "Minuit", value: "#1d1d1f", available: true },
      { label: "Lumiere stellaire", value: "#f5f5f0", available: true },
      { label: "Gris sidereal", value: "#86868b", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-book-pro-14", "pomme-book-pro-16"],
  },
  {
    id: "book-pro-14",
    slug: "pomme-book-pro-14",
    name: "Pomme Book Pro 14\"",
    tagline: "Performance sans compromis.",
    description:
      "Le Pomme Book Pro 14\" est concu pour les professionnels qui ont besoin de puissance dans un format compact. La puce P3 Pro offre des performances extraordinaires pour la creation de contenu, le developpement et bien plus.",
    price: 1999,
    category: "laptops",
    image:
      "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '14.2" Liquid Retina XDR' },
      { label: "Puce", value: "P3 Pro" },
      { label: "RAM", value: "18 Go / 36 Go" },
      { label: "Stockage", value: "512 Go / 1 To / 2 To" },
      { label: "Autonomie", value: "22 heures" },
      { label: "Poids", value: "1.61 kg" },
    ],
    colorVariants: [
      { label: "Noir sideral", value: "#1d1d1f", available: true },
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
      { label: "2 To", value: "2tb", available: true },
    ],
    relatedSlugs: ["pomme-book-pro-16", "pomme-book-air"],
  },
  {
    id: "book-pro-16",
    slug: "pomme-book-pro-16",
    name: "Pomme Book Pro 16\"",
    tagline: "Pour ceux qui poussent les limites.",
    description:
      "Le Pomme Book Pro 16\" est la machine la plus puissante de notre gamme portable. Avec la puce P3 Max, un ecran spectaculaire et une autonomie exceptionnelle, rien ne lui resiste.",
    price: 2499,
    category: "laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
    isNew: true,
    specs: [
      { label: "Ecran", value: '16.2" Liquid Retina XDR' },
      { label: "Puce", value: "P3 Max" },
      { label: "RAM", value: "36 Go / 48 Go / 96 Go" },
      { label: "Stockage", value: "512 Go / 1 To / 4 To / 8 To" },
      { label: "Autonomie", value: "22 heures" },
      { label: "Poids", value: "2.14 kg" },
    ],
    colorVariants: [
      { label: "Noir sideral", value: "#1d1d1f", available: true },
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
      { label: "4 To", value: "4tb", available: true },
    ],
    relatedSlugs: ["pomme-book-pro-14", "pomme-studio"],
  },

  // --- Ordinateurs fixes ---
  {
    id: "desk",
    slug: "pomme-desk",
    name: "Pomme Desk",
    tagline: "Le bureau reinvente.",
    description:
      "Le Pomme Desk est un tout-en-un de 24 pouces qui repense le bureau. Son design ultra-fin et sa puce P3 offrent une experience de bureau exceptionnelle pour les professionnels et les creatifs.",
    price: 1499,
    category: "desktops",
    image: "https://images.unsplash.com/photo-1527443224154-c4a573d54f4e?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '24" 4.5K Retina' },
      { label: "Puce", value: "P3" },
      { label: "RAM", value: "8 Go / 16 Go / 24 Go" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To" },
      { label: "Epaisseur", value: "11.5 mm" },
      { label: "Connectique", value: "Thunderbolt 4, USB-C, Ethernet" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
      { label: "Bleu", value: "#aecbfa", available: true },
      { label: "Rose", value: "#f8c8c8", available: true },
      { label: "Jaune", value: "#fde68a", available: true },
      { label: "Orange", value: "#fdba74", available: true },
      { label: "Vert", value: "#86efac", available: true },
      { label: "Violet", value: "#c4b5fd", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-studio", "pomme-pro-station"],
  },
  {
    id: "studio",
    slug: "pomme-studio",
    name: "Pomme Studio",
    tagline: "La puissance dans le plus petit des formats.",
    description:
      "Le Pomme Studio est un desktop compact qui n'a pas son pareil. La puce P3 Ultra offre des performances incroyables dans un chassis de la taille d'un livre.",
    price: 1999,
    category: "desktops",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Puce", value: "P3 Ultra" },
      { label: "RAM", value: "24 Go / 48 Go / 96 Go / 192 Go" },
      { label: "Stockage", value: "512 Go / 1 To / 2 To / 4 To / 8 To" },
      { label: "Connectique", value: "Thunderbolt 4, USB-C, HDMI, Ethernet" },
      { label: "Dimensions", value: "197 x 197 x 96 mm" },
      { label: "GPU", value: "60 coeurs" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
      { label: "2 To", value: "2tb", available: true },
    ],
    relatedSlugs: ["pomme-desk", "pomme-pro-station"],
  },
  {
    id: "pro-station",
    slug: "pomme-pro-station",
    name: "Pomme Pro Station",
    tagline: "La workstation ultime.",
    description:
      "La Pomme Pro Station est notre machine la plus puissante. Con\u00e7ue pour les workflows les plus exigeants en rendu 3D, effets visuels et production musicale, la puce P3 Extreme repousse toutes les frontieres.",
    price: 5999,
    category: "desktops",
    image:
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Puce", value: "P3 Extreme" },
      { label: "RAM", value: "192 Go / 384 Go" },
      { label: "Stockage", value: "1 To / 2 To / 4 To / 8 To" },
      { label: "GPU", value: "120 coeurs" },
      { label: "Connectique", value: "Thunderbolt 5, PCIe 5.0, 10 GbE" },
      { label: "Extensible", value: "Oui, PCIe" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [
      { label: "1 To", value: "1tb", available: true },
      { label: "2 To", value: "2tb", available: true },
      { label: "4 To", value: "4tb", available: true },
    ],
    relatedSlugs: ["pomme-studio", "pomme-book-pro-16"],
  },

  // --- Tablettes ---
  {
    id: "tab",
    slug: "pomme-tab",
    name: "Pomme Tab",
    tagline: "La tablette de tous les jours.",
    description:
      "La Pomme Tab offre une experience remarquable pour regarder des videos, jouer, lire et rester connecte. Sa puce P2 assure fluidite et reactivite dans toutes les situations.",
    price: 449,
    category: "tablets",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '10.9" Liquid Retina' },
      { label: "Puce", value: "P2" },
      { label: "Stockage", value: "64 Go / 256 Go" },
      { label: "Autonomie", value: "10 heures" },
      { label: "Connectivite", value: "Wi-Fi 6, Bluetooth 5.2" },
      { label: "Capteur frontal", value: "12 MP" },
    ],
    colorVariants: [
      { label: "Bleu", value: "#aecbfa", available: true },
      { label: "Rose", value: "#f8c8c8", available: true },
      { label: "Jaune", value: "#fde68a", available: true },
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [
      { label: "64 Go", value: "64gb", available: true },
      { label: "256 Go", value: "256gb", available: true },
    ],
    relatedSlugs: ["pomme-tab-air", "pomme-tab-pro-11"],
  },
  {
    id: "tab-air",
    slug: "pomme-tab-air",
    name: "Pomme Tab Air",
    tagline: "Creativite sans frontieres.",
    description:
      "La Pomme Tab Air est concue pour les creatifs. Compatible avec le Pomme Pen, elle transforme vos idees en realite avec une precision et une fluidite incomparables grace a la puce P3.",
    price: 699,
    category: "tablets",
    image: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: '11" Liquid Retina' },
      { label: "Puce", value: "P3" },
      { label: "Stockage", value: "128 Go / 256 Go / 512 Go / 1 To" },
      { label: "Autonomie", value: "10 heures" },
      { label: "Stylet", value: "Pomme Pen compatible" },
      { label: "Capteur", value: "12 MP + 12 MP UW" },
    ],
    colorVariants: [
      { label: "Bleu", value: "#aecbfa", available: true },
      { label: "Mauve", value: "#c4b5fd", available: true },
      { label: "Lumiere stellaire", value: "#f5f5f0", available: true },
    ],
    storageVariants: [
      { label: "128 Go", value: "128gb", available: true },
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
    ],
    relatedSlugs: ["pomme-tab", "pomme-tab-pro-11"],
  },
  {
    id: "tab-pro-11",
    slug: "pomme-tab-pro-11",
    name: "Pomme Tab Pro 11\"",
    tagline: "La puissance d'un pro, la finesse d'une tablette.",
    description:
      "La Pomme Tab Pro 11\" avec son ecran mini-LED et la puce P3 Pro redefinit ce qu'une tablette peut accomplir. Elle remplace votre ordinateur portable dans bien des scenarios professionnels.",
    price: 999,
    category: "tablets",
    image:
      "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?w=800&q=80+11",
    isNew: true,
    specs: [
      { label: "Ecran", value: '11" Liquid Retina XDR mini-LED' },
      { label: "Puce", value: "P3 Pro" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To / 2 To" },
      { label: "Autonomie", value: "10 heures" },
      { label: "Stylet", value: "Pomme Pen Pro compatible" },
      { label: "Face ID", value: "Oui" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
      { label: "Gris sidereal", value: "#86868b", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-tab-pro-13", "pomme-tab-air"],
  },
  {
    id: "tab-pro-13",
    slug: "pomme-tab-pro-13",
    name: "Pomme Tab Pro 13\"",
    tagline: "L'OLED rencontre la puissance absolue.",
    description:
      "La Pomme Tab Pro 13\" est notre tablette la plus ambitieuse. Son ecran OLED Ultra Retina XDR de 13 pouces et la puce P3 Max offrent une experience visuelle et une puissance de calcul sans equivalent.",
    price: 1299,
    category: "tablets",
    image:
      "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?w=800&q=80+13",
    isNew: true,
    specs: [
      { label: "Ecran", value: '13" Ultra Retina XDR OLED' },
      { label: "Puce", value: "P3 Max" },
      { label: "Stockage", value: "256 Go / 512 Go / 1 To / 2 To" },
      { label: "Autonomie", value: "10 heures" },
      { label: "Stylet", value: "Pomme Pen Pro compatible" },
      { label: "Face ID", value: "Oui" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
      { label: "Gris sidereal", value: "#86868b", available: true },
    ],
    storageVariants: [
      { label: "256 Go", value: "256gb", available: true },
      { label: "512 Go", value: "512gb", available: true },
      { label: "1 To", value: "1tb", available: true },
    ],
    relatedSlugs: ["pomme-tab-pro-11", "pomme-book-air"],
  },

  // --- Montres ---
  {
    id: "watch-se",
    slug: "pomme-watch-se",
    name: "Pomme Watch SE",
    tagline: "La sante au quotidien.",
    description:
      "La Pomme Watch SE vous offre les fonctionnalites essentielles de sante et de fitness a un prix accessible. Suivi du rythme cardiaque, detection des chutes, et bien plus pour prendre soin de vous.",
    price: 299,
    category: "watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Ecran", value: "LTPO OLED" },
      { label: "Boitier", value: "Aluminium" },
      { label: "GPS", value: "Oui" },
      { label: "Autonomie", value: "18 heures" },
      { label: "Etancheite", value: "50 metres" },
      { label: "Capteurs", value: "Cardiaque, SPO2, Gyroscope" },
    ],
    colorVariants: [
      { label: "Minuit", value: "#1d1d1f", available: true },
      { label: "Lumiere stellaire", value: "#f5f5f0", available: true },
      { label: "Argent", value: "#e8e8ed", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-watch-pro", "pomme-buds"],
  },
  {
    id: "watch-pro",
    slug: "pomme-watch-pro",
    name: "Pomme Watch Pro",
    tagline: "Titanium. GPS avance. 60 heures.",
    description:
      "La Pomme Watch Pro est con\u00e7ue pour les aventuriers et les athletes de haut niveau. Son boitier en titane, son GPS multi-bandes et sa batterie de 60 heures en font la montre connectee la plus capable du marche.",
    price: 499,
    category: "watches",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
    isNew: true,
    specs: [
      { label: "Ecran", value: "LTPO OLED XDR" },
      { label: "Boitier", value: "Titane Grade 5" },
      { label: "GPS", value: "Multi-bandes" },
      { label: "Autonomie", value: "60 heures (mode basse consommation)" },
      { label: "Etancheite", value: "100 metres / EN 13319" },
      { label: "Capteurs", value: "Cardiaque, ECG, SPO2, Temperature" },
    ],
    colorVariants: [
      { label: "Titane naturel", value: "#c8b89a", available: true },
      { label: "Titane noir", value: "#3a3a3a", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-watch-se", "pomme-buds-pro"],
  },

  // --- Audio ---
  {
    id: "buds",
    slug: "pomme-buds",
    name: "Pomme Buds",
    tagline: "Le son, reinvente.",
    description:
      "Les Pomme Buds offrent une reduction de bruit active exceptionnelle et un son cristallin pour vous immerger totalement dans votre musique, vos podcasts ou vos appels.",
    price: 179,
    category: "audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Reduction de bruit", value: "Active (ANC)" },
      { label: "Autonomie buds", value: "6 heures" },
      { label: "Autonomie etui", value: "30 heures" },
      { label: "Resistance", value: "IPX4" },
      { label: "Connexion", value: "Bluetooth 5.3" },
      { label: "Charge", value: "USB-C, compatible sans fil" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
      { label: "Minuit", value: "#1d1d1f", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-buds-pro", "pomme-sound"],
  },
  {
    id: "buds-pro",
    slug: "pomme-buds-pro",
    name: "Pomme Buds Pro",
    tagline: "Audio spatial. Transparence adaptative.",
    description:
      "Les Pomme Buds Pro repoussent les frontieres de l'audio portable. Avec l'audio spatial personnalise, la transparence adaptative et une reduction de bruit de reference, ils offrent une experience d'ecoute unique.",
    price: 249,
    category: "audio",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    isNew: true,
    specs: [
      { label: "Audio", value: "Spatial personnalise" },
      { label: "Reduction de bruit", value: "Active adaptative H2" },
      { label: "Transparence", value: "Adaptative" },
      { label: "Autonomie buds", value: "6 heures" },
      { label: "Autonomie etui", value: "30 heures" },
      { label: "Resistance", value: "IP54" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
      { label: "Noir", value: "#1d1d1f", available: true },
      { label: "Mauve", value: "#c4b5fd", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-buds", "pomme-sound"],
  },
  {
    id: "sound",
    slug: "pomme-sound",
    name: "Pomme Sound",
    tagline: "Son 360. Partout.",
    description:
      "La Pomme Sound est une enceinte intelligente qui remplit la piece d'un son tridimensionnel immersif. Son assistant vocal integre et sa connexion transparente avec tous vos appareils Pomme en font le coeur de votre maison connectee.",
    price: 299,
    category: "audio",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Son", value: "360 degres" },
      { label: "Drivers", value: "1 tweeter haute frequence + 5 tweeters" },
      { label: "Assistant", value: "Vocal integre" },
      { label: "Connexion", value: "Wi-Fi 6, Bluetooth 5.0, Thread" },
      { label: "Dimensions", value: "172 x 97 mm" },
      { label: "Charge", value: "Secteur" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
      { label: "Minuit", value: "#1d1d1f", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-buds-pro", "pomme-buds"],
  },

  // --- Accessoires ---
  {
    id: "coque-phone",
    slug: "coque-pomme-phone",
    name: "Coque Pomme Phone",
    tagline: "Protection elegante.",
    description:
      "La coque officielle Pomme Phone est con\u00e7ue pour proteger votre smartphone tout en preservant son design epure. Disponible en plusieurs coloris pour s'adapter a votre style.",
    price: 49,
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Materiau", value: "Silicone premium" },
      { label: "Compatibilite", value: "Pomme Phone Air, Pro, Pro Max" },
      { label: "Charge", value: "Compatible MagPower" },
      { label: "Finition", value: "Anti-traces de doigts" },
    ],
    colorVariants: [
      { label: "Minuit", value: "#1d1d1f", available: true },
      { label: "Tempete", value: "#6b7280", available: true },
      { label: "Argile", value: "#c8a882", available: true },
      { label: "Lumiere", value: "#fde68a", available: true },
      { label: "Iris", value: "#c4b5fd", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["cable-usb-c", "chargeur-magpower"],
  },
  {
    id: "cable-usb-c",
    slug: "cable-usb-c-pro",
    name: "Cable Pomme USB-C Pro",
    tagline: "La connexion parfaite.",
    description:
      "Le cable USB-C Pro de Pomme offre une charge rapide et un transfert de donnees haute vitesse dans un format tresse resistant. Le cable indispensable de l'ecosysteme Pomme.",
    price: 29,
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Longueur", value: "1 m" },
      { label: "Charge", value: "140W" },
      { label: "Transfert", value: "USB 3.2 Gen 2" },
      { label: "Materiau", value: "Tresse nylon" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
      { label: "Minuit", value: "#1d1d1f", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["chargeur-magpower", "coque-pomme-phone"],
  },
  {
    id: "chargeur-magpower",
    slug: "chargeur-magpower-20w",
    name: "Chargeur MagPower 20W",
    tagline: "Charge rapide. Sans fil.",
    description:
      "Le chargeur MagPower 20W se fixe magnetiquement a votre Pomme Phone pour une charge rapide et precise. Fini les cables qui tombent, la charge commence instantanement.",
    price: 25,
    category: "accessories",
    image:
      "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Puissance", value: "20W" },
      { label: "Technologie", value: "Magnetique MagPower" },
      { label: "Compatibilite", value: "Pomme Phone Air, Pro, Pro Max" },
      { label: "Connexion", value: "USB-C" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["cable-usb-c", "coque-pomme-phone"],
  },
  {
    id: "stylet-pen",
    slug: "pomme-pen",
    name: "Stylet Pomme Pen",
    tagline: "Ecrivez. Dessinez. Creez.",
    description:
      "Le Pomme Pen est l'accessoire indispensable pour les creatifs. Sa precision au pixel pres, sa sensibilite a la pression et sa recharge magnetique en font l'outil d'expression numerique ultime.",
    price: 129,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Latence", value: "9 ms" },
      { label: "Niveaux de pression", value: "4096" },
      { label: "Charge", value: "Magnetique sur Pomme Tab" },
      { label: "Compatibilite", value: "Pomme Tab Air, Tab Pro 11, Tab Pro 13" },
    ],
    colorVariants: [
      { label: "Blanc", value: "#ffffff", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-tab-air", "pomme-tab-pro-11"],
  },
  {
    id: "clavier-keys",
    slug: "pomme-keys",
    name: "Clavier Pomme Keys",
    tagline: "Frappe. Precisement.",
    description:
      "Le clavier Pomme Keys offre une frappe silencieuse et precise grâce a ses touches a ciseaux de troisieme generation. Son design epure et sa connectivite Bluetooth multi-appareils en font le clavier ideal pour l'ecosysteme Pomme.",
    price: 99,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Connexion", value: "Bluetooth 5.0 multi-appareils" },
      { label: "Touches", value: "Ciseaux 3e generation" },
      { label: "Autonomie", value: "Un mois" },
      { label: "Charge", value: "USB-C" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
      { label: "Gris sidereal", value: "#86868b", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-touch", "pomme-desk"],
  },
  {
    id: "souris-touch",
    slug: "pomme-touch",
    name: "Souris Pomme Touch",
    tagline: "Multi-touch. Magique.",
    description:
      "La souris Pomme Touch offre une surface multi-touch intuitive qui vous permet de naviguer, defiler et zoomer avec fluidite. Son design ultra-plat s'integre parfaitement a votre bureau.",
    price: 79,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    isNew: false,
    specs: [
      { label: "Surface", value: "Multi-touch" },
      { label: "Connexion", value: "Bluetooth 5.0" },
      { label: "Autonomie", value: "Un mois" },
      { label: "Charge", value: "USB-C" },
      { label: "DPI", value: "1600 DPI optique" },
    ],
    colorVariants: [
      { label: "Argent", value: "#e8e8ed", available: true },
      { label: "Gris sidereal", value: "#86868b", available: true },
    ],
    storageVariants: [],
    relatedSlugs: ["pomme-keys", "pomme-desk"],
  },
];

export const categoryMeta: CategoryMeta[] = [
  {
    slug: "phones",
    label: "Pomme Phone",
    headline: "Le meilleur smartphone, maintenant encore meilleur.",
    description:
      "De l'ultra-leger au titan de poche, la gamme Pomme Phone propose un appareil pour chaque usage et chaque ambition.",
    startingPrice: 799,
    heroImage:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200&q=80",
  },
  {
    slug: "laptops",
    label: "Pomme Book",
    headline: "La puissance, ou que vous alliez.",
    description:
      "Ultra-leger ou ultra-puissant, le Pomme Book s'adapte a votre facon de travailler et de creer.",
    startingPrice: 1299,
    heroImage:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80",
  },
  {
    slug: "desktops",
    label: "Ordinateurs",
    headline: "Votre bureau, transforme.",
    description:
      "Du tout-en-un elegant a la workstation extreme, nos ordinateurs de bureau redefinissent ce qu'il est possible d'accomplir.",
    startingPrice: 1499,
    heroImage:
      "https://images.unsplash.com/photo-1527443224154-c4a573d54f4e?w=1200&q=80",
  },
  {
    slug: "tablets",
    label: "Pomme Tab",
    headline: "Votre prochaine tablette est aussi puissante qu'un ordinateur.",
    description:
      "La gamme Pomme Tab repousse les frontieres de ce qu'une tablette peut faire, du contenu au pro en passant par la creation.",
    startingPrice: 449,
    heroImage:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=80",
  },
  {
    slug: "watches",
    label: "Pomme Watch",
    headline: "L'avenir de la sante, au poignet.",
    description:
      "De la montre quotidienne a la montre d'expedition, la Pomme Watch prend soin de vous a chaque instant.",
    startingPrice: 299,
    heroImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80",
  },
  {
    slug: "audio",
    label: "Audio",
    headline: "Ecoutez autrement.",
    description:
      "Des ecouteurs aux enceintes, l'audio Pomme offre une experience sonore d'exception qui s'integre parfaitement a votre ecosysteme.",
    startingPrice: 179,
    heroImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
  },
  {
    slug: "accessories",
    label: "Accessoires",
    headline: "Completez votre experience Pomme.",
    description:
      "Coques, cables, chargeurs et stylets — chaque accessoire est concu pour s'integrer parfaitement a vos appareils Pomme.",
    startingPrice: 25,
    heroImage:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1200&q=80",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return categoryMeta.find((c) => c.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined)
    .slice(0, 3);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
