"use client";

import { useState, type FormEvent } from "react";
import type { Destination } from "../types/travel";
import Button from "./Button";
import Input from "./Input";
import { usePlannerStore } from "./PlannerStoreProvider";
import Rating from "./Rating";

export default function DestinationDetailClient({
  destination,
}: {
  destination: Destination;
}) {
  const {
    favorites,
    toggleFavorite,
    reviewsByDestination,
    addReview,
    bookings,
    addBooking,
  } = usePlannerStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [travelDate, setTravelDate] = useState("2026-07-15");
  const [guests, setGuests] = useState(2);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [reviewer, setReviewer] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const isFav = favorites.includes(destination.id);
  const reviews = reviewsByDestination[destination.id] ?? [];
  const tripBookings = bookings.filter(
    (b) => b.destinationId === destination.id
  );

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    addBooking({
      destinationId: destination.id,
      destinationTitle: destination.title,
      fullName: fullName.trim(),
      email: email.trim(),
      travelDate,
      guests,
      totalPrice: destination.price * guests,
    });
    setBookingConfirmed(true);
    setFullName("");
    setEmail("");
  };

  const handleReview = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewer.trim() || !comment.trim()) return;
    addReview(destination.id, {
      author: reviewer.trim(),
      rating,
      comment: comment.trim(),
    });
    setReviewer("");
    setComment("");
    setRating(5);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Book Now</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toggleFavorite(destination.id)}
          >
            {isFav ? "Saved" : "Save"}
          </Button>
        </div>

        <form onSubmit={handleBook} className="space-y-4">
          <Input
            label="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Departure date"
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
            />
            <Input
              label="Guests"
              type="number"
              min={1}
              max={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value) || 1)}
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Book Now (${destination.price * guests})
          </Button>
        </form>

        {bookingConfirmed ? (
          <p className="text-sm font-semibold text-primary">
            Reservation saved locally.
          </p>
        ) : null}

        {tripBookings.length > 0 ? (
          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 text-xs text-muted">
            Active reservations for this trip: {tripBookings.length}
          </div>
        ) : null}
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="text-xl font-bold">Reviews & Rating</h2>

        <form onSubmit={handleReview} className="space-y-3">
          <Input
            label="Your name"
            value={reviewer}
            onChange={(e) => setReviewer(e.target.value)}
            required
          />
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase text-muted">
              Score:
            </span>
            <Rating value={rating} interactive onChange={setRating} />
          </div>
          <textarea
            required
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm"
          />
          <Button type="submit" variant="secondary" size="md">
            Post Review
          </Button>
        </form>

        <div className="space-y-3 pt-2">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="font-semibold text-inherit">{rev.author}</span>
                <span>{rev.createdAt}</span>
              </div>
              <Rating value={rev.rating} />
              <p className="text-sm">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}