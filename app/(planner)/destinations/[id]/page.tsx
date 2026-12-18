import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "../../../components/Badge";
import DestinationDetailClient from "../../../components/DestinationDetailClient";
import { destinations } from "../../../data/destinations";

interface DetailProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return destinations.map((item) => ({ id: item.id }));
}

export default async function DestinationDetailPage({ params }: DetailProps) {
  const { id } = await params;
  const destination = destinations.find((item) => item.id === id);

  if (!destination) {
    notFound();
  }

  return (
    <article className="space-y-8">
      <Link
        href="/destinations"
        className="text-sm font-semibold text-primary hover:underline"
      >
        Back to Destinations
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="relative h-72 w-full sm:h-96">
          <Image
            src={destination.image}
            alt={destination.title}
            fill
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge tone="teal">{destination.region}</Badge>
            <Badge tone="amber">{destination.durationDays} days</Badge>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {destination.title}
          </h1>
          <p className="text-sm text-muted">
            {destination.city}, {destination.country} · Starting at $
            {destination.price}
          </p>
          <p className="text-base leading-relaxed">{destination.description}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
        <h2 className="text-xl font-bold">Itinerary</h2>
        <ul className="space-y-2 text-sm text-muted">
          {destination.itinerary.map((step) => (
            <li
              key={step}
              className="rounded-xl bg-slate-50 dark:bg-slate-950 px-4 py-2.5"
            >
              {step}
            </li>
          ))}
        </ul>
      </div>

      <DestinationDetailClient destination={destination} />
    </article>
  );
}