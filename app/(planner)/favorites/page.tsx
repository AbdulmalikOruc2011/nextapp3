"use client";

import Link from "next/link";
import Button from "../../components/Button";
import DestinationCard from "../../components/DestinationCard";
import { usePlannerStore } from "../../components/PlannerStoreProvider";
import { destinations } from "../../data/destinations";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = usePlannerStore();
  const saved = destinations.filter((item) => favorites.includes(item.id));

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extrabold">Favorites ({saved.length})</h1>
      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-4">
          <p className="text-muted">No destinations saved yet.</p>
          <Link href="/destinations">
            <Button variant="primary">Browse Destinations</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {saved.map((item) => (
            <DestinationCard
              key={item.id}
              destination={item}
              isFavorite={true}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}