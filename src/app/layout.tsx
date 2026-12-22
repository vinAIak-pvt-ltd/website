import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Site } from "@/components/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const DESCRIPTION =
  "AI assistants that keep up with your website as it changes, AI mentors for students, and AI software built around what you need.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vinaiak.com"),
  title: {
    default: "Vinaiak AI · Solutions for enterprises",
    template: "%s · Vinaiak AI",
  },
  description: DESCRIPTION,
  openGraph: {
    siteName: "Vinaiak AI",
    title: "Vinaiak AI · Solutions for enterprises",
    description: DESCRIPTION,
    url: "/",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <Site>{children}</Site>
        {/* The demo org's chatbot, for the portal's tutorial. */}
        <script src="https://chatbot.vinaiak.com/public/demo/link.js" async />
      </body>
    </html>
  );
}
