
import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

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
      { success: false, message: "Failed to retrieve events" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      title,
      description,
      category,
      eventDate,
      eventTime,
      location,
      price,
      imageUrl,
    } = body;

    if (
      !title?.trim() ||
      !category?.trim() ||
      !eventDate ||
      !location?.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const numericPrice = Number(price ?? 0);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { success: false, message: "Enter a valid ticket price." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO events
        (title, description, category, event_date, event_time, location, price, image_url)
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
        description?.trim() || "",
        category.trim(),
        eventDate,
        eventTime || null,
        location.trim(),
        numericPrice,
        imageUrl?.trim() || null,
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
      { success: false, message: "Failed to create event" },
      { status: 500 }
    );
  }
}
