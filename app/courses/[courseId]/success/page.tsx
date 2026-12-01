import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"
import { use } from "react"

const SuccessPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) => {
  const { courseId } = use(params);
  const { session_id } = use(searchParams);

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <CheckCircle className="mx-auto mb-4 size-16 text-green-500" />
          <CardTitle className="text-3xl font-bold text-green-700">
            Purchase Successful!
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 text-center">
          <p className="text-xl text-gray-600">
            Thank you for enrolling our course. Your journey to new skills and
            knowledge begins now!
          </p>

          <div className="rounded-md bg-gray-100 p-4">
            <p className="text-sm text-gray-500">
              Transaction ID: {session_id}
            </p>
          </div>
          <div className="flex justify-center gap-4">
            <Link href={`/courses/${courseId}`}>
              <Button className="flex w-full items-center justify-center sm:w-auto">
                Go to Course
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline" className="w-full sm:w-auto">
                Browse More Courses
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
export default SuccessPage
