import Link from "next/link";
import { events, categories } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHomePage() {
  const featuredEvents = events.slice(0, 3);
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  return (
    <div className="space-y-10">
      <section className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-2xl p-8 md:p-10 text-white shadow-md">
        <p className="text-sm uppercase tracking-wider text-sky-100 font-semibold">
          January 10 – 13, 2026 &bull; AIUB Campus
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-4 max-w-2xl text-sky-100 text-base md:text-lg">
          Join hackathons, hands-on workshops, and live project showcases built by students across the university.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/techfest/register"
            className="inline-block rounded-lg bg-white text-indigo-700 font-semibold px-6 py-3 text-sm hover:bg-sky-50 transition-colors"
          >
            Register Now
          </Link>
          <Link
            href="/techfest/events"
            className="inline-block rounded-lg border border-white/70 text-white font-semibold px-6 py-3 text-sm hover:bg-white/10 transition-colors"
          >
            Browse Events
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Events</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{events.length}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Participants Registered</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            {totalBooked} / {totalSeats}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Event Tracks</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            {categories.length - 1}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured Events</h2>
          <Link
            href="/techfest/events"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
