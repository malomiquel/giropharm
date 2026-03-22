"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  User,
  CreditCard,
  MapPin,
  Heart,
  LogIn,
} from "lucide-react";

const navigation = [
  { name: "Nos engagements", href: "/nos-engagements" },
  { name: "A votre service", href: "/services" },
  { name: "Parlons santé", href: "/conseils-sante" },
  { name: "Nos produits", href: "/nos-produits" },
  { name: "Lili", href: "/lili" },
];

const userLinks = [
  { name: "Ma Carte Fidélité", href: "/carte-fidelite", icon: CreditCard },
  { name: "Mon Espace Patient", href: "/espace-patient", icon: User },
  { name: "Espace Adhérent", href: "/espace-adherent", icon: LogIn },
  { name: "Nous rejoindre", href: "/nous-rejoindre", icon: Heart },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-cream"
      }`}
    >
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-green-primary via-green-warm to-green-primary" />

      {/* Top bar */}
      <div className="bg-plum text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-2 text-xs tracking-wide">
          <p className="hidden sm:block opacity-80">
            Réseau de pharmaciens indépendants depuis 1986
          </p>
          <Link
            href="/trouver-pharmacie"
            className="flex items-center gap-1.5 hover:text-green-primary transition-colors ml-auto"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Trouver ma pharmacie</span>
          </Link>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logos/logo-giropharm.svg"
              alt="Giropharm"
              width={160}
              height={62}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors group ${
                    isActive
                      ? "text-green-primary"
                      : "text-plum hover:text-green-primary"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-green-primary rounded-full transition-all duration-300 ${
                      isActive ? "w-3/4" : "w-0 group-hover:w-3/4"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/trouver-pharmacie"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-green-primary border-2 border-green-primary rounded-full hover:bg-green-primary hover:text-white transition-all"
            >
              <MapPin className="w-4 h-4" />
              Ma pharmacie
            </Link>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 p-2.5 rounded-full bg-plum text-white hover:bg-plum-light transition-colors"
              >
                <User className="w-4 h-4" />
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                />
              </button>
              {userMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-medium/50 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-medium/50 mb-1">
                      <p className="text-xs font-semibold text-plum uppercase tracking-wider">
                        Mon espace
                      </p>
                    </div>
                    {userLinks.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-plum hover:bg-green-50 hover:text-green-primary transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <item.icon className="w-4 h-4 opacity-60" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-cream-dark transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-plum" />
            ) : (
              <Menu className="w-6 h-6 text-plum" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-medium/50 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? "text-green-primary bg-green-50 border-l-3 border-green-primary"
                      : "text-plum hover:text-green-primary hover:bg-green-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
            <hr className="my-3 border-gray-medium/50" />
            <Link
              href="/trouver-pharmacie"
              className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-green-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              <MapPin className="w-4 h-4" />
              Trouver ma pharmacie
            </Link>
            <hr className="my-3 border-gray-medium/50" />
            {userLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 text-sm text-plum hover:text-green-primary hover:bg-green-50 rounded-xl transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="w-4 h-4 opacity-60" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
