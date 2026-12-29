
import "server-only";
import { z } from "zod";

const EventSchema = z.object({
  id: z.number(),
  title: z.string(),
  date: z.string(),
  venue: z.string(),
  capacity: z.number(),
});

export type KigaliEvent = z.infer<typeof EventSchema>;

export async function getEvents(): Promise<KigaliEvent[]> {
  const res = await fetch(`${process.env.API_URL}/events`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Events API failed: ${res.status}`);
  }

  return z.array(EventSchema).parse(await res.json());
}
