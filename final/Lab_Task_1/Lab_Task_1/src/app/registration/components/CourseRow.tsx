import { Course, MAX_SEATS } from "../data";

interface CourseRowProps {
  course: Course;
  onTake: (course: Course) => void;
}

export default function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr className="border-b border-black last:border-b-0">
      <td className="p-2.5 font-medium whitespace-nowrap">{course.code}</td>
      <td className="p-2.5">{course.name}</td>
      <td className="p-2.5 text-center">{course.credits}</td>
      <td className="p-2.5 whitespace-nowrap">
        {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
      </td>
      <td className="p-2.5 whitespace-nowrap">
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td className="p-2.5 whitespace-nowrap">
        {isFull ? (
          <span className="font-semibold">FULL</span>
        ) : (
          <span>{seatsLeft} seats left</span>
        )}
      </td>
      <td className="p-2.5">
        <button
          onClick={() => onTake(course)}
          className="border border-black px-3 py-1 text-xs cursor-pointer"
        >
          Take
        </button>
      </td>
    </tr>
  );
}