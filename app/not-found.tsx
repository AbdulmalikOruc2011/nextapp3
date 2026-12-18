import Link from "next/link";
import Button from "./components/Button";
import Container from "./components/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center space-y-4">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">404</p>
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mx-auto max-w-md text-sm text-muted">
        The route you requested does not exist or may have moved.
      </p>
      <Link href="/">
        <Button variant="primary" size="md">Return Home</Button>
      </Link>
    </Container>
  );
}