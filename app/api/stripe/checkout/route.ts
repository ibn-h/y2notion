import Stripe from "stripe";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: "prod_Ujpj1KDjEGp4hK", quantity: 1 }],
    success_url: "http://localhost:3000/?success=true",
    cancel_url: "http://localhost:3000/",
    metadata: { userId },
  });

  return NextResponse.json({ url: session.url });
}
