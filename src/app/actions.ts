"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";

const RsvpSchema = z.object({
  eventId: z.coerce.number().int().positive(),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
});

export type RsvpState = {
  ok: boolean;
  message: string;
};

export async function rsvp(
  _prev: RsvpState,
  formData: FormData
): Promise<RsvpState> {
  const parsed = RsvpSchema.safeParse(
    Object.fromEntries(formData)
  );

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please enter a valid name and email.",
    };
  }

  const { eventId, name, email } = parsed.data;

  try {
    await pool.query(
      "INSERT INTO rsvps (event_id, name, email) VALUES ($1, $2, $3)",
      [eventId, name, email]
    );
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code?: string }).code === "23505"
    ) {
      return {
        ok: false,
        message: "You have already registered for this event.",
      };
    }

    return {
      ok: false,
      message: "Something went wrong. Try again.",
    };
  }

  revalidatePath("/");

  return {
    ok: true,
    message: `See you there, ${name}!`,
  };
}