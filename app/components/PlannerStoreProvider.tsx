"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { BookingRecord, ReviewItem } from "../types/travel";

interface PlannerContextValue {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  reviewsByDestination: Record<string, ReviewItem[]>;
  addReview: (
    destinationId: string,
    review: Omit<ReviewItem, "id" | "createdAt">
  ) => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, "id" | "createdAt">) => void;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

const FAVORITES_KEY = "travelgo_favorites_v1";
const REVIEWS_KEY = "travelgo_reviews_v1";
const BOOKINGS_KEY = "travelgo_bookings_v1";
const STORE_EVENT = "travelgo-store-change";

const EMPTY_FAVORITES: string[] = [];
const EMPTY_REVIEWS: Record<string, ReviewItem[]> = {};
const EMPTY_BOOKINGS: BookingRecord[] = [];

let cachedFavoritesRaw: string | null = null;
let cachedFavorites: string[] = EMPTY_FAVORITES;

let cachedReviewsRaw: string | null = null;
let cachedReviews: Record<string, ReviewItem[]> = EMPTY_REVIEWS;

let cachedBookingsRaw: string | null = null;
let cachedBookings: BookingRecord[] = EMPTY_BOOKINGS;

function subscribeStore(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === FAVORITES_KEY ||
      event.key === REVIEWS_KEY ||
      event.key === BOOKINGS_KEY
    ) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getFavoritesSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_FAVORITES;
  const raw = localStorage.getItem(FAVORITES_KEY);
  if (raw === cachedFavoritesRaw) return cachedFavorites;
  cachedFavoritesRaw = raw;
  if (!raw) {
    cachedFavorites = EMPTY_FAVORITES;
    return cachedFavorites;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedFavorites = Array.isArray(parsed) ? parsed : EMPTY_FAVORITES;
  } catch {
    cachedFavorites = EMPTY_FAVORITES;
  }
  return cachedFavorites;
}

function getReviewsSnapshot(): Record<string, ReviewItem[]> {
  if (typeof window === "undefined") return EMPTY_REVIEWS;
  const raw = localStorage.getItem(REVIEWS_KEY);
  if (raw === cachedReviewsRaw) return cachedReviews;
  cachedReviewsRaw = raw;
  if (!raw) {
    cachedReviews = EMPTY_REVIEWS;
    return cachedReviews;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedReviews =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : EMPTY_REVIEWS;
  } catch {
    cachedReviews = EMPTY_REVIEWS;
  }
  return cachedReviews;
}

function getBookingsSnapshot(): BookingRecord[] {
  if (typeof window === "undefined") return EMPTY_BOOKINGS;
  const raw = localStorage.getItem(BOOKINGS_KEY);
  if (raw === cachedBookingsRaw) return cachedBookings;
  cachedBookingsRaw = raw;
  if (!raw) {
    cachedBookings = EMPTY_BOOKINGS;
    return cachedBookings;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedBookings = Array.isArray(parsed) ? parsed : EMPTY_BOOKINGS;
  } catch {
    cachedBookings = EMPTY_BOOKINGS;
  }
  return cachedBookings;
}

function getServerFavoritesSnapshot(): string[] {
  return EMPTY_FAVORITES;
}

function getServerReviewsSnapshot(): Record<string, ReviewItem[]> {
  return EMPTY_REVIEWS;
}

function getServerBookingsSnapshot(): BookingRecord[] {
  return EMPTY_BOOKINGS;
}

export function PlannerStoreProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(
    subscribeStore,
    getFavoritesSnapshot,
    getServerFavoritesSnapshot
  );
  const reviewsByDestination = useSyncExternalStore(
    subscribeStore,
    getReviewsSnapshot,
    getServerReviewsSnapshot
  );
  const bookings = useSyncExternalStore(
    subscribeStore,
    getBookingsSnapshot,
    getServerBookingsSnapshot
  );

  const toggleFavorite = (id: string) => {
    const current = getFavoritesSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  const addReview = (
    destinationId: string,
    review: Omit<ReviewItem, "id" | "createdAt">
  ) => {
    const newItem: ReviewItem = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const currentMap = getReviewsSnapshot();
    const currentList = currentMap[destinationId] ?? [];
    const next = { ...currentMap, [destinationId]: [newItem, ...currentList] };
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  const addBooking = (booking: Omit<BookingRecord, "id" | "createdAt">) => {
    const newRecord: BookingRecord = {
      ...booking,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const current = getBookingsSnapshot();
    const next = [newRecord, ...current];
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  return (
    <PlannerContext.Provider
      value={{
        favorites,
        toggleFavorite,
        reviewsByDestination,
        addReview,
        bookings,
        addBooking,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlannerStore() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("PlannerStoreProvider missing");
  return ctx;
}