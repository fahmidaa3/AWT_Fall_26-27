"use client";

import { useState } from "react";
import {
  Course,
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
} from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

interface Message {
  text: string;
  type: "success" | "error";
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    // 1. No duplicate
    const alreadyTaken = registered.some((c) => c.code === course.code);
    if (alreadyTaken) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // 2. Prerequisite
    const hasPrereq = course.prereq.every((p) => student.completed.includes(p));
    if (!hasPrereq) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({
      text: `${code} dropped.`,
      type: "success",
    });
  }

  return (
    <div className="space-y-4">
      <div className="border border-black p-4 text-sm flex flex-wrap gap-x-6 gap-y-1">
        <p><span className="font-semibold">Student:</span> {student.name}</p>
        <p><span className="font-semibold">ID:</span> {student.id}</p>
        <p>
          <span className="font-semibold">Completed:</span>{" "}
          {student.completed.join(", ")}
        </p>
      </div>

      {message && (
        <div
          className={`p-3 border border-black text-sm font-medium ${
            message.type === "success" ? "text-green-700" : "text-red-600"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 border border-black overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-black">
                <th className="p-2.5">Code</th>
                <th className="p-2.5">Name</th>
                <th className="p-2.5">Cr</th>
                <th className="p-2.5">Prereq</th>
                <th className="p-2.5">Seats</th>
                <th className="p-2.5">Status</th>
                <th className="p-2.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <CourseRow
                  key={course.code}
                  course={course}
                  onTake={handleTake}
                />
              ))}
            </tbody>
          </table>
        </div>

        <RegisteredList
          registered={registered}
          totalCredits={totalCredits}
          onDrop={handleDrop}
        />
      </div>
    </div>
  );
}