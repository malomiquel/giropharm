"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";

export default function PharmacySearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/trouver-pharmacie${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full max-w-lg">
      <div className="relative flex-1">
        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-text" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ville, code postal..."
          className="w-full pl-11 pr-4 py-4 rounded-full border-2 border-gray-medium focus:outline-none focus:border-green-primary bg-white text-plum placeholder:text-gray-text text-sm"
        />
      </div>
      <button
        type="submit"
        className="flex items-center gap-2 px-6 py-4 bg-green-primary text-white rounded-full font-semibold hover:bg-green-dark transition-all hover:shadow-lg hover:shadow-green-primary/20 whitespace-nowrap"
      >
        <Search className="w-4 h-4" />
        Rechercher
      </button>
    </form>
  );
}
