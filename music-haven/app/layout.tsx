import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Song Creation",
  description: "Turn your story into a personalized custom song.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}