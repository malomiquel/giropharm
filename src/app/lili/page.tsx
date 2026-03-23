import Link from "next/link";
import Image from "next/image";
import { Smartphone, BookOpen, Puzzle, Palette, ArrowRight, MapPin, Timer } from "lucide-react";

export default function Lili() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[480px] flex items-center">
        <Image
          src="/images/lili/lili-bandeau.png"
          alt="Univers Lili"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="relative w-full text-center px-4 sm:px-6 lg:px-8 py-24">
          <h1 className="text-4xl lg:text-6xl font-bold text-plum uppercase mb-6 max-w-3xl mx-auto leading-tight">
            La santé en s&apos;amusant avec Lili !
          </h1>
          <p className="text-plum/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Bienvenue dans l&apos;univers de Lili ! Votre pharmacien Giropharm aide vos enfants
            à adopter les bons réflexes santé dès le plus jeune âge tout en s&apos;amusant !
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center gap-2 px-10 py-4 bg-plum text-white rounded-full font-semibold text-lg hover:bg-plum/90 transition-all"
          >
            Trouver ma pharmacie
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Lili la mascotte */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl lg:text-4xl font-bold text-plum mb-6">
                Lili, la mascotte des pharmaciens Giropharm
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                Lili, la mascotte des pharmaciens GIROPHARM, est une petite fille qui se confronte
                tous les jours à des questions relatives à la santé : Pourquoi manger équilibré ?
                Qu&apos;est-ce qu&apos;un rhume, un vaccin, un médicament ? Comment soigner un bobo...
              </p>
              <p className="text-gray-text leading-relaxed mb-4">
                Imaginés il y a plus de 20 ans par les pharmaciens du réseau GIROPHARM spécialistes
                de la petite enfance, les albums de Lili livrent chaque trimestre, à travers des
                histoires ludiques et des conseils pédagogiques, des clés aux enfants et à leurs
                parents pour adopter les bons réflexes santé et hygiène.
              </p>
              <p className="text-gray-text leading-relaxed">
                Plusieurs applications mobiles gratuites au contenu interactif et éducatif sont
                également disponibles sur iOS et Android.
              </p>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/lili/lili-content.png"
                  alt="Lili la mascotte des pharmaciens Giropharm"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nouveau livre */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-72 h-80 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/lili/livre-corps-humain.png"
                  alt="Découvre le corps humain avec Lili"
                  fill
                  sizes="288px"
                  className="object-contain"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Nouveauté — Octobre 2025
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-plum mt-3 mb-4">
                &laquo;&nbsp;Découvre le corps humain avec Lili&nbsp;&raquo;
              </h2>
              <p className="text-gray-text leading-relaxed mb-2">
                Le nouveau guide <strong>positif et ludique</strong> pour expliquer la santé aux enfants !
                Publié aux éditions <strong>Scrineo</strong>, il est destiné aux <strong>8-13 ans</strong>.
              </p>
              <p className="text-gray-text leading-relaxed mb-6">
                Le livre est disponible dans toutes les pharmacies Giropharm participantes.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Découvrir le fonctionnement fascinant de leur corps",
                  "Comprendre les petits et grands bobos sans peur ni tabou",
                  "Apprendre à adopter les bons réflexes santé au quotidien",
                  "Aborder les grandes questions sur le corps humain",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-plum">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-primary shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/trouver-pharmacie"
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-all hover:shadow-lg hover:shadow-green-primary/20"
              >
                Disponible en pharmacie
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gamme produits */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Produits
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-plum mt-3 mb-6">
                Découvre la gamme Lili
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                Albums trimestriels, coloriages, posters et puzzles… retrouvez tous les produits
                Lili dans votre pharmacie Giropharm. Une gamme spécialement conçue pour les enfants.
              </p>
              <p className="text-gray-text leading-relaxed mb-8">
                Chaque trimestre, un nouvel album raconte une nouvelle aventure de Lili et de ses amis
                autour d&apos;un thème santé : l&apos;hygiène, le sommeil, l&apos;alimentation, les émotions...
              </p>
              <div className="bg-white rounded-2xl p-6 border border-gray-medium/50">
                <p className="font-bold text-plum mb-2">Album du moment</p>
                <p className="text-gray-text text-sm">Les astuces de Lili #2 — Au dodo avec Lili !</p>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-lg aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/lili/lili-produits.png"
                  alt="Gamme produits Lili"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application mobile */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/lili/lili-app.png"
                  alt="Application L'Univers de Lili"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                Application mobile
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-plum mt-3 mb-6">
                Découvre l&apos;appli &laquo;&nbsp;L&apos;univers de Lili&nbsp;&raquo;
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                Retrouvez Lili, Lulu et leur chien Rocket dans une application mobile ludique
                et éducative, disponible gratuitement sur <strong>App Store</strong> et <strong>Google Play</strong>.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: BookOpen, label: "Albums", desc: "Les aventures de Lili à lire en famille" },
                  { icon: Puzzle, label: "Puzzles", desc: "Des puzzles pour développer la concentration" },
                  { icon: Palette, label: "Coloriages", desc: "Des pages à colorier avec Lili et ses amis" },
                  { icon: Timer, label: "Minuteur d'écran", desc: "Pour gérer le temps devant les écrans" },
                ].map((item) => (
                  <div key={item.label} className="group p-4 rounded-xl border border-gray-medium/50 hover:border-green-primary/30 hover:shadow-md transition-all">
                    <div className="w-9 h-9 rounded-lg bg-green-primary/10 flex items-center justify-center mb-2 group-hover:bg-green-primary transition-colors">
                      <item.icon className="w-5 h-5 text-green-primary group-hover:text-white transition-colors" />
                    </div>
                    <p className="font-bold text-plum text-sm">{item.label}</p>
                    <p className="text-gray-text text-xs mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link
                  href="https://apps.apple.com/fr/app/lunivers-de-lili/id1582774408"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-plum text-white rounded-full text-sm font-semibold hover:bg-plum/90 transition-colors"
                >
                  App Store — iOS
                </Link>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.app.giropharm.univers.lili&gl=FR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-plum text-white rounded-full text-sm font-semibold hover:bg-plum/90 transition-colors"
                >
                  Google Play
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vidéo */}
      <section className="py-12 lg:py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl shadow-plum/10">
            <iframe
              src="https://www.youtube.com/embed/-6fB3PPo8KM?autoplay=0&controls=1&rel=0&modestbranding=1"
              title="L'univers de Lili"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-plum relative overflow-hidden grain">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-green-primary rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-green-primary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Retrouvez Lili dans votre pharmacie
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Demandez les activités et produits Lili à votre pharmacien Giropharm.
            Disponibles dans toutes nos pharmacies participantes.
          </p>
          <Link
            href="/trouver-pharmacie"
            className="inline-flex items-center gap-2 px-10 py-5 bg-green-primary text-white rounded-full font-semibold text-lg hover:bg-green-dark transition-all hover:shadow-xl hover:shadow-green-primary/20"
          >
            <MapPin className="w-6 h-6" />
            Trouver ma pharmacie
          </Link>
        </div>
      </section>
    </>
  );
}
