import Link from "next/link";
import Button from "../../../components/Button";

export default function DestinationNotFound() {
  return (
    <div className="py-16 text-center space-y-4">
      <h1 className="text-3xl font-extrabold">Destination not found</h1>
      <Link href="/destinations">
        <Button variant="primary">Back to Destinations</Button>
      </Link>
    </div>
  );
}