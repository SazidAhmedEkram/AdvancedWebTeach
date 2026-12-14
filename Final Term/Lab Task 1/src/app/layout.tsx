import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "Simple AIUB course registration system",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fff", fontFamily: "Arial, sans-serif" }}>{children}</body>
    </html>
  );
}
