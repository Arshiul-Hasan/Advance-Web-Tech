import Link from "next/link";
import type { ReactNode } from "react";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="reg">
      <nav className="nav">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      {children}
    </div>
  );
}