import Stripe from "stripe";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const stripe: Stripe | null = null;

export async function POST() {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const customerId = user.privateMetadata.stripeCustomerId as string;

  if (!customerId) {
    return NextResponse.json(
      { error: "No subscription found" },
      { status: 400 },
    );
  }

  if (!stripe) {
    return NextResponse.json({ error: "Stripe is disabled" }, { status: 500 });
  }

  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: "http://localhost:3000/dashboard",
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json(
      { error: "something went wrong while opening stripe portal" },
      { status: 500 },
    );
  }
}
