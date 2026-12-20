"use client";

import { useState } from "react";
import { events } from "../data";

interface FormErrors {
  name?: string;
  studentId?: string;
  email?: string;
  eventTitle?: string;
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [successData, setSuccessData] = useState<{
    name: string;
    eventTitle: string;
  } | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: FormErrors = {};
    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }
    if (!studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }
    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    }
    if (!eventTitle) {
      newErrors.eventTitle = "Please select an event.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccessData(null);
      return;
    }

    setErrors({});
    setSuccessData({ name: name.trim(), eventTitle });
    setName("");
    setStudentId("");
    setEmail("");
    setEventTitle("");
  }

  return (
    <div className="py-4">
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">Event Registration</h1>
        <p className="text-sm text-slate-600 mt-1 mb-6">
          Fill in your details below to book a seat at AIUB Tech Fest 2026.
        </p>

        {successData && (
          <div className="mb-6 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800">
            <p className="font-semibold">Registration Successful!</p>
            <p className="text-sm mt-1">
              {successData.name}, your seat for{" "}
              <span className="font-semibold">{successData.eventTitle}</span>{" "}
              has been confirmed.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-slate-700 mb-1">
              AIUB Student ID
            </label>
            <input
              id="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="e.g. 23-50001-1"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.studentId ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.studentId && (
              <p className="mt-1 text-xs text-red-600">{errors.studentId}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@aiub.edu"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="event" className="block text-sm font-medium text-slate-700 mb-1">
              Select Event
            </label>
            <select
              id="event"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.eventTitle ? "border-red-500" : "border-slate-300"
              }`}
            >
              <option value="">-- Choose an event --</option>
              {events.map((ev) => {
                const isFull = ev.booked >= ev.seats;
                return (
                  <option key={ev.id} value={ev.title} disabled={isFull}>
                    {ev.title} ({ev.date}){isFull ? " - Sold out" : ""}
                  </option>
                );
              })}
            </select>
            {errors.eventTitle && (
              <p className="mt-1 text-xs text-red-600">{errors.eventTitle}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 text-sm transition-colors cursor-pointer"
          >
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
}
