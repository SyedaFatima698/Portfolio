import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";

// Font configure 
const poppins = Poppins({
  subsets: ["latin"],               // sirf latin characters (fast load)
  weight: ["300", "400", "500", "600", "700", "800", "900"],  // light, regular, medium, semi-bold, bold
  variable: "--font-poppins",       // ← yeh CSS variable banayega
  display: "swap",                  // text flash na ho
});


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // agar src folder use kar rahi ho to uske paths bhi add
  ],
  theme: {
    extend: {
      fontFamily: {
        // Default sans-serif ko Poppins se replace
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        // Optional: agar heading ke liye bold version highlight karna ho
        heading: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export const metadata: Metadata = {
  title: "Fatima Portfolio Website",
  description: "Modern web development portfolio built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.className} antialiased`}
      >
        <Navbar />
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
