import { Course, MAX_CREDITS } from "../data";

interface RegisteredListProps {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}

export default function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: RegisteredListProps) {
  return (
    <div className="border border-black p-4 h-fit">
      <h2 className="font-semibold text-lg mb-1">Registered Courses</h2>
      <p className="text-sm font-medium mb-3">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>

      {registered.length === 0 ? (
        <p className="text-sm">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between border border-black p-2 text-sm"
            >
              <div>
                <p className="font-medium">{c.code}</p>
                <p className="text-xs">
                  {c.name} ({c.credits} cr)
                </p>
              </div>
              <button
                onClick={() => onDrop(c.code)}
                className="border border-black px-2.5 py-1 text-xs cursor-pointer"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}