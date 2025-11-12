import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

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
        ${bus_title}, ${bus_price}, ${parseInt(bus_passengers)}, ${bus_image}, ${total}
      )
      RETURNING *;
    `;

    return new Response(
      JSON.stringify({ success: true, booking: result[0] }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error: any) {
    console.error(error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

// Optional: handle preflight (not needed if frontend same-origin)
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
  });
}
