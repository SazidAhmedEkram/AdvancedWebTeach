import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

type CourseDetailPageProps = {
  params: Promise<{ code: string }>;
};

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missingPrerequisite = course.prereq.find((item) => !student.completed.includes(item));

  return (
    <section>
      <h2 style={{ marginTop: 0 }}>{course.name}</h2>
      <p>
        <strong>Code:</strong> {course.code}
      </p>
      <p>
        <strong>Credits:</strong> {course.credits}
      </p>
      <p>
        <strong>Prerequisite:</strong>{" "}
        {course.prereq.length ? course.prereq.join(", ") : "None"}
      </p>
      <p>
        <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled === MAX_SEATS && "(FULL)"}
      </p>
      <p
        style={{ color: missingPrerequisite ? "#b42318" : "#16803c" }}
      >
        {missingPrerequisite ? `Not eligible: missing ${missingPrerequisite}` : "Eligible"}
      </p>
      <Link href="/registration/courses" style={{ color: "#174ea6" }}>
        Back to courses
      </Link>
    </section>
  );
}
