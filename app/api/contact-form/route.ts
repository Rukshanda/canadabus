import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, subject, message } = body;

    const result = await sql`
      INSERT INTO contacts (name, phone, email, subject, message)
      VALUES (${name}, ${phone}, ${email}, ${subject}, ${message})
      RETURNING *;
    `;

    return new Response(
      JSON.stringify({ success: true, contact: result[0] }),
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

// Optional: handle preflight (mostly unnecessary now)
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
  });
}
