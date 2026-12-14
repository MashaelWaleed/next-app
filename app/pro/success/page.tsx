"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Check, Clock, Rocket, Star } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

const SuccessPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isYearly = searchParams.get("year") === "true"

  const benefits = isYearly
    ? [
        "Access to all premium courses for a full year",
        "Save 17% compared to monthly subscription",
        "Priority support",
        "Exclusive yearly member events",
        "Early access to new courses and features",
      ]
    : [
        "Access to all premium courses",
        "Priority support",
        "Exclusive community features",
        "Monthly live Q&A sessions",
      ]

  return (
    <div className="container mx-auto h-screen max-w-4xl px-4 py-8 md:py-16">
      <Card className="w-full overflow-hidden">
        <div
          className={`h-2 w-full ${isYearly ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-blue-500"}`}
        />
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            {isYearly ? (
              <Badge variant="secondary" className="px-3 py-1 text-lg">
                <Star className="mr-1 h-5 w-5 text-yellow-500" />
                Yearly Pro
              </Badge>
            ) : (
              <Badge variant="secondary" className="px-3 py-1 text-lg">
                <Clock className="mr-1 h-5 w-5 text-blue-500" />
                Monthly Pro
              </Badge>
            )}
          </div>
          <CardTitle className="mb-2 text-3xl font-bold text-primary md:text-4xl">
            Welcome to Pro!
          </CardTitle>
          <CardDescription className="text-lg md:text-xl">
            You&apos;ve successfully subscribed to our{" "}
            {isYearly ? "Yearly" : "Monthly"} Pro plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold md:text-2xl">
              Your Pro Benefits:
            </h3>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-center space-x-3 text-sm md:text-base"
                >
                  <Check
                    className={`h-6 w-6 flex-shrink-0 ${isYearly ? "text-purple-500" : "text-green-500"}`}
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button
            className="w-full text-lg"
            size="lg"
            onClick={() => router.push("/courses")}
          >
            <Rocket className="mr-2 h-5 w-5" /> Start Your Pro Journey
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Excited to get started? Explore your new Pro features now!
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
export default SuccessPage
