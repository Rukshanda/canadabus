import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

// GET /api/booking-form?id=26
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return new Response(JSON.stringify({ error: "Missing id" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const result = await sql`
      SELECT * FROM bookings WHERE id = ${id};
    `;

    if (result.length === 0) {
      return new Response(JSON.stringify({ booking: null }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ booking: result[0] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}

// POST /api/booking-form
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      full_name,
      email,
      phone,
      trip_date,
      trip_time,
      notes,
      pickup_location,
      dropoff_location,
      duration,
      bus_title,
      bus_price,
      bus_passengers,
      bus_image,
      total,
    } = body;

    const result = await sql`
      INSERT INTO bookings (
        full_name, email, phone, trip_date, trip_time, notes,
        pickup_location, dropoff_location, duration,
        bus_title, bus_price, bus_passengers, bus_image, total
      )
      VALUES (
        ${full_name}, ${email}, ${phone}, ${trip_date}, ${trip_time}, ${notes},
        ${pickup_location}, ${dropoff_location}, ${duration},
        ${bus_title}, ${bus_price}, ${bus_passengers}, ${bus_image}, ${total}
      )
      RETURNING *;
    `;

    return new Response(
      JSON.stringify({ success: true, booking: result[0] }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error(error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export function OPTIONS() {
  return new Response(undefined, { status: 204 });
}
