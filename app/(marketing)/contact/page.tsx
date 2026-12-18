import Badge from "../../components/Badge";
import Container from "../../components/Container";

export default function AboutPage() {
  return (
    <Container className="py-12 space-y-6 max-w-4xl">
      <Badge tone="teal">About Us</Badge>
      <h1 className="text-4xl font-extrabold">Built for thoughtful travelers</h1>
      <p className="text-muted leading-relaxed">
        TravelGo combines modular frontend architecture with clear trip planning workflows across regions, budgets, and travel styles.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-2xl font-extrabold text-primary">12+</p>
          <p className="text-sm text-muted">Curated destinations</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-2xl font-extrabold text-secondary">4.8</p>
          <p className="text-sm text-muted">Average traveler rating</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-2xl font-extrabold">24/7</p>
          <p className="text-sm text-muted">Route assistance</p>
        </div>
      </div>
    </Container>
  );
}