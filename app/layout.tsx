import type { Metadata } from "next";
import { Anta } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/theme-provider";
import ThemeToggle from "./components/theme-toggle";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IMPEX | Healthcare Management",
  description: "Modern hospital and patient management platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} min-h-screen bg-background text-foreground font-sans`}
      >
        <ThemeProvider>
          {children}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
