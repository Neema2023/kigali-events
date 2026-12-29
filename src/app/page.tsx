
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Event = {
  id: number;
  title: string;
  description: string | null;
  category: string;
  event_date: string;
  event_time: string | null;
  location: string;
  price: number | string;
  image_url: string | null;
};

const categories = [
  "All",
  "Technology",
  "Music",
  "Business",
  "Art",
  "Food",
];

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch("/api/events", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load events.");
        }

        setEvents(data.events || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase()) ||
        event.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || event.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [events, search, category]);

 function formatDate(date?: string | null) {
  if (!date) {
    return "Date not available";
  }

  const parsedDate = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not available";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

  function formatPrice(price: number | string) {
    return `${Number(price).toLocaleString()} RWF`;
  }

  return (
    <main className="min-h-screen bg-[#FFF8F1] text-[#34302F]">
      {/* Navigation */}
      <nav className="border-b border-[#EADFD5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-[#9F3548]">
            KigaliEvents
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-medium text-[#34302F] hover:text-[#9F3548]"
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

      {/* Hero */}
      <section className="bg-[#9F3548] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F7D7C5]">
            Discover what's happening
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            Discover Events in Kigali
          </h1>

          <p className="text-lg text-white/90">
            Find exciting events, connect with people, and experience the
            best of Kigali.
          </p>

          <Link
            href="/events/new"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-bold text-[#9F3548] transition hover:bg-[#F7D7C5]"
          >
            Create an Event
          </Link>
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-semibold text-[#E8A078]">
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
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events by name, location, or category..."
            className="w-full rounded-xl border border-[#EADFD5] bg-white px-5 py-4 text-[#34302F] outline-none placeholder:text-[#99918C] focus:border-[#9F3548] focus:ring-2 focus:ring-[#9F3548]/20"
          />
        </div>

        {/* Category filters */}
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

        {/* Loading */}
        {loading && (
          <p className="py-12 text-center text-[#77706C]">
            Loading events...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="rounded-xl bg-red-100 p-5 text-center text-red-700">
            {error}
          </p>
        )}

        {/* Empty state */}
        {!loading && !error && filteredEvents.length === 0 && (
          <div className="rounded-2xl border border-[#EADFD5] bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-bold text-[#34302F]">
              No events found
            </h3>
            <p className="mt-2 text-[#77706C]">
              Try another search or create a new event.
            </p>
            <Link
              href="/events/new"
              className="mt-5 inline-block rounded-lg bg-[#9F3548] px-6 py-3 font-semibold text-white hover:bg-[#792838]"
            >
              Create Event
            </Link>
          </div>
        )}

        {/* Event cards */}
        {!loading && !error && filteredEvents.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="overflow-hidden rounded-2xl border border-[#EADFD5] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {event.image_url ? (
                  <img
                    src={event.image_url}
                    alt={event.title}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-[#F7E8DE] text-6xl">
                    🎉
                  </div>
                )}

                <div className="p-6">
                  <span className="inline-block rounded-full bg-[#F7E8DE] px-3 py-1 text-xs font-bold text-[#9F3548]">
                    {event.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#34302F]">
                    {event.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-[#77706C]">
                    {event.description || "Join us for this exciting event."}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-[#55504D]">
                    <p>
                      <span className="mr-2">📅</span>
                      {formatDate(event.event_date)}
                    </p>

                    {event.event_time && (
                      <p>
                        <span className="mr-2">🕒</span>
                        {event.event_time}
                      </p>
                    )}

                    <p>
                      <span className="mr-2">📍</span>
                      {event.location}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EADFD5] pt-5">
                    <span className="font-bold text-[#9F3548]">
                      {formatPrice(event.price)}
                    </span>

                    <Link
                      href={`/events/${event.id}`}
                      className="font-semibold text-[#9F3548] hover:text-[#792838]"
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
        <p className="font-semibold">KigaliEvents</p>
        <p className="mt-2 text-sm text-white/70">
          Discover. Connect. Experience Kigali.
        </p>
      </footer>
    </main>
  );
}
