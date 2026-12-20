import Link from "next/link";
import { EventItem } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

interface EventCardProps {
  event: EventItem;
}

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow hover:shadow-xl transition-shadow flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <CategoryBadge category={event.category} />

        <div>
          <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
          <p className="text-sm text-slate-600 mt-1">
            {event.date} &bull; {event.venue}
          </p>
        </div>

        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      {isFull ? (
        <button
          type="button"
          disabled
          className="w-full rounded-lg py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed"
        >
          Sold out
        </button>
      ) : (
        <Link
          href="/techfest/register"
          className="block w-full text-center rounded-lg py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          Book
        </Link>
      )}
    </div>
  );
}
