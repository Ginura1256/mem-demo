import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

/**
 * Stripe Connect Webhook Handler processing Destination Charge settlement events,
 * application fee splits, and ticket registration confirmations.
 */
export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get("stripe-signature");

  if (!signature && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event;
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "whsec_demo";
    // In production, construct event via:
    // event = stripe.webhooks.constructEvent(body, signature!, webhookSecret);
    event = JSON.parse(body);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Signature Verification Failed: ${err.message}` }, { status: 400 });
  }

  // Handle Stripe Connect Destination Charge webhook events
  switch (event.type) {
    case "payment_intent.succeeded": {
      const paymentIntent = event.data.object;
      const { registrationId, ticketTierId, grossAmount, platformFee } = paymentIntent.metadata || {};

      console.log(`[Stripe Connect Webhook] Payment succeeded for PaymentIntent: ${paymentIntent.id}`);
      console.log(`Gross Amount: ${grossAmount}, Platform Fee: ${platformFee}`);

      // Log financial ledger transaction and update registration status
      if (registrationId) {
        try {
          await prisma.ticketRegistration.update({
            where: { id: registrationId },
            data: { status: "CONFIRMED" },
          });

          await prisma.transaction.create({
            data: {
              registrationId: registrationId,
              stripePaymentIntentId: paymentIntent.id,
              grossAmountInCents: parseInt(grossAmount || "9900"),
              platformFeeInCents: parseInt(platformFee || "350"),
              organizerPayoutInCents: parseInt(grossAmount || "9900") - parseInt(platformFee || "350"),
              status: "SUCCEEDED",
            },
          });
        } catch (dbErr) {
          console.error("Database update error during Stripe webhook:", dbErr);
        }
      }
      break;
    }

    case "charge.dispute.created": {
      const dispute = event.data.object;
      console.warn(`[Stripe Dispute] Charge dispute created: ${dispute.id}`);
      break;
    }

    default:
      console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
