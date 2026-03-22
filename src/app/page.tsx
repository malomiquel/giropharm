import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  Star,
  Sparkles,
} from "lucide-react";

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
    color: "from-rose-200 to-pink-100",
    accent: "bg-rose-400",
  },
  {
    category: "Santé quotidienne",
    title: "Mars Bleu : prévenons le cancer colorectal",
    excerpt:
      "Le dépistage du cancer colorectal sauve des vies. Découvrez comment vous faire dépister.",
    color: "from-sky to-blue-100",
    accent: "bg-sky",
  },
  {
    category: "Beauté",
    title: "Un tatouage, et après ?",
    excerpt:
      "Les bons gestes pour prendre soin de votre peau après un tatouage.",
    color: "from-violet-200 to-purple-100",
    accent: "bg-violet-400",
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
              <p className="text-lg text-gray-text max-w-lg mb-10 leading-relaxed">
                Plus de 700 pharmaciens engagés vous accompagnent au quotidien
                avec écoute, bienveillance et des services innovants.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/trouver-pharmacie"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-all hover:shadow-lg hover:shadow-green-primary/20 hover:-translate-y-0.5"
                >
                  <MapPin className="w-5 h-5" />
                  Trouver ma pharmacie
                </Link>
                <Link
                  href="/nos-engagements"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-plum/20 text-plum rounded-full font-semibold hover:border-plum hover:bg-plum hover:text-white transition-all"
                >
                  Nos engagements
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Hero visual with real images */}
            <div className="lg:w-1/2 relative">
              <div className="relative w-full max-w-md mx-auto">
                {/* Main image */}
                <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                  <Image
                    src="/images/content/trouver-pharmacie.jpeg"
                    alt="Votre pharmacien Giropharm"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/30 to-transparent" />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-medium/50 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-plum font-[family-name:var(--font-jakarta)]">700+</p>
                      <p className="text-xs text-gray-text">pharmacies en France</p>
                    </div>
                  </div>
                </div>
                {/* Floating accent blob */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-primary/10 blob animate-morph" />
              </div>
            </div>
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

      {/* Services with image */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 60"
            className="w-full h-12 text-cream"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C480,60 960,20 1440,50 L1440,0 Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                A votre service
              </span>
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                Des services pratiques et innovants
              </h2>
              <p className="text-gray-text leading-relaxed mb-8">
                Tests & dépistages, vaccinations, suivi de traitement, scan
                d&apos;ordonnance, livraison... votre pharmacien Giropharm vous
                propose une gamme complète de services au quotidien.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Vaccinations",
                  "Tests & dépistages",
                  "Scan d'ordonnance",
                  "Livraison à domicile",
                  "Suivi de traitement",
                  "RDV santé",
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-2 text-sm text-plum"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-green-primary shrink-0" />
                    {service}
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-all hover:shadow-lg hover:shadow-green-primary/20"
              >
                Voir tous nos services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/content/engagement-1.jpg"
                  alt="Services Giropharm"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-primary/10 blob" />
            </div>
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
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-medium/30"
              >
                <div className={`h-44 bg-gradient-to-br ${article.color} relative`}>
                  <div className={`absolute bottom-3 left-3 w-2 h-8 ${article.accent} rounded-full`} />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-green-50 text-green-primary text-xs font-semibold rounded-full mb-3">
                    {article.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-dm-serif)] text-plum mb-2 text-lg group-hover:text-green-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-text leading-relaxed">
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

      {/* Products banner with images */}
      <section className="relative py-20 lg:py-28 bg-green-primary overflow-hidden grain">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-green-dark rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-white">
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] mb-4">
                Des produits pour toute la famille à prix tout doux
              </h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                Découvrez nos gammes NEP et Giropharm : hygiène, beauté visage,
                beauté corps et la gamme Lili pour les enfants.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/nos-produits"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-primary rounded-full font-semibold hover:bg-cream transition-colors"
                >
                  Découvrir nos produits
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/carte-fidelite"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
                >
                  <Star className="w-5 h-5" />
                  Ma carte fidélité
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { src: "/images/icons/fleur-hygiene.png", label: "Hygiène" },
                  { src: "/images/icons/fleur-visage.png", label: "Beauté Visage" },
                  { src: "/images/icons/fleur-corps.png", label: "Beauté Corps" },
                  { src: "/images/icons/fleur-lili.png", label: "Lili Enfants" },
                ].map((product) => (
                  <div
                    key={product.label}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all"
                  >
                    <div className="w-16 h-16 mx-auto mb-3 relative">
                      <Image
                        src={product.src}
                        alt={product.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-white font-medium text-sm">
                      {product.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Trouver pharmacie */}
      <section className="py-20 lg:py-28 bg-cream relative overflow-hidden">
        <div className="absolute inset-0 leaf-pattern opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-green-primary/10 flex items-center justify-center">
            <MapPin className="w-10 h-10 text-green-primary" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mb-4">
            Trouvez votre pharmacie Giropharm
          </h2>
          <p className="text-gray-text text-lg mb-10 max-w-xl mx-auto">
            Plus de 700 pharmacies indépendantes partout en France, prêtes à
            vous accueillir et vous conseiller.
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-green-primary text-white rounded-full font-semibold text-lg hover:bg-green-dark transition-all hover:shadow-xl hover:shadow-green-primary/20 hover:-translate-y-0.5"
          >
            <MapPin className="w-6 h-6" />
            Trouver ma pharmacie
          </Link>
        </div>
      </section>
    </>
  );
}
