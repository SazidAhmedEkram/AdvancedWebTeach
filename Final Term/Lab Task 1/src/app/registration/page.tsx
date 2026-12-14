import Link from "next/link";
import { student } from "./data";

const rules = [
  "A course cannot be registered twice.",
  "Complete every prerequisite before taking a course.",
  "A course must have an available seat (maximum 40 students).",
  "Registered courses must total 17 credits or less.",
];

export default function HomePage() {
  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Welcome, {student.name}</h2>
      <p>Student ID: {student.id}</p>
      <p>
        <strong>Completed courses:</strong> {student.completed.join(", ")}
      </p>
      <h3>Registration rules</h3>
      <ol>
        {rules.map((rule) => (
          <li key={rule} style={{ marginBottom: 8 }}>
            {rule}
          </li>
        ))}
      </ol>
      <Link
        href="/registration/register"
        style={{
          display: "inline-block",
          marginTop: 12,
          padding: "10px 14px",
          background: "#174ea6",
          color: "white",
          textDecoration: "none",
          borderRadius: 4,
        }}
      >
        Start registration
      </Link>
    </section>
  );
}
