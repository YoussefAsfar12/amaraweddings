import {
  BedDouble,
  Camera,
  Car,
  Castle,
  ConciergeBell,
  Flower2,
  Gem,
  GlassWater,
  HeartHandshake,
  Hotel,
  MapPinned,
  Music2,
  Palette,
  Sparkles,
  Star,
  TentTree,
  Utensils,
  Waves,
} from "lucide-react";

export const brand = {
  name: "Maison Amara Weddings",
  tagline: "Créateurs de mariages d’exception au Maroc",
  phone: "+212 617 218 129",
  whatsapp: "212617218129",
  email: "contact@maisonamara.ma",
  instagram: "@maisonamara.weddings",
  locations: "Marrakech, Casablanca, Rabat, Agadir, Tanger",
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/venues", label: "Lieux" },
  { href: "/gallery", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

export const trustPoints = [
  "Mariages sur mesure",
  "Lieux d’exception",
  "Coordination complète",
];

export const services = [
  {
    icon: HeartHandshake,
    title: "Organisation complète du mariage",
    text: "Une direction artistique, logistique et humaine de A à Z, pensée pour un mariage fluide et profondément personnel.",
  },
  {
    icon: Sparkles,
    title: "Coordination du jour J",
    text: "Une présence discrète et précise pour orchestrer prestataires, timing, invités et imprévus avec calme.",
  },
  {
    icon: Flower2,
    title: "Design floral & décoration",
    text: "Des compositions raffinées, tables élégantes, textures nobles et détails inspirés de l’art de recevoir marocain.",
  },
  {
    icon: MapPinned,
    title: "Recherche de lieu",
    text: "Riads confidentiels, palaces, villas privées, jardins, plages et bivouacs sélectionnés selon votre vision.",
  },
  {
    icon: Camera,
    title: "Photographie & vidéographie",
    text: "Des équipes éditoriales pour capturer les émotions, la lumière et les instants qui restent.",
  },
  {
    icon: Utensils,
    title: "Traiteur & wedding cake",
    text: "Menus raffinés, dégustations, pièces montées et expériences culinaires entre tradition et modernité.",
  },
  {
    icon: Music2,
    title: "Animation & musique",
    text: "Groupes live, DJ, orchestres, moments traditionnels et scénographie sonore pour une soirée mémorable.",
  },
  {
    icon: Car,
    title: "Transport & hébergement",
    text: "Transferts VIP, navettes invités, suites, villas et accompagnement conciergerie pour un séjour sans friction.",
  },
  {
    icon: Gem,
    title: "Maquillage & coiffure",
    text: "Une mise en beauté élégante, essais privés et planning précis pour la mariée et ses proches.",
  },
  {
    icon: ConciergeBell,
    title: "Mariage destination au Maroc",
    text: "Une organisation complète pour les couples vivant à l’étranger et souhaitant célébrer au Maroc.",
  },
];

export const venues = [
  {
    icon: Castle,
    title: "Riads à Marrakech",
    location: "Médina & Palmeraie",
    image: "/images/venues/venue-marrakech-riad.jpg",
    text: "Des adresses intimistes avec zelliges, patios, fontaines et terrasses baignées de lumière.",
  },
  {
    icon: Hotel,
    title: "Palaces & hôtels 5 étoiles",
    location: "Marrakech, Rabat, Casablanca",
    image: "/images/venues/venue-palace-hotel.jpg",
    text: "Des lieux iconiques avec service hôtelier, suites d’exception et grands salons de réception.",
  },
  {
    icon: BedDouble,
    title: "Villas privées",
    location: "Marrakech & périphéries",
    image: "/images/venues/venue-private-villa.jpg",
    text: "Des propriétés exclusives pour célébrer plusieurs jours dans une atmosphère confidentielle.",
  },
  {
    icon: Flower2,
    title: "Jardins & domaines",
    location: "Atlas, Bouskoura, Agadir",
    image: "/images/venues/venue-garden-domain.jpg",
    text: "Des espaces ouverts pour dîners sous les étoiles, cérémonies laïques et cocktails au coucher du soleil.",
  },
  {
    icon: TentTree,
    title: "Déserts & bivouacs de luxe",
    location: "Agafay & Sahara",
    image: "/images/venues/venue-desert-camp.jpg",
    text: "Une célébration spectaculaire entre dunes, lanternes, feu de camp et hospitalité haut de gamme.",
  },
  {
    icon: Waves,
    title: "Plages & lieux en bord de mer",
    location: "Tanger, Essaouira, Agadir",
    image: "/images/venues/venue-beach-seaside.jpg",
    text: "Des cérémonies face à l’océan et des réceptions élégantes portées par la lumière maritime.",
  },
];

export const galleryImages = [
  { src: "/images/gallery/gallery-ceremony.jpg", alt: "Cérémonie de mariage élégante", category: "Cérémonies", span: "md:row-span-2" },
  { src: "/images/gallery/gallery-table-decoration.jpg", alt: "Décoration de table raffinée", category: "Tables" },
  { src: "/images/gallery/gallery-floral-design.jpg", alt: "Composition florale premium", category: "Décoration" },
  { src: "/images/gallery/gallery-couple-portrait.jpg", alt: "Portrait de couple", category: "Couples", span: "md:row-span-2" },
  { src: "/images/gallery/gallery-venue-architecture.jpg", alt: "Lieu marocain d’exception", category: "Lieux" },
  { src: "/images/gallery/gallery-evening-party.jpg", alt: "Soirée de mariage", category: "Soirées" },
  { src: "/images/gallery/gallery-cake.jpg", alt: "Wedding cake élégant", category: "Décoration" },
  { src: "/images/gallery/gallery-rings.jpg", alt: "Détails précieux de mariage", category: "Cérémonies" },
];

export const whyChooseUs = [
  {
    title: "Un réseau privilégié au Maroc",
    text: "Nous sélectionnons des lieux, artisans et prestataires fiables dans les grandes villes comme dans les destinations plus confidentielles.",
  },
  {
    title: "Une esthétique raffinée",
    text: "Chaque ambiance est construite avec une palette, une matière, une lumière et un rythme pensés pour raconter votre histoire.",
  },
  {
    title: "Une coordination sereine",
    text: "Budgets, rétroplanning, production, invités et jour J sont pilotés avec méthode pour que vous puissiez vivre pleinement la célébration.",
  },
];

export const testimonials = [
  {
    name: "Salma & Youssef",
    location: "Marrakech",
    quote:
      "Maison Amara a transformé notre week-end en une expérience élégante, chaleureuse et parfaitement orchestrée. Nous avons profité de chaque instant.",
  },
  {
    name: "Nadia & Karim",
    location: "Casablanca",
    quote:
      "Le niveau de détail, la douceur de l’équipe et la qualité des prestataires ont dépassé nos attentes. Tout semblait simple, alors que tout était précis.",
  },
  {
    name: "Leila & Adam",
    location: "Agafay",
    quote:
      "Nous vivons à Paris et voulions un mariage au Maroc sans stress. Leur accompagnement à distance a été clair, fluide et très rassurant.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Écoute & vision",
    text: "Nous découvrons votre histoire, vos priorités, votre budget et l’émotion que vous souhaitez créer.",
  },
  {
    step: "02",
    title: "Concept & sélection",
    text: "Nous définissons l’univers, proposons les lieux et réunissons les prestataires les plus adaptés.",
  },
  {
    step: "03",
    title: "Production & détails",
    text: "Planning, design, devis, invités, logistique et coordination avancent avec un suivi clair.",
  },
  {
    step: "04",
    title: "Célébration",
    text: "Le jour J, notre équipe pilote chaque séquence pour vous laisser vivre une journée légère et inoubliable.",
  },
];

export const faqs = [
  {
    question: "Travaillez-vous avec des couples vivant à l’étranger ?",
    answer:
      "Oui. Nous accompagnons régulièrement des couples en destination wedding avec des rendez-vous en visioconférence, un planning partagé et une coordination locale complète.",
  },
  {
    question: "Pouvez-vous gérer uniquement la coordination du jour J ?",
    answer:
      "Oui, si les principaux prestataires sont déjà réservés. Nous reprenons le dossier plusieurs semaines avant le mariage pour sécuriser le timing et les responsabilités.",
  },
  {
    question: "Aidez-vous à trouver le lieu de réception ?",
    answer:
      "Oui. Nous proposons une sélection ciblée selon la ville, le nombre d’invités, l’ambiance recherchée et les contraintes techniques du projet.",
  },
  {
    question: "Le devis est-il personnalisé ?",
    answer:
      "Chaque devis est construit sur mesure selon le niveau d’accompagnement, la destination, la durée de l’événement et les services souhaités.",
  },
];

export const stats = [
  { value: "5", label: "destinations majeures" },
  { value: "30+", label: "prestataires partenaires" },
  { value: "100%", label: "approche sur mesure" },
];

export const venueCategories = ["Riads", "Palaces", "Villas", "Jardins", "Désert", "Bord de mer"];

export const galleryCategories = ["Cérémonies", "Décoration", "Tables", "Couples", "Lieux", "Soirées"];

export const values = [
  { icon: Star, title: "Excellence", text: "Un niveau d’exigence constant, du premier appel au dernier départ d’invité." },
  { icon: Palette, title: "Élégance", text: "Des choix esthétiques sobres, luxueux et adaptés au lieu comme au couple." },
  { icon: GlassWater, title: "Hospitalité", text: "Une attention sincère portée au confort des mariés, familles et invités." },
];
