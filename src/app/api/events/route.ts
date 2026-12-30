
import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT
        id,
        title,
        description,
        category,
        event_date AS "eventDate",
        event_time AS "eventTime",
        location,
        price,
        image_url AS "imageUrl"
      FROM events
      ORDER BY event_date ASC
    `);

    return NextResponse.json({
      success: true,
      events: result.rows,
    });
  } catch (error) {
    console.error("Events GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve events." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Accept both camelCase and snake_case.
    const title = body.title;
    const description = body.description ?? "";
    const category = body.category;
    const eventDate = body.eventDate ?? body.event_date;
    const eventTime = body.eventTime ?? body.event_time ?? null;
    const location = body.location;
    const price = body.price ?? 0;
    const imageUrl = body.imageUrl ?? body.image_url ?? null;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof eventDate !== "string" ||
      !eventDate.trim() ||
      typeof location !== "string" ||
      !location.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in the title, category, date, and location.",
        },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid event date." },
        { status: 400 }
      );
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { success: false, message: "Enter a valid ticket price." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO events (
        title,
        description,
        category,
        event_date,
        event_time,
        location,
        price,
        image_url
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING
        id,
        title,
        description,
        category,
        event_date AS "eventDate",
        event_time AS "eventTime",
        location,
        price,
        image_url AS "imageUrl"`,
      [
        title.trim(),
        typeof description === "string" ? description.trim() : "",
        category.trim(),
        eventDate,
        eventTime || null,
        location.trim(),
        numericPrice,
        typeof imageUrl === "string" && imageUrl.trim()
          ? imageUrl.trim()
          : null,
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: "Event created successfully!",
        event: result.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Events POST error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to create event.",
      },
      { status: 500 }
    );
  }
}
