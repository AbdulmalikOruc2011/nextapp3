"use client";

import Image from "next/image";
import Link from "next/link";
import type { Destination } from "../types/travel";
import Badge from "./Badge";
import Button from "./Button";
import Rating from "./Rating";
import styles from "./DestinationCard.module.css";

interface DestinationCardProps {
  destination: Destination;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function DestinationCard({
  destination,
  isFavorite,
  onToggleFavorite,
}: DestinationCardProps) {
  return (
    <article className={styles.card}>
      <div>
        <div className={styles.mediaWrap}>
          <Image
            src={destination.image}
            alt={`${destination.city}, ${destination.country}`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.media}
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge tone="teal">{destination.region}</Badge>
            <Badge tone="amber">{destination.durationDays}d</Badge>
          </div>
          <button
            type="button"
            onClick={() => onToggleFavorite(destination.id)}
            aria-label="Toggle favorite"
            className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border text-sm transition ${
              isFavorite
                ? "border-rose-500 bg-rose-600 text-white"
                : "border-white/30 bg-slate-950/65 text-white hover:bg-slate-950"
            }`}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <div className="space-y-2.5 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {destination.city}, {destination.country}
            </p>
            <Rating value={destination.rating} />
          </div>
          <h3 className="text-lg font-bold tracking-tight">{destination.title}</h3>
          <p className="line-clamp-2 text-sm text-muted">{destination.summary}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 px-5 py-4">
        <div>
          <span className="text-xs text-muted">From</span>
          <p className="text-lg font-bold tabular-nums text-primary">
            ${destination.price}
          </p>
        </div>
        <Link href={`/destinations/${destination.id}`}>
          <Button variant="outline" size="sm">
            View Details
          </Button>
        </Link>
      </div>
    </article>
  );
}