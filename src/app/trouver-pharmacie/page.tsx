"use client";

import { useState } from "react";
import {
  MapPin,
  Search,
  Phone,
  Clock,
  Navigation,
  ChevronRight,
} from "lucide-react";

const pharmacies = [
  {
    id: 1,
    name: "Pharmacie Giropharm du Centre",
    address: "12 Rue de la République, 75001 Paris",
    phone: "01 42 33 44 55",
    hours: "Lun-Sam : 8h30 - 20h00",
    distance: "0.3 km",
  },
  {
    id: 2,
    name: "Pharmacie Giropharm Saint-Michel",
    address: "45 Boulevard Saint-Michel, 75005 Paris",
    phone: "01 43 54 66 77",
    hours: "Lun-Sam : 9h00 - 19h30",
    distance: "1.2 km",
  },
  {
    id: 3,
    name: "Pharmacie Giropharm Bastille",
    address: "8 Place de la Bastille, 75011 Paris",
    phone: "01 43 55 77 88",
    hours: "Lun-Dim : 8h00 - 21h00",
    distance: "2.1 km",
  },
  {
    id: 4,
    name: "Pharmacie Giropharm Montmartre",
    address: "23 Rue Lepic, 75018 Paris",
    phone: "01 46 06 88 99",
    hours: "Lun-Sam : 8h30 - 20h00",
    distance: "3.5 km",
  },
  {
    id: 5,
    name: "Pharmacie Giropharm Nation",
    address: "15 Avenue du Trône, 75012 Paris",
    phone: "01 43 45 99 00",
    hours: "Lun-Sam : 9h00 - 19h30",
    distance: "4.0 km",
  },
  {
    id: 6,
    name: "Pharmacie Giropharm Opéra",
    address: "31 Boulevard des Capucines, 75009 Paris",
    phone: "01 47 42 11 22",
    hours: "Lun-Sam : 8h00 - 20h30",
    distance: "1.8 km",
  },
];

export default function TrouverPharmacie() {
  const [search, setSearch] = useState("");

  const filteredPharmacies = pharmacies.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Hero / Search */}
      <section className="bg-cream grain py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-plum mb-6 font-[family-name:var(--font-dm-serif)]">
              Trouver ma{" "}
              <span className="text-green-primary">pharmacie</span>
            </h1>
            <p className="text-lg text-gray-text mb-10">
              Plus de 700 pharmacies Giropharm partout en France. Trouvez la
              plus proche de chez vous.
            </p>

            {/* Search bar */}
            <div className="relative max-w-xl mx-auto">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-primary" />
              <input
                type="text"
                placeholder="Entrez une ville, un code postal ou une adresse..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-32 py-4 rounded-full border-2 border-gray-medium focus:border-green-primary focus:outline-none focus:ring-4 focus:ring-green-primary/10 text-sm shadow-lg"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-green-primary text-white rounded-full text-sm font-semibold hover:bg-green-dark transition-colors flex items-center gap-2">
                <Search className="w-4 h-4" />
                Rechercher
              </button>
            </div>

            <button className="mt-4 inline-flex items-center gap-2 text-sm text-green-primary font-medium hover:text-green-dark transition-colors">
              <Navigation className="w-4 h-4" />
              Utiliser ma position actuelle
            </button>
          </div>
        </div>
      </section>

      {/* Map + Results */}
      <section className="py-8 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Map placeholder */}
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl h-[500px] flex items-center justify-center sticky top-28">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-green-primary/40 mx-auto mb-4" />
                  <p className="text-green-primary/60 font-medium">
                    Carte interactive
                  </p>
                  <p className="text-sm text-green-primary/40 mt-1">
                    Intégration Google Maps
                  </p>
                </div>
              </div>
            </div>

            {/* Results list */}
            <div className="lg:w-1/2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-plum font-[family-name:var(--font-dm-serif)]">
                  {filteredPharmacies.length} pharmacie
                  {filteredPharmacies.length > 1 ? "s" : ""} trouvée
                  {filteredPharmacies.length > 1 ? "s" : ""}
                </h2>
                <span className="text-sm text-gray-text">
                  Triées par distance
                </span>
              </div>

              <div className="space-y-4">
                {filteredPharmacies.map((pharmacy) => (
                  <div
                    key={pharmacy.id}
                    className="bg-white p-6 rounded-2xl hover:shadow-lg transition-all cursor-pointer group border border-transparent hover:border-green-primary/20"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-plum group-hover:text-green-primary transition-colors">
                          {pharmacy.name}
                        </h3>
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-gray-text">
                            <MapPin className="w-4 h-4 shrink-0" />
                            {pharmacy.address}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-text">
                            <Phone className="w-4 h-4 shrink-0" />
                            {pharmacy.phone}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-text">
                            <Clock className="w-4 h-4 shrink-0" />
                            {pharmacy.hours}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="inline-block px-3 py-1 bg-green-50 text-green-primary text-sm font-semibold rounded-full">
                          {pharmacy.distance}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-text mt-4 group-hover:text-green-primary transition-colors ml-auto" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
