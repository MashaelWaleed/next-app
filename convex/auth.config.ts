import { AuthConfig } from "convex/server"
import { env } from "./_generated/server"

export default {
  providers: [
    {
      domain: "https://sacred-flea-4501.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig
