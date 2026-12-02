import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";
export const instant = false;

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

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>{course.code}</h1>
      <h3>{course.name}</h3>

      <div className="info-box">
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          Seats: {course.enrolled} / {MAX_SEATS}{" "}
          {course.enrolled >= MAX_SEATS ? (
            <span className="full">FULL</span>
          ) : (
            <span className="ok">{MAX_SEATS - course.enrolled} seats left</span>
          )}
        </p>
      </div>

      {missing ? (
        <p className="full">Not eligible: missing {missing}</p>
      ) : (
        <p className="ok">Eligible</p>
      )}

      <Link href="/registration/courses">Back to courses</Link>
    </div>
  );
}