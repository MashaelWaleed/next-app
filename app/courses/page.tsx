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
import { Badge } from "@/components/ui/badge"
import { Show, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
// import PurchaseButton from "@/components/PurchaseButton"

const page = async () => {
  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
  const courses = await convex.query(api.courses.getCourses)

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">All Courses</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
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
              <Show when="signed-in">
                purchase
                {/* <PurchaseButton courseId={course._id} /> */}
              </Show>
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <Button variant="outline">Enroll Now</Button>
                </SignInButton>
              </Show>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
export default page
