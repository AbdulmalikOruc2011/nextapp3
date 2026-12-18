"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Container from "../components/Container";
import DestinationCard from "../components/DestinationCard";
import { usePlannerStore } from "../components/PlannerStoreProvider";
import Rating from "../components/Rating";
import SearchBar from "../components/SearchBar";
import { destinations } from "../data/destinations";

const customerReviews = [
  { id: "r1", name: "Hannah Brooks", trip: "Kyoto, Japan", rating: 5, text: "Every transfer was smooth and the neighborhoods felt authentic." },
  { id: "r2", name: "David Kim", trip: "Banff, Canada", rating: 5, text: "Clear daily pacing with plenty of time for photography." },
  { id: "r3", name: "Sofia Mendes", trip: "Lisbon, Portugal", rating: 4.8, text: "Great hotel picks and easy coastal day trips." },
];

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { favorites, toggleFavorite } = usePlannerStore();

  const popular = destinations.slice(0, 3);
  const featured = destinations.filter((d) => d.featured);

  const handleSearch = () => {
    const trimmed = query.trim();
    router.push(trimmed ? `/destinations?q=${encodeURIComponent(trimmed)}` : "/destinations");
  };

  return (
    <div className="space-y-16 py-10">
      <Container>
        <section className="rounded-3xl bg-dark px-6 py-14 text-white sm:px-12">
          <div className="max-w-2xl space-y-6">
            <Badge tone="amber">Curated 2026 Departures</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Plan unforgettable journeys without the guesswork
            </h1>
            <p className="text-base text-slate-300">
              Compare multi-day itineraries, save favorites, and reserve verified trips.
            </p>
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
              placeholder="Where do you want to go?"
            />
          </div>
        </section>
      </Container>

      <Container className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Popular Destinations</h2>
            <p className="text-sm text-muted">Top-rated routes travelers book first</p>
          </div>
          <Link href="/destinations" className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popular.map((item) => (
            <DestinationCard
              key={item.id}
              destination={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </Container>

      <Container className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Featured Tours</h2>
          <p className="text-sm text-muted">Handpicked seasonal highlights</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => (
            <DestinationCard
              key={item.id}
              destination={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </Container>

      <Container className="space-y-6">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {customerReviews.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
            >
              <Rating value={item.rating} />
              <p className="text-sm text-muted">{item.text}</p>
              <div className="pt-2 text-xs font-semibold">
                {item.name} · <span className="text-primary">{item.trip}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/about"><Button variant="outline" size="md">About TravelGo</Button></Link>
          <Link href="/contact"><Button variant="secondary" size="md">Contact Support</Button></Link>
        </div>
      </Container>
    </div>
  );
}