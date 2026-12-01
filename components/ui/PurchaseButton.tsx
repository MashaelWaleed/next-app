"use client"
import { useUser } from "@clerk/nextjs"
import { Id } from "../../convex/_generated/dataModel"
import { useAction, useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Loader2Icon } from "lucide-react"
import { useState } from "react"
import { toast } from "@/components/ui/toast"

const PurchaseButton = ({ courseId }: { courseId: Id<"courses"> }) => {
  const { user } = useUser()
  const userData = useQuery(
    api.users.getUserByClerkId,
    user ? { clerkId: user?.id } : "skip"
  )
  const [isLoading, setIsLoading] = useState(false)
  const createCheckoutSession = useAction(api.stripe.createCheckoutSession) //get the function we made in convex/stripe.ts

  const userAccess = useQuery(
    api.users.getUserAccess,
    userData
      ? {
          userId: userData?._id,
          courseId,
        }
      : "skip"
  ) || { hasAccess: false }

  const handlePurchase = async () => {
    if (!user)
      return toast.add({
        type: "error",
        id: "login-error",
        description: "Please log in to purchase",
      })
    setIsLoading(true)
    try {
      const { checkoutUrl } = await createCheckoutSession({ courseId })
      if (checkoutUrl) {
        window.location.href = checkoutUrl
      } else {
        throw new Error("Failed to create checkout session")
      }
    } catch (error: any) {
      if (error.message.includes("Rate limit exceeded")) {
        return toast.add({
          type: "error",
          id: "rate-limit-error",
          description: "You've tried too many times. Please try again later.",
        })
      } else {
        toast.add({
          type: "error",
          id: "purchase-error",
          description:
            error.message || "Something went wrong. Please try again later.",
        })
      }
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!userAccess.hasAccess) {
    return (
      <Button variant={"outline"} onClick={handlePurchase} disabled={isLoading}>
        Enroll Now
      </Button>
    )
  }

  if (userAccess.hasAccess) {
    return <Button variant={"outline"}>Enrolled</Button>
  }

  if (isLoading) {
    return (
      <Button>
        <Loader2Icon className="mr-2 size-4 animate-spin" />
        Processing...
      </Button>
    )
  }
}
export default PurchaseButton
