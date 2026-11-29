import { ConvexHttpClient } from "convex/browser"
import { api } from "@/convex/_generated/api"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { Show, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
// import PurchaseButton from "@/components/PurchaseButton"

export default async function Home() {
  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
  const courses = await convex.query(api.courses.getCourses)
  return (
    <div className="flex min-h-screen flex-col">
      <main className="container mx-auto flex-grow px-4 py-16">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Forge Your Path in Modern Development
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Master fullstack skills through engaging, project-based learning.
            Unlock your potential with MasterClass.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <Card key={course._id} className="flex flex-col">
              <Link href={`/courses/${course._id}`} className="cursor-pointer">
                <CardHeader>
                  <Image
                    src={course.imageUrl}
                    alt={course.title}
                    width={640}
                    height={360}
                    className="rounded-md object-cover"
                  />
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle className="mb-2 text-xl hover:underline">
                    {course.title}
                  </CardTitle>
                </CardContent>
              </Link>

              <CardFooter className="flex items-center justify-between">
                <Badge variant="default" className="px-3 py-1 text-lg">
                  ${course.price.toFixed(2)}
                </Badge>

                {/* <Show when="signed-in">
                  <PurchaseButton courseId={course._id} />
                </Show> */}

                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <Button variant={"outline"}>Enroll Now</Button>
                  </SignInButton>
                </Show>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/pro">
            <Button
              size="lg"
              className="group transition-colors duration-300 hover:bg-purple-600"
            >
              Explore Pro Plans
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
