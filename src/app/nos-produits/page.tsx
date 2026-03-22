import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, ChevronRight } from "lucide-react";

const giropharmProducts = [
  {
    title: "Visage",
    description:
      "Des soins visage formulés pour tous les types de peau. Crèmes hydratantes, sérums, nettoyants et soins anti-âge.",
    icon: "/images/icons/fleur-visage.png",
    flower: "/images/produits/fleur-bleu.png",
    accent: "from-pink-50 to-rose-100",
    accentBorder: "border-pink-200",
  },
  {
    title: "Corps",
    description:
      "Prenez soin de votre corps avec notre gamme de laits corporels, huiles, gommages et soins ciblés.",
    icon: "/images/icons/fleur-corps.png",
    flower: "/images/produits/fleur-peche.png",
    accent: "from-orange-50 to-amber-100",
    accentBorder: "border-orange-200",
  },
  {
    title: "Hygiène",
    description:
      "Une gamme complète de produits d'hygiène quotidienne pour toute la famille. Gels douche, shampoings, soins dentaires.",
    icon: "/images/icons/fleur-hygiene.png",
    flower: "/images/produits/fleur-corail.png",
    accent: "from-teal-50 to-emerald-100",
    accentBorder: "border-teal-200",
  },
  {
    title: "Lili - Gamme enfants",
    description:
      "Une gamme spécifiquement conçue pour les enfants. Des produits doux et adaptés aux peaux sensibles des plus petits.",
    icon: "/images/icons/fleur-lili.png",
    flower: "/images/produits/gamme-nep.png",
    accent: "from-yellow-50 to-amber-100",
    accentBorder: "border-yellow-200",
  },
];

export default function NosProducts() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream relative overflow-hidden grain">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-primary/5 blob" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Qualité &amp; prix doux
              </span>
              <h1 className="text-4xl lg:text-5xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                Nos{" "}
                <span className="text-green-primary italic">produits</span>
              </h1>
              <p className="text-lg text-gray-text leading-relaxed">
                Des produits pour toute la famille, développés par des
                pharmaciens et fabriqués en France. Disponibles dans toutes les
                pharmacies Giropharm.
              </p>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                <Image
                  src="/images/produits/produit-1.jpg"
                  alt="Gamme de produits Giropharm et NEP"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg animate-float">
                <Image
                  src="/images/icons/fleur-hygiene.png"
                  alt="Hygiène"
                  width={48}
                  height={48}
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg animate-float" style={{ animationDelay: "3s" }}>
                <Image
                  src="/images/icons/fleur-visage.png"
                  alt="Visage"
                  width={48}
                  height={48}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gamme Giropharm — Grande section vitrine */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Marque exclusive
              </span>
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                La gamme{" "}
                <span className="text-green-primary italic">Giropharm</span>
              </h2>
              <p className="text-gray-text text-lg leading-relaxed mb-6">
                Quatre gammes de produits de qualité, développées par des
                pharmaciens pour répondre aux besoins de toute la famille.
                Formulés avec soin, fabriqués en France.
              </p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-primary">4</div>
                  <div className="text-xs text-gray-text mt-1">Gammes</div>
                </div>
                <div className="w-px h-10 bg-gray-medium" />
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-primary">100%</div>
                  <div className="text-xs text-gray-text mt-1">Made in France</div>
                </div>
                <div className="w-px h-10 bg-gray-medium" />
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-primary">Prix</div>
                  <div className="text-xs text-gray-text mt-1">tout doux</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                <Image
                  src="/images/produits/produit-3.jpg"
                  alt="La gamme complète Giropharm — Visage, Corps, Hygiène"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg animate-float">
                <Image
                  src="/images/icons/fleur-visage.png"
                  alt="Visage"
                  width={48}
                  height={48}
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg animate-float" style={{ animationDelay: "3s" }}>
                <Image
                  src="/images/icons/fleur-corps.png"
                  alt="Corps"
                  width={48}
                  height={48}
                />
              </div>
            </div>
          </div>

          {/* 4 gammes — cartes illustrées */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {giropharmProducts.map((product) => (
              <div
                key={product.title}
                className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${product.accent} border ${product.accentBorder} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="relative h-44 flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.flower}
                    alt=""
                    width={120}
                    height={120}
                    className="object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-sm"
                  />
                </div>
                <div className="p-6 pt-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
                      <Image
                        src={product.icon}
                        alt={product.title}
                        width={28}
                        height={28}
                        className="object-contain"
                      />
                    </div>
                    <h3 className="text-lg font-[family-name:var(--font-dm-serif)] text-plum group-hover:text-green-primary transition-colors">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-text leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-green-primary font-semibold group-hover:gap-2 transition-all">
                    Découvrir
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEP La Marque — section immersive */}
      <section className="relative overflow-hidden bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Parapharmacie
              </span>
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mt-3 mb-6">
                NEP{" "}
                <span className="text-green-primary italic">La Marque</span>
              </h2>
              <p className="text-gray-text text-lg leading-relaxed mb-8">
                Une gamme complète de produits parapharmaceutiques : coutelleries,
                dentaire, douche, accessoires, cosmétiques, orthopédie, premiers
                soins et bien d&apos;autres encore. Qualité professionnelle à
                prix accessibles.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  "Coutelleries",
                  "Dentaire",
                  "Douche",
                  "Accessoires",
                  "Cosmétiques",
                  "Orthopédie",
                  "Premiers soins",
                  "Contrôle",
                  "Conseils",
                ].map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-2 bg-white rounded-lg text-xs font-medium text-plum text-center border border-gray-medium/30 hover:border-green-primary/30 hover:text-green-primary transition-colors cursor-pointer"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-plum/10">
                <Image
                  src="/images/produits/produit-1.jpg"
                  alt="Gamme NEP La Marque — produits parapharmaceutiques"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-plum text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] mb-4">
            Rendez-vous dans votre pharmacie Giropharm
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Découvrez l&apos;ensemble de nos produits en pharmacie. Nos
            pharmaciens sont là pour vous conseiller et vous orienter vers les
            produits les plus adaptés à vos besoins.
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-colors"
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
