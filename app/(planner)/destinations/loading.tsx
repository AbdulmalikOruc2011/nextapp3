import Container from "../../components/Container";

export default function DestinationsLoading() {
  return (
    <Container className="py-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-88 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-200/60 dark:bg-slate-900 animate-pulse"
        />
      ))}
    </Container>
  );
}