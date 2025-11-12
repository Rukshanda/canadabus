import Stripe from "stripe";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-10-29.clover",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { booking_id, amount, customer_name, customer_email } = body;

    if (!booking_id || !amount || !customer_name || !customer_email) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: `Booking #${booking_id}` },
            unit_amount: amount, // amount in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/order-placed?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/booking/${booking_id}`,
      customer_email,
    });

    // Save payment in Neon
    const result = await sql`
      INSERT INTO payments (booking_id, stripe_session_id, customer_name, customer_email, amount, currency, status)
      VALUES (${booking_id}, ${session.id}, ${customer_name}, ${customer_email}, ${amount}, 'usd', 'pending')
      RETURNING *;
    `;

    return new Response(
      JSON.stringify({ url: session.url, payment: result[0] }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// Optional: handle preflight (not really needed for same-origin)
export async function OPTIONS() {
  return new Response(null, { status: 204 });
}
