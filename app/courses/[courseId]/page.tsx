"use client"

import { use } from "react"
import { useUser } from "@clerk/nextjs"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Download,
  FileText,
  FileTextIcon,
  Lock,
  PlayCircle,
} from "lucide-react"
import PurchaseButton from "@/components/ui/PurchaseButton"

const CourseDetailPage = ({
  params,
}: {
  params: Promise<{ courseId: Id<"courses"> }>
}) => {
  const { courseId } = use(params)
  const { user, isLoaded: isUserLoaded } = useUser()

  const userData = useQuery(api.users.getUserByClerkId, {
    clerkId: user?.id ?? "",
  })

  const courseData = useQuery(api.courses.getCourseById, {
    courseId,
  })

  const userAccess = useQuery(
    api.users.getUserAccess,
    userData
      ? {
          userId: userData._id,
          courseId,
        }
      : "skip"
  ) || { hasAccess: false }

  // undefined => loading, convex

  if (!isUserLoaded || courseData === undefined) {
    return <CourseDetailSkeleton />
  }

  if (courseData === null) return notFound()

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mx-auto max-w-4xl">
        <CardHeader>
          <Image
            src={courseData.imageUrl}
            alt={courseData.title}
            width={1200}
            height={600}
            className="w-full rounded-md object-cover"
          />
        </CardHeader>

        <CardContent>
          <CardTitle className="mb-4 text-3xl">{courseData.title}</CardTitle>

          {userAccess.hasAccess ? (
            <>
              <p className="mb-6 text-gray-600">{courseData.description}</p>
              <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Button className="flex items-center justify-center space-x-2">
                  <PlayCircle className="h-5 w-5" />
                  <span>Start Course</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center justify-center space-x-2"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Materials</span>
                </Button>
              </div>
              <h3 className="mb-4 text-xl font-semibold">Course Modules</h3>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <FileTextIcon className="size-5 text-gray-400" />
                  <span>Introduction to Advanced Patterns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <span>Hooks and Custom Hooks</span>
                </li>
              </ul>
            </>
          ) : (
            <div className="text-center">
              <div className="flex flex-col items-center space-y-4">
                <Lock className="h-16 w-16 text-gray-400" />
                <p className="text-lg text-gray-600">This course is locked.</p>
                <p className="mb-4 text-gray-500">
                  Enroll in this course to access all premium content.
                </p>
                <p className="mb-4 text-2xl font-bold">
                  ${courseData.price.toFixed(2)}
                </p>
                <PurchaseButton courseId={courseId} />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
export default CourseDetailPage

function CourseDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mx-auto max-w-4xl">
        <CardHeader>
          <Skeleton className="h-[600px] w-full rounded-md" />
        </CardHeader>
        <CardContent>
          <Skeleton className="mb-4 h-10 w-3/4" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="mb-6 h-4 w-2/3" />
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
