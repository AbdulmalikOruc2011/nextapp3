import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { PlannerStoreProvider } from "./components/PlannerStoreProvider";
import { ThemeProvider } from "./components/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "TravelGo — Travel & Trip Planner",
  description: "Explore destinations, manage favorites, and book guided trips",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans">
        <ThemeProvider>
          <PlannerStoreProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </PlannerStoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}