
"use client";

import { useActionState } from "react";
import { rsvp, type RsvpState } from "@/app/actions";

const initial: RsvpState = {
  ok: false,
  message: "",
};

export function RsvpForm({ eventId }: { eventId: number }) {
  const [state, formAction, pending] = useActionState(rsvp, initial);

  return (
    <form action={formAction} className="mt-3 flex flex-wrap gap-2">
      <input type="hidden" name="eventId" value={eventId} />

      <label className="sr-only" htmlFor={`name-${eventId}`}>
        Name
      </label>

      <input
        id={`name-${eventId}`}
        name="name"
        placeholder="Your name"
        className="rounded border px-2 py-1"
        required
      />

      <label className="sr-only" htmlFor={`email-${eventId}`}>
        Email
      </label>

      <input
        id={`email-${eventId}`}
        name="email"
        type="email"
        placeholder="Email"
        className="rounded border px-2 py-1"
        required
      />

      <button
        disabled={pending}
        className="rounded bg-blue-600 px-3 py-1 text-white disabled:opacity-50"
      >
        {pending ? "Saving..." : "RSVP"}
      </button>

      {state.message && (
        <p
          role="status"
          className={state.ok ? "text-green-700" : "text-red-700"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
