import Stripe from "stripe";

/**
 * Server-side Stripe SDK singleton configured for Stripe Connect API operations.
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2023-10-16",
  typescript: true,
});
