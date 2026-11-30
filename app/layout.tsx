import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepthika Thota | Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of Deepthika Thota, Computer Science Engineering student at SRMIST, showcasing software engineering, full-stack development, backend systems, AI integration, and machine learning projects.",
  keywords: [
    "Deepthika Thota",
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Engineer",
    "AI and Machine Learning",
    "SRM Institute of Science and Technology",
  ],
  openGraph: {
    title: "Deepthika Thota | Software Engineer & Full-Stack Developer",
    description:
      "Building intelligent systems and engineering practical software solutions.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d12",
  colorScheme: "dark",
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
