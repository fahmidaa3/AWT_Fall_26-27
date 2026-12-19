import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <div className="space-y-4">
      <Link href="/registration/courses" className="text-sm underline">
        &larr; Back to Offered Courses
      </Link>

      <div className="border border-black p-6 max-w-xl space-y-3">
        <h1 className="text-2xl font-bold">
          {course.code} - {course.name}
        </h1>

        <p>
          <span className="font-medium">Credits:</span> {course.credits}
        </p>
        <p>
          <span className="font-medium">Prerequisite:</span>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>
          <span className="font-medium">Seats:</span> {course.enrolled} / {MAX_SEATS} (
          {isFull ? (
            <span className="font-semibold">FULL</span>
          ) : (
            <span>{seatsLeft} seats left</span>
          )}
          )
        </p>

        <div className="pt-2 border-t border-black">
          <span className="font-medium">Eligibility ({student.name}): </span>
          {missingPrereq ? (
            <span className="font-semibold">
              Not eligible: missing {missingPrereq}
            </span>
          ) : (
            <span className="font-semibold">Eligible</span>
          )}
        </div>
      </div>
    </div>
  );
}