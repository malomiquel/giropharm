import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

const footerLinks = {
  Giropharm: [
    { name: "Nos engagements", href: "/nos-engagements" },
    { name: "A votre service", href: "/services" },
    { name: "Parlons de votre santé", href: "/conseils-sante" },
    { name: "Nos produits", href: "/nos-produits" },
    { name: "La santé avec Lili", href: "/lili" },
  ],
  Professionnels: [
    { name: "Espace Adhérent", href: "/espace-adherent" },
    { name: "Nous rejoindre", href: "/nous-rejoindre" },
    { name: "Recrutement", href: "/recrutement" },
  ],
  Informations: [
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "Politique de confidentialité", href: "/politique-confidentialite" },
    { name: "Gestion des cookies", href: "#cookies" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum">
      {/* Organic top shape — overlaps upward into the previous section */}
      <div className="relative -mt-12 pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-12 text-plum block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C360,0 720,40 1080,10 C1260,0 1380,20 1440,30 L1440,60 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main footer */}
      <div className="text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <Link href="/" className="inline-block mb-6">
                <Image
                  src="/images/logos/logo-giropharm-blanc.svg"
                  alt="Giropharm"
                  width={160}
                  height={62}
                  className="h-12 w-auto brightness-0 invert"
                />
              </Link>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Un réseau de pharmaciens indépendants au service de votre santé
                depuis 1986.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+33149799858"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-green-primary transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  +33 (1) 49 79 98 58
                </a>
                <a
                  href="mailto:contact@giropharm.fr"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-green-primary transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  contact@giropharm.fr
                </a>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-green-primary mb-5 font-[family-name:var(--font-jakarta)]">
                  {title}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} Giropharm. Tous droits
              réservés.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-green-primary hover:border-green-primary transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
