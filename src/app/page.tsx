
"use client";

import { useMemo, useState } from "react";

const events = [
  {
    id: 1,
    title: "Kigali Tech Summit 2027",
    category: "Technology",
    date: "January 15, 2027",
    time: "09:00 AM",
    location: "Kigali Convention Centre",
    price: "15,000 RWF",
    image: "💻",
    color: "bg-orange-100",
    featured: true,
  },
  {
    id: 2,
    title: "Kigali Music Festival",
    category: "Music",
    date: "January 20, 2027",
    time: "06:00 PM",
    location: "BK Arena, Kigali",
    price: "10,000 RWF",
    image: "🎵",
    color: "bg-rose-100",
    featured: false,
  },
  {
    id: 3,
    title: "Business Networking Night",
    category: "Business",
    date: "January 25, 2027",
    time: "05:00 PM",
    location: "Kigali Heights",
    price: "Free",
    image: "🤝",
    color: "bg-amber-100",
    featured: false,
  },
  {
    id: 4,
    title: "Creative Arts Exhibition",
    category: "Arts",
    date: "February 02, 2027",
    time: "10:00 AM",
    location: "Inema Arts Centre",
    price: "5,000 RWF",
    image: "🎨",
    color: "bg-emerald-100",
    featured: false,
  },
  {
    id: 5,
    title: "Kigali Food Experience",
    category: "Food",
    date: "February 10, 2027",
    time: "12:00 PM",
    location: "Kigali City",
    price: "8,000 RWF",
    image: "🍽️",
    color: "bg-yellow-100",
    featured: false,
  },
  {
    id: 6,
    title: "Startup Founders Meetup",
    category: "Business",
    date: "February 18, 2027",
    time: "04:00 PM",
    location: "Norrsken House Kigali",
    price: "Free",
    image: "🚀",
    color: "bg-orange-100",
    featured: false,
  },
];

const categories = [
  "All",
  "Technology",
  "Music",
  "Business",
  "Arts",
  "Food",
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        event.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen bg-[#FFF8F1] text-[#34302F]">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-[#EADFD5] bg-[#FFF8F1]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-extrabold tracking-tight text-[#9F3548]">
            KigaliEvents<span className="text-[#E8A078]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="text-[#9F3548]">Home</a>
            <a href="#events" className="transition hover:text-[#9F3548]">
              Explore Events
            </a>
            <a href="#about" className="transition hover:text-[#9F3548]">
              About
            </a>
          </div>

          <button className="rounded-full bg-[#9F3548] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#792838]">
            Sign In
          </button>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#9F3548] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#E8A078]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#E8A078]/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <span className="inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#FFE0C9]">
            Discover Kigali · Experience Rwanda
          </span>

          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Discover Amazing Events.
            <span className="block text-[#F2B28F]">
              Create Unforgettable Memories.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            Find exciting events, connect with amazing people and
            experience the best of Kigali. Your next unforgettable
            experience starts here.
          </p>

          {/* SEARCH */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-2xl sm:flex-row">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events or locations..."
              className="min-w-0 flex-1 rounded-xl px-5 py-4 text-sm text-[#34302F] outline-none placeholder:text-gray-400"
            />

            <button
              onClick={() =>
                document.getElementById("events")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-xl bg-[#9F3548] px-8 py-4 font-semibold text-white transition hover:bg-[#792838]"
            >
              Search Events
            </button>

          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm text-white/80">
            <span>✦ Discover local experiences</span>
            <span>✦ Connect with communities</span>
            <span>✦ Create memories</span>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-8 md:grid-cols-3">

          <div>
            <p className="text-3xl font-extrabold text-[#9F3548]">01</p>
            <h3 className="mt-3 text-lg font-bold">Discover</h3>
            <p className="mt-2 text-sm leading-7 text-[#77706C]">
              Find exciting events and experiences happening around Kigali.
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-[#9F3548]">02</p>
            <h3 className="mt-3 text-lg font-bold">Connect</h3>
            <p className="mt-2 text-sm leading-7 text-[#77706C]">
              Meet people, build connections and become part of the community.
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold text-[#9F3548]">03</p>
            <h3 className="mt-3 text-lg font-bold">Experience</h3>
            <p className="mt-2 text-sm leading-7 text-[#77706C]">
              Book your place and enjoy memorable moments.
            </p>
          </div>

        </div>
      </section>

      {/* EVENTS SECTION */}
      <section id="events" className="bg-white px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">

            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B76A55]">
                What's happening
              </p>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Upcoming Events
              </h2>

              <p className="mt-3 text-[#77706C]">
                Explore experiences you don't want to miss.
              </p>
            </div>

            <span className="text-sm font-medium text-[#9F3548]">
              {filteredEvents.length} events found
            </span>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex flex-wrap gap-3">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#9F3548] text-white"
                    : "border border-[#EADFD5] bg-[#FFF8F1] text-[#625A55] hover:border-[#9F3548] hover:text-[#9F3548]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* EVENT CARDS */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-[#EFE7DF] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className={`${event.color} relative flex h-52 items-center justify-center`}>

                  <span className="text-8xl transition duration-300 group-hover:scale-110">
                    {event.image}
                  </span>

                  {event.featured && (
                    <span className="absolute left-5 top-5 rounded-full bg-[#9F3548] px-4 py-2 text-xs font-bold text-white">
                      FEATURED
                    </span>
                  )}

                  <span className="absolute bottom-4 right-4 rounded-lg bg-white/90 px-3 py-2 text-xs font-bold text-[#9F3548]">
                    {event.category}
                  </span>

                </div>

                <div className="p-6">

                  <p className="text-xs font-bold uppercase tracking-wider text-[#B76A55]">
                    {event.date}
                  </p>

                  <h3 className="mt-3 text-xl font-bold transition group-hover:text-[#9F3548]">
                    {event.title}
                  </h3>

                  <div className="mt-5 space-y-3 text-sm text-[#77706C]">

                    <p>📍 {event.location}</p>
                    <p>🕒 {event.time}</p>

                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE7DF] pt-5">

                    <div>
                      <p className="text-xs text-[#99908A]">Ticket price</p>
                      <p className="mt-1 font-extrabold text-[#9F3548]">
                        {event.price}
                      </p>
                    </div>

                    <button className="rounded-xl bg-[#9F3548] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#792838]">
                      View Details
                    </button>

                  </div>

                </div>
              </article>
            ))}

          </div>

          {filteredEvents.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-5xl">🔎</p>
              <h3 className="mt-5 text-xl font-bold">
                No events found
              </h3>
              <p className="mt-2 text-[#77706C]">
                Try another search or select a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-6 rounded-xl bg-[#9F3548] px-6 py-3 text-white"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#F3E5D9] px-6 py-20 text-center">

        <div className="mx-auto max-w-3xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9F3548]">
            Be part of something amazing
          </p>

          <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">
            Have an event to share?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#77706C]">
            Bring people together. Create experiences and share
            your events with the Kigali community.
          </p>

          <button className="mt-8 rounded-xl bg-[#9F3548] px-8 py-4 font-bold text-white shadow-lg transition hover:bg-[#792838]">
            Create an Event
          </button>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="bg-[#34302F] px-6 py-14 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="text-2xl font-extrabold">
              KigaliEvents<span className="text-[#E8A078]">.</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
              Your destination for discovering events, connecting
              with people and experiencing the best of Kigali.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <a href="#" className="hover:text-[#E8A078]">Home</a>
              <a href="#events" className="hover:text-[#E8A078]">Explore Events</a>
              <a href="#about" className="hover:text-[#E8A078]">About Us</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Get in Touch</h3>

            <div className="mt-5 space-y-3 text-sm text-white/60">
              <p>📍 Kigali, Rwanda</p>
              <p>✉️ info@kigalievents.rw</p>
              <p>Discover. Connect. Experience.</p>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-white/40">
          © 2026 Kigali Events. All rights reserved.
        </div>

      </footer>

    </main>
  );
}
