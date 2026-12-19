import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome to AIUB Course Registration</h1>
        <p className="mt-1">
          Check your completed prerequisites and register courses for this semester.
        </p>
      </div>

      <div className="border border-black p-4">
        <h2 className="font-semibold text-lg mb-2">Student Information</h2>
        <p><span className="font-medium">Name:</span> {student.name}</p>
        <p><span className="font-medium">ID:</span> {student.id}</p>
        <p>
          <span className="font-medium">Completed Courses:</span>{" "}
          {student.completed.join(", ")}
        </p>
      </div>

      <div className="border border-black p-4">
        <h2 className="font-semibold text-lg mb-2">Registration Rules</h2>
        <ol className="list-decimal list-inside space-y-1">
          <li>No duplicate: You cannot take the same course more than once.</li>
          <li>Prerequisite: You must have completed all required prerequisites before taking a course.</li>
          <li>Seat limit: Each course allows a maximum of {MAX_SEATS} students.</li>
          <li>Credit limit: Total registered credits cannot exceed {MAX_CREDITS} credits.</li>
        </ol>
      </div>

      <div>
        <Link
          href="/registration/register"
          className="inline-block border border-black px-5 py-2.5 font-medium"
        >
          Start Registration
        </Link>
      </div>
    </div>
  );
}