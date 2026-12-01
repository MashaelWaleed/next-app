import { httpRouter } from "convex/server"
import { httpAction } from "./_generated/server"
import { Webhook } from "svix"
import { WebhookEvent } from "@clerk/backend"
import { api } from "./_generated/api"
import stripe from "../lib/stripe"

const http = httpRouter()

const clerkWebhook = httpAction(async (ctx, request) => {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET
  if (!webhookSecret) {
    throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable")
  }

  const svix_id = request.headers.get("svix-id")
  const svix_signature = request.headers.get("svix-signature")
  const svix_timestamp = request.headers.get("svix-timestamp")

  if (!svix_id || !svix_signature || !svix_timestamp) {
    return new Response("Error occurred -- no svix headers", {
      status: 400,
    })
  }

  // Read the exact raw body text so Svix signature verification succeeds
  const payload = await request.json()
  const body = JSON.stringify(payload)
  const wh = new Webhook(webhookSecret)

  let evt: WebhookEvent

  try {
    wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    })
    evt = JSON.parse(body) as WebhookEvent
  } catch (err) {
    console.error("Error verifying webhook:", err)
    return new Response("Error occurred", { status: 400 })
  }

  if (evt.type === "user.created") {
    const { id, email_addresses, first_name, last_name } = evt.data
    const email = email_addresses[0]?.email_address ?? ""
    const name = `${first_name || ""} ${last_name || ""}`.trim()

    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata: { clerkId: id },
      })

      await ctx.runMutation(api.users.createUser, {
        email,
        name,
        clerkId: id,
        stripeCustomerId: customer.id,
      })
    } catch (error) {
      console.error("Error creating user in Convex:", error)
      return new Response("Error creating user", { status: 500 })
    }
  }

  return new Response("Webhook processed successfully", { status: 200 })
})

http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: clerkWebhook,
})

export default http
