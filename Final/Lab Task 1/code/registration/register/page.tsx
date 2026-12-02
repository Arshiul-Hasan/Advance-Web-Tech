"use client";
import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";
import type { Course } from "../data";

type Message = { text: string; type: "success" | "error" };

function CourseRow({ course, onTake }: { course: Course; onTake: (c: Course) => void }) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td>
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span className="ok">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button onClick={() => onTake(course)}>Take</button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  total,
  onDrop,
}: {
  registered: Course[];
  total: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="info-box">
      <h3>Registered Courses</h3>
      {registered.length === 0 && <p>No course registered yet.</p>}
      {registered.map((c) => (
        <p key={c.code}>
          {c.code} - {c.name} ({c.credits} cr)
          <button onClick={() => onDrop(c.code)}>Drop</button>
        </p>
      ))}
      <p>Total credits: {total} / {MAX_CREDITS}</p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function takeCourse(course: Course) {
    // Rule 1: no duplicate
    if (registered.some((r) => r.code === course.code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${course.enrolled}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) => (c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c))
    );
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function dropCourse(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div>
      <h1>Register Courses</h1>

      {message && (
        <p className={message.type === "success" ? "msg msg-success" : "msg msg-error"}>
          {message.text}
        </p>
      )}

      <RegisteredList registered={registered} total={totalCredits} onDrop={dropCourse} />

      <h2>Offered Courses</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={takeCourse} />
          ))}
        </tbody>
      </table>
    </div>
  );
}