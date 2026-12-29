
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
        event_date,
        event_time,
        location,
        price,
        image_url
      FROM events
      ORDER BY event_date ASC
    `);

    return NextResponse.json({
      success: true,
      events: result.rows,
    });
  } catch (error) {
    console.error("Events API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve events",
      },
      { status: 500 }
    );
  }
}
