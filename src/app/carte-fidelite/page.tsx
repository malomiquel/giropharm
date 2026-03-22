import Link from "next/link";
import Image from "next/image";
import {
  CreditCard,
  Gift,
  Star,
  Percent,
  Heart,
  ShoppingBag,
  ArrowRight,
  MapPin,
  CheckCircle,
} from "lucide-react";

const advantages = [
  {
    icon: Star,
    title: "Cumulez des points",
    description:
      "A chaque achat dans votre pharmacie Giropharm, cumulez des points fidélité sur votre carte.",
  },
  {
    icon: Percent,
    title: "Réductions exclusives",
    description:
      "Profitez de réductions exclusives réservées aux porteurs de la carte fidélité Giropharm.",
  },
  {
    icon: Gift,
    title: "Cadeaux et surprises",
    description:
      "Recevez des cadeaux et des offres surprises tout au long de l'année pour vous remercier de votre fidélité.",
  },
  {
    icon: Heart,
    title: "Offres personnalisées",
    description:
      "Des offres adaptées à vos besoins et à votre profil santé pour des économies ciblées.",
  },
  {
    icon: ShoppingBag,
    title: "Promotions en avant-première",
    description:
      "Accédez aux promotions en avant-première et soyez les premiers informés des nouveautés.",
  },
  {
    icon: CreditCard,
    title: "Carte dématérialisée",
    description:
      "Votre carte fidélité accessible sur votre smartphone, plus besoin de la chercher dans votre portefeuille.",
  },
];

const steps = [
  {
    step: "1",
    title: "Demandez votre carte",
    description:
      "Rendez-vous dans votre pharmacie Giropharm et demandez votre carte fidélité gratuite.",
  },
  {
    step: "2",
    title: "Présentez-la à chaque achat",
    description:
      "Présentez votre carte ou utilisez l'application à chaque passage en caisse.",
  },
  {
    step: "3",
    title: "Profitez de vos avantages",
    description:
      "Cumulez des points, bénéficiez de réductions et recevez des offres exclusives.",
  },
];

export default function CarteFidelite() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-green-primary py-20 lg:py-28 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-60 h-60 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                Programme fidélité
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-dm-serif)]">
                Ma Carte Fidélité Giropharm
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                Rejoignez le programme de fidélité Giropharm et profitez
                d&apos;avantages exclusifs à chaque visite dans votre pharmacie.
              </p>
              <Link
                href="/trouver-pharmacie"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-primary rounded-full font-semibold hover:bg-green-50 transition-colors"
              >
                <MapPin className="w-5 h-5" />
                Obtenir ma carte
              </Link>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              {/* Card visual */}
              <div className="relative w-80 h-48 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl border border-white/20 p-6 backdrop-blur-sm shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <span className="text-green-primary font-bold text-sm">
                        G
                      </span>
                    </div>
                    <span className="font-bold">Giropharm</span>
                  </div>
                  <Star className="w-6 h-6 text-yellow-300" />
                </div>
                <Image src="/images/content/points-fidelite.png" alt="Points fidélité" width={200} height={100} className="mx-auto" />
                <div className="absolute bottom-6 right-6">
                  <span className="text-xs text-white/60">
                    Carte Fidélité
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-plum text-center mb-16 font-[family-name:var(--font-dm-serif)]">
            Les avantages de votre carte
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv) => (
              <div
                key={adv.title}
                className="group p-8 rounded-2xl border border-gray-medium hover:border-green-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center mb-5 group-hover:bg-green-primary transition-colors">
                  <adv.icon className="w-7 h-7 text-green-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-plum mb-3">
                  {adv.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-plum text-center mb-16 font-[family-name:var(--font-dm-serif)]">
            Comment ça marche ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-green-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-plum mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-text text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits list */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-plum text-center mb-12 font-[family-name:var(--font-dm-serif)]">
            Pourquoi rejoindre le programme ?
          </h2>
          <div className="space-y-4">
            {[
              "Inscription gratuite dans toutes les pharmacies Giropharm",
              "Points cumulés automatiquement à chaque achat",
              "Accès à des promotions exclusives toute l'année",
              "Offres personnalisées selon vos habitudes",
              "Application mobile pour suivre vos points",
              "Carte dématérialisée sur smartphone",
              "Aucun engagement, aucune obligation",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-4 p-4 bg-green-50 rounded-xl"
              >
                <CheckCircle className="w-5 h-5 text-green-primary shrink-0" />
                <span className="text-plum font-medium text-sm">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/trouver-pharmacie"
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-colors"
            >
              Obtenir ma carte en pharmacie
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
