import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const engagements = [
  {
    icon: "/images/engagements/reseau.png",
    title: "Un réseau de pharmaciens indépendants",
    description:
      "Créé en 1986 par des pharmaciens, le réseau GIROPHARM regroupe plus de 700 pharmaciens indépendants. Partageant une vision commune du métier, les pharmaciens GIROPHARM défendent un modèle de pharmacie où plus d'expertise santé et d'innovation pratiques riment aussi avec plus d'humanité !",
    secondary:
      "A une époque où certains territoires sont désertés par les médecins alors que les besoins en matière de santé se multiplient, le pharmacien est le seul professionnel de santé de proximité disponible au quotidien sans rendez-vous. Sa valeur ajoutée est plus que jamais dans l'écoute, le conseil et l'accompagnement des patients.",
  },
  {
    icon: "/images/engagements/patient.png",
    title: "Le patient au coeur de notre métier",
    description:
      "Le pharmacien GIROPHARM place vos besoins au coeur de toutes ses démarches. Il veille à vous écouter attentivement et à anticiper vos nouvelles attentes (bien-être, naturalité, éco-responsabilité…). Il voit le digital comme une formidable opportunité pour mieux vous servir et être toujours plus proche de vous.",
    secondary:
      "Votre pharmacien Giropharm est le professionnel de santé de proximité qui suit toute la famille, des plus jeunes aux plus âgés. Il vous accompagne dans votre parcours de soin en collaboration avec les autres professionnels de santé.",
  },
  {
    icon: "/images/engagements/eco.png",
    title: "Une pharmacie éco-responsable",
    description:
      "L'humain est la valeur essentielle pour votre pharmacien Giropharm. Il place l'écoute, la bienveillance et l'accompagnement des patients au coeur de son métier.",
  },
  {
    icon: "/images/engagements/prevention.png",
    title: "Un pôle de prévention santé",
    description:
      "Votre pharmacien Giropharm vous propose de nombreux services dédiés à la prévention et à l'accompagnement santé : entretiens pharmaceutiques, dépistages rapides, vaccination, RDV Santé (Diabète, Cancérologie, Femmes)…",
    secondary:
      "Votre pharmacien vous apporte des conseils sur les maux du quotidien et vous donne des explications sur vos traitements (posologie, effets secondaires, interactions, etc.) avec des mots simples, en toute confidentialité.",
  },
  {
    icon: "/images/engagements/services.png",
    title: "Des services pratiques en plus",
    description:
      "Votre pharmacien Giropharm vous facilite le quotidien en vous proposant des services ultra-pratiques et innovants : messagerie sécurisée, scan&collect, livraison à domicile, carte de fidélité…",
  },
  {
    icon: "/images/engagements/prix.png",
    title: "Des petits prix toute l'année",
    description:
      "Votre pharmacien Giropharm veille sur votre budget en vous proposant toujours le juste prix, et des offres promotionnelles attractives toute l'année.",
  },
];

export default function NosEngagements() {
  return (
    <>
      {/* Hero — full-bleed avec image */}
      <section className="relative overflow-hidden">
        <div className="relative h-[50vh] min-h-[400px]">
          <Image
            src="/images/engagements/hub-image.png"
            alt="Le réseau Giropharm — pharmacies indépendantes"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-plum/90 via-plum/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl">
                <span className="text-green-primary text-sm font-semibold uppercase tracking-wider">
                  Qui sommes-nous ?
                </span>
                <h1 className="text-4xl lg:text-5xl font-[family-name:var(--font-dm-serif)] text-white mt-3 mb-6">
                  Nos{" "}
                  <span className="text-green-primary italic">engagements</span>
                </h1>
                <p className="text-lg text-white/80 leading-relaxed">
                  Créé en 1986 par des pharmaciens, le réseau GIROPHARM regroupe
                  plus de 700 pharmaciens indépendants partageant une vision
                  commune du métier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro — pharmacien à l'écoute */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-plum/10">
                <Image
                  src="/images/engagements/engagement-photo-2.jpg"
                  alt="Un pharmacien à l'écoute et à vos côtés"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-xl shadow-lg animate-float">
                <Image
                  src="/images/engagements/patient.png"
                  alt="Patient"
                  width={48}
                  height={48}
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mb-6">
                Un pharmacien{" "}
                <span className="text-green-primary italic">à l&apos;écoute</span>{" "}
                et à vos côtés !
              </h2>
              <p className="text-gray-text text-lg leading-relaxed mb-6">
                A une époque où certains territoires sont désertés par les
                médecins alors que les besoins en matière de santé se
                multiplient, le pharmacien est le seul professionnel de santé de
                proximité disponible au quotidien sans rendez-vous.
              </p>
              <p className="text-gray-text leading-relaxed">
                Sa valeur ajoutée est plus que jamais dans l&apos;écoute, le
                conseil et l&apos;accompagnement des patients. Les pharmaciens
                GIROPHARM défendent un modèle de pharmacie où plus
                d&apos;expertise santé et d&apos;innovation pratiques riment
                aussi avec plus d&apos;humanité !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prévention & Services — section inversée */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-green-primary/10">
                <Image
                  src="/images/engagements/engagement-photo-1.jpg"
                  alt="Prévention et services pratiques en pharmacie Giropharm"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-white p-3 rounded-xl shadow-lg animate-float" style={{ animationDelay: "2s" }}>
                <Image
                  src="/images/engagements/prevention.png"
                  alt="Prévention"
                  width={48}
                  height={48}
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mb-6">
                Prévention &{" "}
                <span className="text-green-primary italic">
                  Services pratiques
                </span>
              </h2>
              <p className="text-gray-text text-lg leading-relaxed mb-6">
                Votre pharmacien Giropharm vous propose de nombreux services
                dédiés à la prévention et à l&apos;accompagnement santé :
                entretiens pharmaceutiques, dépistages rapides, vaccination, RDV
                Santé (Diabète, Cancérologie, Femmes)…
              </p>
              <p className="text-gray-text leading-relaxed">
                Votre pharmacien vous apporte des conseils sur les maux du
                quotidien et vous donne des explications sur vos traitements
                (posologie, effets secondaires, interactions, etc.) avec des
                mots simples, en toute confidentialité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 engagements — grille */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] text-plum mb-4">
              Nos engagements
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              6 engagements forts qui guident chaque jour l&apos;action de vos
              pharmaciens Giropharm.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {engagements.map((engagement) => (
              <div
                key={engagement.title}
                className="group bg-cream rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-medium/20 hover:border-green-primary/20"
              >
                <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-shadow">
                  <Image
                    src={engagement.icon}
                    alt={engagement.title}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-[family-name:var(--font-dm-serif)] text-plum mb-3 group-hover:text-green-primary transition-colors">
                  {engagement.title}
                </h3>
                <p className="text-sm text-gray-text leading-relaxed">
                  {engagement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-plum text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-[family-name:var(--font-dm-serif)] mb-4">
            Découvrez le concept de l&apos;enseigne GIROPHARM !
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Rendez-vous dans votre pharmacie Giropharm la plus proche pour
            découvrir tous nos engagements et services.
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
