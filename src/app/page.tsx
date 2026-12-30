
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Event = {
  id: number;
  title: string;
  description: string | null;
  category: string;
  eventDate: string;
  eventTime: string | null;
  location: string;
  price: number | string;
  imageUrl: string | null;
};

const categories = [
  "All",
  "Technology",
  "Music",
  "Business",
  "Art",
  "Food",
];

function formatDate(date?: string | null) {
  if (!date) return "Date not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatPrice(price: number | string) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price unavailable";

  if (amount === 0) return "Free";

  return `${amount.toLocaleString("en-RW")} RWF`;
}

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/events", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load events.");
        }

        setEvents(Array.isArray(data.events) ? data.events : []);
      } catch (err) {
        console.error("Events loading error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading events."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm) ||
        (event.description || "").toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm) ||
        event.category.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "All" || event.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [events, search, category]);

  return (
    <main className="min-h-screen bg-[#FFF8F1] text-[#34302F]">
      {/* Navigation */}
      <nav className="border-b border-[#EADFD5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold text-[#9F3548]"
          >
            KigaliEvents
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-medium text-[#34302F] transition hover:text-[#9F3548]"
            >
              Home
            </Link>

            <Link
              href="/events/new"
              className="rounded-lg bg-[#9F3548] px-5 py-3 font-semibold text-white transition hover:bg-[#792838]"
            >
              + Create Event
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#9F3548] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F7D7C5]">
            Discover what's happening
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            Discover Events in Kigali
          </h1>

          <p className="text-lg leading-8 text-white/90">
            Find exciting events, connect with people, and experience
            the best of Kigali.
          </p>

          <Link
            href="/events/new"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-bold text-[#9F3548] transition hover:bg-[#F7E8DE]"
          >
            Create an Event
          </Link>
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-semibold tracking-widest text-[#E8A078]">
              EXPLORE KIGALI
            </p>

            <h2 className="text-3xl font-bold text-[#34302F]">
              Upcoming Events
            </h2>

            <p className="mt-2 text-[#77706C]">
              Find your next experience in Kigali.
            </p>
          </div>

          <Link
            href="/events/new"
            className="rounded-lg bg-[#9F3548] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#792838]"
          >
            + Add New Event
          </Link>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events by name, location, or category..."
            className="w-full rounded-xl border border-[#EADFD5] bg-white px-5 py-4 text-[#34302F] outline-none placeholder:text-[#99918C] focus:border-[#9F3548] focus:ring-2 focus:ring-[#9F3548]/20"
          />
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                category === item
                  ? "bg-[#9F3548] text-white"
                  : "border border-[#EADFD5] bg-white text-[#34302F] hover:border-[#9F3548] hover:text-[#9F3548]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#F7E8DE] border-t-[#9F3548]" />
            <p className="text-[#77706C]">Loading events...</p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <h3 className="font-bold text-red-700">
              Could not load events
            </h3>

            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-[#9F3548] px-5 py-2 font-semibold text-white transition hover:bg-[#792838]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredEvents.length === 0 && (
          <div className="rounded-2xl border border-[#EADFD5] bg-white px-6 py-16 text-center">
            <p className="text-5xl">📅</p>

            <h3 className="mt-4 text-xl font-bold text-[#34302F]">
              No events found
            </h3>

            <p className="mt-2 text-[#77706C]">
              Try another search or create a new event.
            </p>

            <Link
              href="/events/new"
              className="mt-5 inline-block rounded-lg bg-[#9F3548] px-6 py-3 font-semibold text-white transition hover:bg-[#792838]"
            >
              Create Event
            </Link>
          </div>
        )}

        {/* Event Cards */}
        {!loading && !error && filteredEvents.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="overflow-hidden rounded-2xl border border-[#EADFD5] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Event Image */}
                <div className="relative h-48 bg-[#F7E8DE]">
                  {event.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-6xl">
                      🎉
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#9F3548] shadow-sm">
                    {event.category}
                  </span>
                </div>

                {/* Event Information */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#34302F]">
                    {event.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#77706C]">
                    {event.description ||
                      "Join us for this exciting event."}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-[#55504D]">
                    <p className="flex items-center gap-3">
                      <span>📅</span>
                      {formatDate(event.eventDate)}
                    </p>

                    <p className="flex items-center gap-3">
                      <span>🕒</span>
                      {event.eventTime || "Time not specified"}
                    </p>

                    <p className="flex items-center gap-3">
                      <span>📍</span>
                      {event.location}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EADFD5] pt-5">
                    <span className="font-bold text-[#9F3548]">
                      {formatPrice(event.price)}
                    </span>

                    <Link
                      href={`/events/${event.id}`}
                      className="font-semibold text-[#9F3548] transition hover:text-[#792838]"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-12 bg-[#34302F] px-6 py-8 text-center text-white">
        <p className="text-lg font-bold">KigaliEvents</p>

        <p className="mt-2 text-sm text-white/70">
          Discover. Connect. Experience Kigali.
        </p>

        <p className="mt-4 text-xs text-white/50">
          © {new Date().getFullYear()} KigaliEvents. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
