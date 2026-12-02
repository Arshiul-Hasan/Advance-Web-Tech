import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div>
      <h1>AIUB Course Registration</h1>
      <p>Welcome, {student.name}</p>

      <div className="info-box">
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: every prerequisite must be completed.</li>
        <li>Seat limit: a course can have at most {MAX_SEATS} students.</li>
        <li>Credit limit: total credits cannot be more than {MAX_CREDITS}.</li>
      </ol>

      <Link href="/registration/register" className="btn">
        Start Registration
      </Link>
    </div>
  );
}