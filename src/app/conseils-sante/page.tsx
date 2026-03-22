"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Filter } from "lucide-react";

const categories = [
  "Tous",
  "Bébé & Grossesse",
  "Cancéro",
  "Enfants & Ados",
  "Santé quotidienne",
  "Séniors",
];

const articles = [
  {
    id: 1,
    category: "Bébé & Grossesse",
    title: "Parlons Grossesse avec votre pharmacien",
    excerpt:
      "Votre pharmacien Giropharm vous accompagne tout au long de votre grossesse. Découvrez nos conseils personnalisés pour vivre sereinement cette période unique.",
    image: "/images/articles/grossesse.jpg",
    date: "15 mars 2026",
  },
  {
    id: 2,
    category: "Cancéro",
    title: "Mars Bleu : prévenons le cancer colorectal",
    excerpt:
      "Le cancer colorectal est le 2e cancer le plus meurtrier en France. Pourtant, détecté tôt, il se guérit dans 9 cas sur 10. Découvrez comment vous faire dépister.",
    image: "/images/articles/mars-bleu.jpg",
    date: "1 mars 2026",
  },
  {
    id: 3,
    category: "Santé quotidienne",
    title: "Bilan de prévention : votre check-up santé",
    excerpt:
      "Votre pharmacien Giropharm vous propose un bilan de prévention complet pour faire le point sur votre santé et adopter les bons réflexes.",
    image: "/images/articles/bilan-prevention.jpg",
    date: "28 février 2026",
  },
  {
    id: 4,
    category: "Bébé & Grossesse",
    title: "Grossesse et bien-être au quotidien",
    excerpt:
      "Découvrez nos conseils pour vivre votre grossesse en toute sérénité : alimentation, activité physique, soins et préparation à l'arrivée de bébé.",
    image: "/images/articles/grossesse-bien-etre.jpg",
    date: "20 février 2026",
  },
  {
    id: 5,
    category: "Enfants & Ados",
    title: "Les premières dents de bébé",
    excerpt:
      "Les poussées dentaires peuvent être inconfortables pour bébé. Votre pharmacien vous conseille pour soulager votre enfant et prendre soin de ses premières dents.",
    image: "/images/articles/bebe-dents.jpg",
    date: "15 février 2026",
  },
  {
    id: 6,
    category: "Santé quotidienne",
    title: "L'appli May : votre compagnon santé",
    excerpt:
      "Découvrez l'application May, votre assistant santé au quotidien. Suivi de traitement, rappels et conseils personnalisés directement sur votre smartphone.",
    image: "/images/articles/appli-may.jpg",
    date: "10 février 2026",
  },
  {
    id: 7,
    category: "Séniors",
    title: "Fuites urinaires : en parler pour mieux vivre",
    excerpt:
      "Les fuites urinaires touchent des millions de personnes. Votre pharmacien vous accompagne avec des solutions adaptées et des conseils discrets.",
    image: "/images/articles/fuites-urinaires.jpg",
    date: "5 février 2026",
  },
];

export default function ConseilsSante() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "Tous" || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-cream relative overflow-hidden grain">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-primary/5 blob" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Conseils de vos pharmaciens
              </span>
              <h1 className="text-4xl lg:text-5xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                Parlons de votre{" "}
                <span className="text-green-primary italic">santé</span>
              </h1>
              <p className="text-lg text-gray-text leading-relaxed">
                Retrouvez tous nos articles et conseils santé rédigés par les
                pharmaciens Giropharm pour vous accompagner au quotidien.
              </p>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                <Image
                  src="/images/content/engagement-1.jpg"
                  alt="Conseils santé Giropharm"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg animate-float">
                <Image
                  src="/images/engagements/patient.png"
                  alt="Patient"
                  width={48}
                  height={48}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-medium sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Search */}
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-text" />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-medium focus:outline-none focus:border-green-primary focus:ring-2 focus:ring-plum/20 text-sm"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-text">
              <Filter className="w-4 h-4" />
              <span>{filteredArticles.length} articles</span>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? "bg-green-primary text-white"
                    : "bg-cream text-plum hover:bg-green-50 hover:text-green-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles grid */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-text text-lg">
                Aucun article trouvé pour votre recherche.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group relative rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 aspect-[2/3]" style={{ WebkitMaskImage: "radial-gradient(white, black)" }}
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/20" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block px-3 py-1 bg-green-primary text-white text-xs font-semibold rounded-full">
                        {article.category}
                      </span>
                      <span className="text-xs text-white drop-shadow-md">
                        {article.date}
                      </span>
                    </div>
                    <h3 className="font-bold text-white mb-2 text-xl font-[family-name:var(--font-dm-serif)] drop-shadow-lg">
                      {article.title}
                    </h3>
                    <p className="text-sm text-white leading-relaxed line-clamp-3 drop-shadow-md">
                      {article.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Load more */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-green-primary text-green-primary rounded-full font-semibold hover:bg-green-primary hover:text-white transition-colors">
              Charger plus d&apos;articles
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
