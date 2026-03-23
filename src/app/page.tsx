import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import PharmacySearch from "@/components/pharmacy-search";

const engagements = [
  {
    image: "/images/engagements/reseau.png",
    title: "Réseau de pharmaciens indépendants",
    description:
      "Plus de 700 pharmaciens membres d'un collectif partageant une vision commune de la pharmacie.",
  },
  {
    image: "/images/engagements/patient.png",
    title: "L'humain au coeur de nos actions",
    description:
      "Écoute, bienveillance et accompagnement personnalisé pour chaque patient.",
  },
  {
    image: "/images/engagements/eco.png",
    title: "Pharmacie éco-responsable",
    description:
      "Engagés dans des pratiques durables pour réduire notre impact environnemental.",
  },
  {
    image: "/images/engagements/prevention.png",
    title: "Pôle prévention santé",
    description:
      "Mieux vaut prévenir que guérir : dépistages, vaccinations et consultations.",
  },
  {
    image: "/images/engagements/services.png",
    title: "Services pratiques et innovants",
    description:
      "Messagerie sécurisée, scan & collect, livraison à domicile et bien plus.",
  },
  {
    image: "/images/engagements/prix.png",
    title: "Toujours le juste prix",
    description:
      "Des offres promotionnelles toute l'année et une carte fidélité avantageuse.",
  },
];

const healthCategories = [
  "Allergies",
  "Beauté",
  "Bébé & Grossesse",
  "Nutrition",
  "Sport & Bien-être",
  "Séniors",
  "Santé quotidienne",
  "Diabète",
];

const articles = [
  {
    category: "Bébé & Grossesse",
    title: "Parlons Grossesse avec votre pharmacien",
    excerpt:
      "Votre pharmacien Giropharm vous accompagne tout au long de votre grossesse avec des conseils personnalisés.",
    image: "/images/articles/grossesse.jpg",
    date: "15 mars 2026",
  },
  {
    category: "Santé quotidienne",
    title: "Mars Bleu : prévenons le cancer colorectal",
    excerpt:
      "Le dépistage du cancer colorectal sauve des vies. Découvrez comment vous faire dépister.",
    image: "/images/articles/mars-bleu.jpg",
    date: "1 mars 2026",
  },
  {
    category: "Santé quotidienne",
    title: "Bilan de prévention : votre check-up santé",
    excerpt:
      "Votre pharmacien Giropharm vous propose un bilan de prévention complet pour faire le point sur votre santé.",
    image: "/images/articles/bilan-prevention.jpg",
    date: "28 février 2026",
  },
];

const offres = [
  {
    name: "COLLAGENE+ MULTI TYPE I, II, III, V, X",
    period: "Du 01.03.2026 au 31.03.2026",
    price: "15,99",
    priceUnit: "la boîte",
    details: [
      "COLLAGÈNE+ MULTI TYPE I, II, III, V, X",
      "Complément alimentaire",
      "15,99€ la boîte de 60 comprimés",
      "LABORATOIRE DES GRANIONS",
    ],
    legal:
      "Uniquement dans les pharmacies participantes / Dans la limite des stocks disponible / Image non contractuelle.",
  },
  {
    name: "PRORHINEL",
    period: "Du 01.03.2026 au 31.03.2026",
    price: "5,95",
    priceUnit: "le spray",
    priceSub: "soit 59,50€ le litre",
    details: [
      "PRORHINEL",
      "Enfants et adultes",
      "5,95€ le spray de 100 ml",
      "Laboratoires HALEON",
    ],
    legal:
      "Uniquement dans les pharmacies participantes / Dans la limite des stocks disponible / Image non contractuelle.",
    legalExtra:
      "ProRhinel Spray Enfants-Adultes, spray nasal sous pression. Dispositif médical de classe IIa (CE0459). Fabricant : Haleon CH SARL. Lire attentivement les instructions figurant sur l'emballage. Haleon France - RCS Nanterre - RCS 672 012 580 (c) 2026 groupe Haleon.",
  },
  {
    name: "STÉRILUX PADS",
    period: "Du 01.03.2026 au 31.03.2026",
    price: "2,99",
    priceUnit: "le sachet",
    details: [
      "STÉRILUX PADS",
      "100% Coton Bio",
      "2,99€ le sachet de 160 pièces",
      "Laboratoires HARTMANN",
    ],
    legal:
      "Uniquement dans les pharmacies participantes / Dans la limite des stocks disponible / Image non contractuelle.",
  },
];

const quickLinks = [
  {
    image: "/images/icons/decouvrir-engagements.png",
    title: "Nos engagements",
    description: "Découvrez notre vision",
    href: "/nos-engagements",
  },
  {
    image: "/images/icons/decouvrir-services.png",
    title: "Nos services",
    description: "A votre service",
    href: "/services",
  },
  {
    image: "/images/icons/decouvrir-produits.png",
    title: "Nos produits",
    description: "Pour toute la famille",
    href: "/nos-produits",
  },
  {
    image: "/images/icons/decouvrir-rejoindre.png",
    title: "Nous rejoindre",
    description: "Devenez adhérent",
    href: "/nous-rejoindre",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-cream overflow-hidden grain">
        {/* Background organic shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-primary/5 blob animate-morph" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-coral/5 blob-2" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-green-primary/20 animate-float" />
        <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-coral/30 animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-primary/10 border border-green-primary/20 rounded-full text-green-primary text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                Depuis 1986
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-[family-name:var(--font-dm-serif)] text-plum leading-[1.15] mb-6">
                Un réseau de pharmaciens{" "}
                <span className="text-green-primary italic">indépendants</span>{" "}
                au service de votre santé
              </h1>
              <p className="text-lg text-gray-text max-w-lg mb-8 leading-relaxed">
                Plus de 700 pharmaciens engagés vous accompagnent au quotidien
                avec écoute, bienveillance et des services innovants.
              </p>
              <PharmacySearch />
              <div className="mt-4">
                <Link
                  href="/nos-engagements"
                  className="inline-flex items-center gap-2 text-plum/60 text-sm hover:text-green-primary transition-colors"
                >
                  Découvrir nos engagements
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div className="lg:w-1/2 relative">
              <div className="relative w-full max-w-md mx-auto">
                <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                  <Image
                    src="/images/hero/hero-main.jpg"
                    alt="Votre pharmacien Giropharm"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/30 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-medium/50 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-plum">700+</p>
                      <p className="text-xs text-gray-text">pharmacies en France</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-primary/10 blob animate-morph" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vidéo de présentation */}
      <section className="bg-cream py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl shadow-plum/10">
            <iframe
              src="https://www.youtube.com/embed/hD_Q7fMjcNM?autoplay=0&controls=1&rel=0&modestbranding=1"
              title="Présentation Giropharm"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Quick links with real images */}
      <section className="relative -mt-1 bg-cream pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="group bg-white rounded-2xl p-5 border border-gray-medium/50 hover:border-green-primary/30 hover:shadow-xl hover:shadow-green-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 mb-4 relative">
                  <Image
                    src={link.image}
                    alt={link.title}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <h3 className="font-bold text-plum text-sm group-hover:text-green-primary transition-colors font-[family-name:var(--font-jakarta)]">
                  {link.title}
                </h3>
                <p className="text-xs text-gray-text mt-1">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-plum relative overflow-hidden grain">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-green-primary rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-coral rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "700+", label: "Pharmaciens indépendants" },
              { value: "1986", label: "Année de création" },
              { value: "100%", label: "Indépendants" },
              { value: "6", label: "Engagements santé" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-green-primary">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 mt-2 uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Offres du mois */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-plum tracking-wide uppercase">
              Offres du mois
            </h2>
            <div className="w-12 h-1 bg-green-primary mx-auto mt-3 mb-6 rounded-full" />
            <p className="text-gray-text">Du 1 au 31 mars 2026</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {offres.map((offre) => (
              <div key={offre.name} className="rounded-2xl overflow-hidden border border-gray-medium/30 flex flex-col">
                {/* Card image area */}
                <div className="relative flex items-center justify-center p-8 min-h-[200px]" style={{ backgroundColor: "#8B9DC8" }}>
                  <div className="w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center shadow-lg shrink-0 z-10">
                    <span className="text-4xl font-black text-plum leading-none">{offre.price}<sup className="text-lg font-bold">€</sup></span>
                    <span className="text-xs text-gray-text mt-1 text-center px-2">{offre.priceUnit}</span>
                    {offre.priceSub && (
                      <span className="text-[10px] text-gray-text text-center px-2">{offre.priceSub}</span>
                    )}
                  </div>
                </div>
                {/* Card content */}
                <div className="p-5 flex flex-col gap-2 bg-white flex-1">
                  <h3 className="font-bold text-plum text-sm">{offre.name}</h3>
                  <p className="text-xs font-semibold text-plum">{offre.period}</p>
                  <div className="text-xs text-gray-text space-y-0.5">
                    {offre.details.map((d) => (
                      <p key={d}>{d}</p>
                    ))}
                  </div>
                  <p className="text-xs text-gray-text italic mt-1">{offre.legal}</p>
                  {offre.legalExtra && (
                    <p className="text-xs text-gray-text italic">{offre.legalExtra}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health articles */}
      <section className="py-20 lg:py-28 bg-cream-dark relative overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-green-primary/3 blob-2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
              Conseils santé
            </span>
            <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-4">
              Parlons de votre santé
            </h2>
            <p className="text-gray-text leading-relaxed">
              Retrouvez nos conseils et articles santé pour toute la famille.
            </p>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {healthCategories.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 bg-white text-plum text-sm font-medium rounded-full border border-gray-medium/50 hover:bg-green-primary hover:text-white hover:border-green-primary transition-all cursor-pointer"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Articles grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group relative rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 aspect-[2/3]"
                style={{ WebkitMaskImage: "radial-gradient(white, black)" }}
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-3 py-1 bg-green-primary text-white text-xs font-semibold rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-white/80">{article.date}</span>
                  </div>
                  <h3 className="font-bold text-white mb-2 text-xl drop-shadow-lg">
                    {article.title}
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed line-clamp-3 drop-shadow-md">
                    {article.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/conseils-sante"
              className="inline-flex items-center gap-2 text-green-primary font-semibold hover:text-green-dark transition-colors group"
            >
              Voir tous les articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Espace Lili */}
      <section className="relative overflow-hidden min-h-[400px] flex items-center">
        <Image
          src="/images/services/lili-bandeau.png"
          alt="Espace Lili"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="relative w-full text-center px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl lg:text-5xl font-bold text-plum uppercase mb-6 max-w-2xl mx-auto leading-tight">
            Lili : l&apos;espace santé dédié aux enfants
          </h2>
          <p className="text-plum/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Votre pharmacien Giropharm aide vos enfants à adopter les bons réflexes santé
            dès le plus jeune âge tout en s&apos;amusant !
          </p>
          <Link
            href="/lili"
            className="inline-flex items-center justify-center px-10 py-4 bg-plum text-white rounded-full font-semibold text-lg hover:bg-plum/90 transition-all"
          >
            Découvrir l&apos;univers Lili
          </Link>
        </div>
      </section>

      {/* Engagements with real images */}
      <section className="py-20 lg:py-28 bg-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
              Ce qui nous anime
            </span>
            <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-4">
              Nos engagements santé
            </h2>
            <p className="text-gray-text leading-relaxed">
              Le pharmacien Giropharm place vos besoins au coeur de toutes ses
              actions, avec une approche humaine et bienveillante.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {engagements.map((item) => (
              <div
                key={item.title}
                className="group bg-white p-8 rounded-2xl border border-gray-medium/50 hover:border-green-primary/30 hover:shadow-xl hover:shadow-green-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 mb-5 relative">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="64px"
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-[family-name:var(--font-dm-serif)] text-plum mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/nos-engagements"
              className="inline-flex items-center gap-2 text-green-primary font-semibold hover:text-green-dark transition-colors group"
            >
              Découvrir tous nos engagements
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
