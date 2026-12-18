"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import Button from "../../components/Button";
import DestinationCard from "../../components/DestinationCard";
import { usePlannerStore } from "../../components/PlannerStoreProvider";
import SearchBar from "../../components/SearchBar";
import { destinations } from "../../data/destinations";

function ExplorerContent() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [region, setRegion] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const { favorites, toggleFavorite } = usePlannerStore();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      const matchRegion = region === "All" || d.region === region;
      const matchQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, region, sortBy]);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold">Destinations</h1>
        <p className="text-sm text-muted">Showing {filtered.length} of {destinations.length} trips</p>
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search by city, country, or title..." />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["All", "Europe", "Asia", "Americas", "Africa"].map((item) => (
            <Button
              key={item}
              size="sm"
              variant={region === item ? "primary" : "outline"}
              onClick={() => setRegion(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          aria-label="Sort destinations"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <DestinationCard
            key={item.id}
            destination={item}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-sm text-muted">Loading...</div>}>
      <ExplorerContent />
    </Suspense>
  );
}