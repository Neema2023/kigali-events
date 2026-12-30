
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewEventPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Technology",
    event_date: "",
    event_time: "",
    location: "",
    price: "0",
    image_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Validate required fields
    if (
      !form.title.trim() ||
      !form.category ||
      !form.event_date ||
      !form.location.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // Validate price
    const numericPrice = Number(form.price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError("Please enter a valid ticket price.");
      return;
    }

    // Validate image URL when provided
    if (form.image_url.trim()) {
      try {
        new URL(form.image_url.trim());
      } catch {
        setError("Please enter a valid image URL.");
        return;
      }
    }

    try {
      setLoading(true);

      const response = await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category,
          eventDate: form.event_date,
          eventTime: form.event_time || null,
          location: form.location.trim(),
          price: numericPrice,
          imageUrl: form.image_url.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Could not create the event."
        );
      }

      // Redirect after successful creation
      router.push("/");
      router.refresh();

    } catch (err) {
      console.error("Create event error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while creating the event."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#EADFD5] bg-white px-4 py-3 text-[#34302F] placeholder:text-[#99918C] outline-none transition focus:border-[#9F3548] focus:ring-2 focus:ring-[#9F3548]/20";

  const labelClass =
    "mb-2 block font-semibold text-[#34302F]";

  return (
    <main className="min-h-screen bg-[#FFF8F1] text-[#34302F]">

      {/* Navigation */}
      <nav className="border-b border-[#EADFD5] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-2xl font-bold text-[#9F3548]"
          >
            KigaliEvents
          </Link>

          <Link
            href="/"
            className="font-semibold text-[#34302F] transition hover:text-[#9F3548]"
          >
            ← Back to Dashboard
          </Link>

        </div>
      </nav>

      {/* Form Section */}
      <section className="mx-auto max-w-3xl px-6 py-12">

        <div className="mb-8">
          <p className="mb-2 font-semibold uppercase tracking-wider text-[#E8A078]">
            Share something exciting
          </p>

          <h1 className="text-3xl font-bold text-[#9F3548] md:text-4xl">
            Create a New Event
          </h1>

          <p className="mt-3 text-[#55504D]">
            Fill in the details below to add your event to KigaliEvents.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#EADFD5] bg-white p-6 shadow-sm md:p-8"
        >

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <label htmlFor="title" className={labelClass}>
              Event Title *
            </label>

            <input
              id="title"
              name="title"
              type="text"
              required
              maxLength={150}
              value={form.title}
              onChange={handleChange}
              placeholder="Enter event title"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelClass}>
              Description
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              maxLength={2000}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your event..."
              className={inputClass}
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className={labelClass}>
              Category *
            </label>

            <select
              id="category"
              name="category"
              required
              value={form.category}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Technology">Technology</option>
              <option value="Music">Music</option>
              <option value="Business">Business</option>
              <option value="Art">Art</option>
              <option value="Food">Food</option>
              <option value="Education">Education</option>
              <option value="Sports">Sports</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date and Time */}
          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label htmlFor="event_date" className={labelClass}>
                Event Date *
              </label>

              <input
                id="event_date"
                name="event_date"
                type="date"
                required
                value={form.event_date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="event_time" className={labelClass}>
                Event Time
              </label>

              <input
                id="event_time"
                name="event_time"
                type="time"
                value={form.event_time}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className={labelClass}>
              Location *
            </label>

            <input
              id="location"
              name="location"
              type="text"
              required
              maxLength={200}
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Kigali Convention Centre"
              className={inputClass}
            />
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className={labelClass}>
              Ticket Price (RWF)
            </label>

            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={handleChange}
              className={inputClass}
            />

            <p className="mt-2 text-sm text-[#77706C]">
              Enter 0 if your event is free.
            </p>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image_url" className={labelClass}>
              Event Image URL
            </label>

            <input
              id="image_url"
              name="image_url"
              type="url"
              value={form.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={inputClass}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-4 border-t border-[#EADFD5] pt-6 sm:flex-row">

            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-[#9F3548] px-6 py-3 font-bold text-white transition hover:bg-[#792838] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Event..." : "Create Event"}
            </button>

            <Link
              href="/"
              className="rounded-lg border border-[#EADFD5] bg-white px-6 py-3 text-center font-semibold text-[#34302F] transition hover:bg-[#FFF8F1]"
            >
              Cancel
            </Link>

          </div>

        </form>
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
