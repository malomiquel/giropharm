import Link from "next/link";
import Image from "next/image";
import {
  Baby,
  BookOpen,
  Smile,
  Palette,
  Heart,
  Star,
  Sparkles,
  MapPin,
  ArrowRight,
  Gamepad2,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Apprendre en s'amusant",
    description:
      "Des contenus ludiques et éducatifs pour initier les enfants aux bons réflexes santé dès le plus jeune âge.",
  },
  {
    icon: Smile,
    title: "Des personnages attachants",
    description:
      "Lili et ses amis accompagnent les enfants dans leurs aventures santé avec humour et bienveillance.",
  },
  {
    icon: Palette,
    title: "Activités créatives",
    description:
      "Coloriages, jeux, quiz et activités manuelles autour de la santé, de l'hygiène et du bien-être.",
  },
  {
    icon: Heart,
    title: "Hygiène et bien-être",
    description:
      "Apprendre les gestes d'hygiène quotidiens de manière fun : se brosser les dents, se laver les mains...",
  },
  {
    icon: Gamepad2,
    title: "Jeux interactifs",
    description:
      "Des jeux et quiz pour tester ses connaissances santé tout en s'amusant avec ses parents.",
  },
  {
    icon: Star,
    title: "Produits dédiés",
    description:
      "Une gamme de produits Lili spécialement conçue pour les enfants, douce et adaptée à leur peau sensible.",
  },
];

const topics = [
  "Se laver les mains",
  "Brosser ses dents",
  "Bien manger",
  "Le sommeil",
  "Les bobos du quotidien",
  "Les microbes",
  "Le soleil et la peau",
  "Les émotions",
];

export default function Lili() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-40 h-40 bg-yellow-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-pink-400 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-purple-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 rounded-full text-pink-600 text-sm font-medium mb-6">
                <Baby className="w-4 h-4" />
                Pour les enfants
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold font-[family-name:var(--font-dm-serif)] text-plum mb-6">
                La santé en s&apos;amusant avec{" "}
                <span className="text-pink-500">Lili</span>
              </h1>
              <p className="text-lg text-gray-text leading-relaxed mb-8">
                Lili est le programme santé de Giropharm dédié aux enfants.
                Apprendre les bons réflexes santé tout en s&apos;amusant, c&apos;est
                possible avec Lili et ses amis !
              </p>
              <Link
                href="/trouver-pharmacie"
                className="inline-flex items-center gap-2 px-8 py-4 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-colors shadow-lg shadow-pink-500/25"
              >
                <Sparkles className="w-5 h-5" />
                Découvrir en pharmacie
              </Link>
            </div>
            <div className="lg:w-1/2">
              <div className="relative w-80 h-80 mx-auto">
                <Image src="/images/services/lili-bandeau.png" alt="Lili" fill className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-[family-name:var(--font-dm-serif)] text-plum mb-4">
              Qu&apos;est-ce que le programme Lili ?
            </h2>
            <p className="text-gray-text text-lg">
              Un programme complet pour apprendre les bons réflexes santé dès le
              plus jeune âge, de manière ludique et amusante.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl border border-gray-medium hover:border-pink-200 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-pink-50 flex items-center justify-center mb-5 group-hover:bg-pink-500 transition-colors">
                  <feature.icon className="w-7 h-7 text-pink-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-plum mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-dm-serif)] text-plum text-center mb-12">
            Les thèmes abordés avec Lili
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {topics.map((topic) => (
              <div
                key={topic}
                className="bg-white p-6 rounded-2xl text-center hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-pink-100 flex items-center justify-center group-hover:bg-pink-500 transition-colors">
                  <Sparkles className="w-6 h-6 text-pink-500 group-hover:text-white transition-colors" />
                </div>
                <span className="font-medium text-plum text-sm">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-dm-serif)] mb-4">
            Retrouvez Lili dans votre pharmacie
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Demandez les activités et produits Lili à votre pharmacien
            Giropharm. Disponibles dans toutes nos pharmacies.
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-pink-500 rounded-full font-semibold hover:bg-pink-50 transition-colors"
          >
            <MapPin className="w-5 h-5" />
            Trouver ma pharmacie
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
