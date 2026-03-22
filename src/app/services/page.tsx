import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

const allServices = [
  {
    title: "Tests & Dépistages",
    description:
      "Réalisez des tests et dépistages rapides directement dans votre pharmacie Giropharm. Glycémie, cholestérol, tension artérielle et bien d'autres examens accessibles sans rendez-vous.",
    category: "Prévention",
    image: "/images/services/depistage.jpg",
  },
  {
    title: "Mon RDV Santé : Vaccinations",
    description:
      "Prenez rendez-vous pour vous faire vacciner directement en pharmacie. Grippe, Covid-19 et autres vaccins réalisés par votre pharmacien en toute sécurité.",
    category: "Prévention",
    image: "/images/services/vaccination.jpg",
  },
  {
    title: "Mon RDV Santé : Suivi de traitement",
    description:
      "Bénéficiez d'un suivi personnalisé de votre traitement. Votre pharmacien vous accompagne pour optimiser l'efficacité de vos médicaments.",
    category: "Accompagnement",
    image: "/images/services/entretiens.jpg",
  },
  {
    title: "Mon RDV Santé : Grossesse",
    description:
      "Un accompagnement dédié pour les futures mamans. Conseils nutrition, compléments alimentaires, préparation de la trousse maternité.",
    category: "Accompagnement",
    image: "/images/services/grossesse.png",
  },
  {
    title: "Mon RDV Santé : Diabète",
    description:
      "Suivi et accompagnement des patients diabétiques. Contrôle glycémique, conseils hygiéno-diététiques et gestion du traitement.",
    category: "Accompagnement",
    image: "/images/services/diabete.png",
  },
  {
    title: "Mon RDV Santé : Cancer",
    description:
      "Accompagnement des patients atteints de cancer. Gestion des effets secondaires des traitements, conseils et soutien au quotidien.",
    category: "Accompagnement",
    image: "/images/services/cancer.jpg",
  },
  {
    title: "Mon RDV Sport",
    description:
      "Conseils et bilans pour les sportifs de tous niveaux. Nutrition sportive, prévention des blessures et récupération.",
    category: "Bien-être",
    image: "/images/services/sport.png",
  },
  {
    title: "1ers soins et trousse à pharmacie",
    description:
      "Conseils pour constituer votre trousse à pharmacie et formation aux premiers soins. Soyez prêt pour toutes les situations.",
    category: "Prévention",
    image: "/images/services/trousse-secours.jpg",
  },
  {
    title: "Location de matériel médical",
    description:
      "Location de béquilles, fauteuils roulants, lits médicalisés et autres équipements. Conseil et installation à domicile.",
    category: "Services pratiques",
    image: "/images/services/location-materiel.jpg",
  },
  {
    title: "Scan d'ordonnance",
    description:
      "Photographiez votre ordonnance et envoyez-la à votre pharmacie. Vos médicaments seront prêts à votre arrivée.",
    category: "Services pratiques",
    image: "/images/services/scan-ordonnance.jpg",
  },
  {
    title: "Envoi d'ordonnance et livraison",
    description:
      "Envoyez votre ordonnance en ligne et faites-vous livrer vos médicaments directement à domicile.",
    category: "Services pratiques",
    image: "/images/services/livraison.jpg",
  },
  {
    title: "Recyclage de médicaments",
    description:
      "Rapportez vos médicaments non utilisés ou périmés en pharmacie. Ils seront recyclés de manière éco-responsable via Cyclamed.",
    category: "Éco-responsabilité",
    image: "/images/services/recyclage.jpg",
  },
  {
    title: "Mise à jour de la carte vitale",
    description:
      "Mettez à jour votre carte vitale directement dans votre pharmacie Giropharm, rapidement et gratuitement.",
    category: "Services pratiques",
    image: "/images/services/carte-vitale.jpg",
  },
  {
    title: "Services à venir",
    description:
      "De nouveaux services sont en préparation pour toujours mieux répondre à vos besoins de santé au quotidien.",
    category: "Nouveauté",
    image: "/images/services/service-a-venir.jpg",
  },
];

const categories = [
  "Tous",
  "Prévention",
  "Accompagnement",
  "Bien-être",
  "Services pratiques",
  "Éco-responsabilité",
];

export default function Services() {
  return (
    <>
      {/* Hero with image */}
      <section className="bg-cream relative overflow-hidden grain">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-primary/5 blob" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Votre pharmacien au quotidien
              </span>
              <h1 className="text-4xl lg:text-5xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                A votre{" "}
                <span className="text-green-primary italic">service</span>
              </h1>
              <p className="text-lg text-gray-text leading-relaxed">
                Votre pharmacien Giropharm vous propose une large gamme de
                services pour prendre soin de votre santé au quotidien. Des
                services pratiques et innovants, accessibles dans toutes nos
                pharmacies.
              </p>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                <Image
                  src="/images/content/engagement-2.jpg"
                  alt="Services Giropharm en pharmacie"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/20 to-transparent" />
              </div>
              {/* Floating service icons */}
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg animate-float">
                <Image
                  src="/images/engagements/services.png"
                  alt="Services"
                  width={48}
                  height={48}
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg animate-float" style={{ animationDelay: "3s" }}>
                <Image
                  src="/images/engagements/prevention.png"
                  alt="Prévention"
                  width={48}
                  height={48}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section className="bg-white border-b border-gray-medium/50 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => (
              <span
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  cat === "Tous"
                    ? "bg-green-primary text-white"
                    : "bg-cream text-plum hover:bg-green-50 hover:text-green-primary"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((service) => (
              <div
                key={service.title}
                className="group relative rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-80" style={{ WebkitMaskImage: "radial-gradient(white, black)" }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="self-start text-xs font-semibold text-white bg-green-primary px-3 py-1 rounded-full mb-3">
                    {service.category}
                  </span>
                  <h3 className="text-xl font-[family-name:var(--font-dm-serif)] text-white mb-2 drop-shadow-lg">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white leading-relaxed line-clamp-2 drop-shadow-md">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-green-primary font-semibold mt-3 group-hover:gap-2 transition-all drop-shadow-md">
                    En savoir plus
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lili banner */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-pink-50 to-yellow-50">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-1/2 p-8 lg:p-12">
                <h2 className="text-2xl lg:text-3xl font-[family-name:var(--font-dm-serif)] text-plum mb-4">
                  La santé en s&apos;amusant avec Lili
                </h2>
                <p className="text-gray-text leading-relaxed mb-6">
                  Un programme dédié aux enfants pour apprendre les bons
                  réflexes santé en s&apos;amusant.
                </p>
                <Link
                  href="/lili"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-colors text-sm"
                >
                  Découvrir Lili
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="lg:w-1/2 relative h-48 lg:h-64">
                <Image
                  src="/images/services/lili-bandeau.png"
                  alt="La santé avec Lili"
                  fill
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-plum text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-[family-name:var(--font-dm-serif)] mb-4">
            Besoin d&apos;un service en particulier ?
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Rendez-vous dans votre pharmacie Giropharm la plus proche pour
            bénéficier de tous nos services.
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-colors"
          >
            Trouver ma pharmacie
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
