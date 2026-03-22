import Link from "next/link";
import {
  Users,
  TrendingUp,
  ShieldCheck,
  Handshake,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle,
  Building2,
  GraduationCap,
  Heart,
  Lightbulb,
} from "lucide-react";

const reasons = [
  {
    icon: Users,
    title: "Un réseau solidaire",
    description:
      "Rejoignez une communauté de plus de 700 pharmaciens indépendants partageant les mêmes valeurs et la même vision du métier.",
  },
  {
    icon: TrendingUp,
    title: "Développez votre activité",
    description:
      "Bénéficiez d'outils marketing, de campagnes nationales et de supports de communication pour développer votre pharmacie.",
  },
  {
    icon: ShieldCheck,
    title: "Restez indépendant",
    description:
      "Giropharm respecte votre indépendance. Vous restez maître de vos décisions tout en bénéficiant de la force du réseau.",
  },
  {
    icon: Handshake,
    title: "Négociations groupées",
    description:
      "Profitez de conditions d'achat négociées grâce à la puissance du groupe pour proposer les meilleurs prix à vos patients.",
  },
  {
    icon: GraduationCap,
    title: "Formation continue",
    description:
      "Accédez à des formations régulières pour vous et votre équipe afin de rester à la pointe des dernières avancées.",
  },
  {
    icon: Lightbulb,
    title: "Innovation et digital",
    description:
      "Bénéficiez d'outils digitaux innovants : site web, application mobile, messagerie sécurisée et services en ligne.",
  },
];

const services = [
  "Marques propres Giropharm et NEP",
  "Campagnes de communication nationales",
  "Outils de merchandising",
  "Programme de fidélité client",
  "Formation continue pour les équipes",
  "Outils digitaux et services en ligne",
  "Accompagnement marketing personnalisé",
  "Négociations commerciales groupées",
  "Événements et réunions régionales",
  "Support technique et accompagnement",
];

export default function NousRejoindre() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream grain py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-primary/10 rounded-full text-green-primary text-sm font-medium mb-6">
                <Building2 className="w-4 h-4" />
                Rejoignez le réseau
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-plum mb-6 font-[family-name:var(--font-dm-serif)]">
                Découvrir{" "}
                <span className="text-green-primary">Giropharm</span>
              </h1>
              <p className="text-lg text-gray-text leading-relaxed mb-8">
                Vous êtes pharmacien et souhaitez rejoindre un réseau de
                pharmaciens indépendants engagés ? Découvrez les avantages du
                réseau Giropharm et comment nous rejoindre.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+33149799858"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Nous contacter
                </a>
                <a
                  href="mailto:contact@giropharm.fr"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-plum text-plum rounded-full font-semibold hover:bg-plum hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  contact@giropharm.fr
                </a>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200 rounded-3xl" />
                <div className="absolute inset-6 bg-gradient-to-br from-green-50 to-white rounded-2xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <Users className="w-20 h-20 text-green-primary/30 mx-auto mb-4" />
                    <div className="text-5xl font-bold text-green-primary mb-2">
                      700+
                    </div>
                    <div className="text-plum font-medium">
                      pharmaciens indépendants
                    </div>
                    <div className="text-gray-text text-sm mt-1">
                      depuis 1986
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-plum text-center mb-16 font-[family-name:var(--font-dm-serif)]">
            Pourquoi rejoindre Giropharm ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="group p-8 rounded-2xl border border-gray-medium hover:border-green-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center mb-5 group-hover:bg-green-primary transition-colors">
                  <reason.icon className="w-7 h-7 text-green-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-plum mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services included */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-plum text-center mb-4 font-[family-name:var(--font-dm-serif)]">
            Ce que le réseau vous apporte
          </h2>
          <p className="text-gray-text text-center text-lg mb-12">
            En rejoignant Giropharm, vous bénéficiez d&apos;un accompagnement
            complet pour développer votre pharmacie.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-4 p-4 bg-white rounded-xl"
              >
                <CheckCircle className="w-5 h-5 text-green-primary shrink-0" />
                <span className="text-plum font-medium text-sm">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-plum text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-12 h-12 text-green-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6 font-[family-name:var(--font-dm-serif)]">Nos valeurs</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
            Le réseau Giropharm est fondé sur des valeurs fortes partagées par
            tous ses membres : indépendance, humanisme, proximité, engagement et
            innovation.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              "Indépendance",
              "Humanisme",
              "Proximité",
              "Engagement",
              "Innovation",
            ].map((value) => (
              <div
                key={value}
                className="p-4 bg-white/10 rounded-xl backdrop-blur-sm"
              >
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-plum mb-4 font-[family-name:var(--font-dm-serif)]">
            Intéressé(e) ? Contactez-nous
          </h2>
          <p className="text-gray-text text-lg mb-10">
            Notre équipe est à votre disposition pour répondre à toutes vos
            questions et vous accompagner dans votre démarche.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33149799858"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-colors"
            >
              <Phone className="w-5 h-5" />
              +33 (1) 49 79 98 58
            </a>
            <a
              href="mailto:contact@giropharm.fr"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-green-primary text-green-primary rounded-full font-semibold hover:bg-green-primary hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5" />
              Envoyer un email
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
