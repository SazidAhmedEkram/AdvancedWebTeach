"use client";

import { useState } from "react";
import {
  Course,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
} from "../data";

type Message = {
  text: string;
  success: boolean;
} | null;

type CourseRowProps = {
  course: Course;
  onTake: (courseCode: string) => void;
};

type RegisteredListProps = {
  courses: Course[];
  onDrop: (courseCode: string) => void;
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: 9,
  textAlign: "left" as const,
};

const buttonStyle = {
  padding: "5px 10px",
  cursor: "pointer",
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled === MAX_SEATS;
  const seatStatus = isFull
    ? "FULL"
    : `${MAX_SEATS - course.enrolled} seats left`;

  return (
    <tr>
      <td style={cellStyle}>{course.code}</td>
      <td style={cellStyle}>{course.name}</td>
      <td style={cellStyle}>{course.credits}</td>
      <td style={cellStyle}>
        {course.prereq.length ? course.prereq.join(", ") : "None"}
      </td>
      <td style={cellStyle}>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td style={cellStyle}>
        <span style={{ color: isFull ? "#b42318" : "#16803c" }}>
          {seatStatus}
        </span>
      </td>
      <td style={cellStyle}>
        <button onClick={() => onTake(course.code)} style={buttonStyle}>
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({ courses, onDrop }: RegisteredListProps) {
  if (courses.length === 0) {
    return <p>No courses registered yet.</p>;
  }

  return (
    <ul style={{ paddingLeft: 20 }}>
      {courses.map((course) => (
        <li key={course.code} style={{ marginBottom: 8 }}>
          {course.code} - {course.name} ({course.credits} cr) {" "}
          <button onClick={() => onDrop(course.code)} style={buttonStyle}>
            Drop
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registeredCourses, setRegisteredCourses] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registeredCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );
  const messageColor = message
    ? message.success
      ? "#16803c"
      : "#b42318"
    : "#222";

  function takeCourse(courseCode: string) {
    const course = courses.find((item) => item.code === courseCode);

    if (!course) {
      return;
    }

    // Rule 1: do not register the same course twice.
    const alreadyRegistered = registeredCourses.some(
      (item) => item.code === courseCode,
    );

    if (alreadyRegistered) {
      setMessage({
        text: `You have already taken ${course.name}.`,
        success: false,
      });
      return;
    }

    // Rule 2: every prerequisite must be completed.
    const missingPrerequisite = course.prereq.find(
      (prerequisite) => !student.completed.includes(prerequisite),
    );

    if (missingPrerequisite) {
      setMessage({
        text: `Cannot take ${course.name}. Prerequisite not completed: ${missingPrerequisite}.`,
        success: false,
      });
      return;
    }

    // Rule 3: the course must have an available seat.
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.name} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        success: false,
      });
      return;
    }

    // Rule 4: registered courses cannot exceed the credit limit.
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        success: false,
      });
      return;
    }

    setRegisteredCourses([...registeredCourses, course]);
    setCourses(
      courses.map((item) =>
        item.code === courseCode
          ? { ...item, enrolled: item.enrolled + 1 }
          : item,
      ),
    );
    setMessage({
      text: `${course.name} registered successfully.`,
      success: true,
    });
  }

  function dropCourse(courseCode: string) {
    const droppedCourse = registeredCourses.find(
      (item) => item.code === courseCode,
    );

    if (!droppedCourse) {
      return;
    }

    setRegisteredCourses(
      registeredCourses.filter((item) => item.code !== courseCode),
    );
    setCourses(
      courses.map((item) =>
        item.code === courseCode
          ? { ...item, enrolled: item.enrolled - 1 }
          : item,
      ),
    );
    setMessage({
      text: `${droppedCourse.name} dropped successfully.`,
      success: true,
    });
  }

  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Register for courses</h2>
      <p>
        Student: {student.name} ({student.id})
      </p>
      <p>
        <strong>
          Total credits: {totalCredits} / {MAX_CREDITS}
        </strong>
      </p>

      <div
        aria-live="polite"
        style={{
          minHeight: 24,
          margin: "14px 0",
          color: messageColor,
        }}
      >
        {message?.text}
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={cellStyle}>Code</th>
              <th style={cellStyle}>Course</th>
              <th style={cellStyle}>Credits</th>
              <th style={cellStyle}>Prerequisite</th>
              <th style={cellStyle}>Seats</th>
              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <CourseRow
                key={course.code}
                course={course}
                onTake={takeCourse}
              />
            ))}
          </tbody>
        </table>
      </div>

      <h3>Registered courses</h3>
      <RegisteredList courses={registeredCourses} onDrop={dropCourse} />
      <p>
        <strong>
          Total credits: {totalCredits} / {MAX_CREDITS}
        </strong>
      </p>
    </section>
  );
}
