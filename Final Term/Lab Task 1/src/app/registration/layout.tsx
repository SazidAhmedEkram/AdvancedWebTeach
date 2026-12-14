import Link from "next/link";

type RegistrationLayoutProps = {
  children: React.ReactNode;
};

export default function RegistrationLayout({
  children,
}: RegistrationLayoutProps) {
  return (
    <main
      style={{
        maxWidth: 960,
        margin: "32px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        color: "#222",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #ddd",
          paddingBottom: 16,
          marginBottom: 24,
        }}
      >
        <h1 style={{ margin: "0 0 14px", fontSize: 26 }}>
          AIUB Course Registration
        </h1>
        <nav style={{ display: "flex", gap: 18 }}>
          <Link href="/registration" style={{ color: "#174ea6" }}>
            Home
          </Link>
          <Link href="/registration/courses" style={{ color: "#174ea6" }}>
            Courses
          </Link>
          <Link
            href="/registration/courses/CSC-2106"
            style={{ color: "#174ea6" }}
          >
            Course detail
          </Link>
          <Link href="/registration/register" style={{ color: "#174ea6" }}>
            Register
          </Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
