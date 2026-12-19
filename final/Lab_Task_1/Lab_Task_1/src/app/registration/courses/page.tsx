import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Offered Courses</h1>

      <div className="border border-black overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-black">
              <th className="p-3">Code</th>
              <th className="p-3">Course Name</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Prerequisite</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => {
              const seatsLeft = MAX_SEATS - c.enrolled;
              const isFull = c.enrolled >= MAX_SEATS;
              const slug = c.code.replace(" ", "-");

              return (
                <tr key={c.code} className="border-b border-black last:border-b-0">
                  <td className="p-3 font-medium">
                    <Link
                      href={`/registration/courses/${slug}`}
                      className="underline"
                    >
                      {c.code}
                    </Link>
                  </td>
                  <td className="p-3">{c.name}</td>
                  <td className="p-3">{c.credits}</td>
                  <td className="p-3">
                    {c.prereq.length > 0 ? c.prereq.join(", ") : "None"}
                  </td>
                  <td className="p-3">
                    {c.enrolled} / {MAX_SEATS}
                  </td>
                  <td className="p-3">
                    {isFull ? (
                      <span className="font-semibold">FULL</span>
                    ) : (
                      <span>{seatsLeft} seats left</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}