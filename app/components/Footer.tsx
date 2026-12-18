import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-lg font-extrabold tracking-tight text-primary">TravelGo</p>
          <p className="text-sm text-muted">
            Curated itineraries, transparent pricing, and flexible trip planning.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold">Explore</p>
          <ul className="space-y-1.5 text-muted">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/destinations" className="hover:text-primary">Destinations</Link></li>
            <li><Link href="/favorites" className="hover:text-primary">Favorites</Link></li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold">Company</p>
          <ul className="space-y-1.5 text-muted">
            <li><Link href="/about" className="hover:text-primary">About</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold">Support</p>
          <p className="text-muted">hello@travelgo.example</p>
          <p className="text-muted">24/7 itinerary desk</p>
        </div>
      </Container>
    </footer>
  );
}