import { auth } from "@/lib/auth";
import { getStripeClient } from "@/lib/stripe/client";
import { PLANS, getStripePriceId, isPlanId } from "@/lib/stripe/plans";

export async function POST(req: Request) {
  // 1. Require an authenticated user.
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Validate plan.
  let planId: string;
  try {
    ({ planId } = await req.json());
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (typeof planId !== "string" || !isPlanId(planId)) {
    return Response.json(
      { error: "Unknown plan", allowedPlans: Object.keys(PLANS) },
      { status: 400 }
    );
  }

  // 3. Resolve the Stripe quarterly price for this environment.
  const priceId = getStripePriceId(planId);
  if (!priceId) {
    return Response.json(
      { error: `Missing Stripe price ID for plan "${planId}"` },
      { status: 500 }
    );
  }

  // 4. Create the Checkout Session stub. Refine success/cancel URLs,
  //    customer reuse, metadata, and trial behavior when wiring real billing.
  const stripe = getStripeClient();
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${new URL(req.url).origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${new URL(req.url).origin}/pricing`,
    metadata: { planId },
  });

  return Response.json({ url: checkoutSession.url });
}
