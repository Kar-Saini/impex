import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./components/theme-provider";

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
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
