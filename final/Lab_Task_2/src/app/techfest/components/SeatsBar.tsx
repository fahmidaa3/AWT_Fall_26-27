interface SeatsBarProps {
  booked: number;
  seats: number;
}

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const isFull = booked >= seats;
  const percent = Math.min(100, Math.round((booked / seats) * 100));
  const seatsLeft = seats - booked;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-slate-600">
        <span>
          {booked} / {seats} booked
        </span>
        <span className={isFull ? "font-semibold text-red-600" : "text-slate-600"}>
          {isFull ? "Full" : `${seatsLeft} seats left`}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-gray-200 overflow-hidden">
        <div
          className={`h-full rounded-full ${isFull ? "bg-red-500" : "bg-blue-600"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
