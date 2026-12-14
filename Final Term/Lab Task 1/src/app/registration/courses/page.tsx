import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

const cellStyle = {
  border: "1px solid #ddd",
  padding: 10,
  textAlign: "left" as const,
};

export default function CoursesPage() {
  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Offered courses</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={cellStyle}>Code</th>
              <th style={cellStyle}>Course</th>
              <th style={cellStyle}>Credits</th>
              <th style={cellStyle}>Prerequisite</th>
              <th style={cellStyle}>Seats</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => (
              <tr key={course.code}>
                <td style={cellStyle}>
                  <Link
                    href={`/registration/courses/${course.code.replace(" ", "-")}`}
                    style={{ color: "#174ea6" }}
                  >
                    {course.code}
                  </Link>
                </td>
                <td style={cellStyle}>{course.name}</td>
                <td style={cellStyle}>{course.credits}</td>
                <td style={cellStyle}>
                  {course.prereq.length ? course.prereq.join(", ") : "None"}
                </td>
                <td style={cellStyle}>
                  {course.enrolled === MAX_SEATS
                    ? `FULL (${course.enrolled} / ${MAX_SEATS})`
                    : `${course.enrolled} / ${MAX_SEATS} · ${MAX_SEATS - course.enrolled} seats left`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
