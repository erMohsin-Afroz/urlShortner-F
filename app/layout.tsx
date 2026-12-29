import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shortly — Short links. Big possibilities.",
  description: "Simple URL shortener backed by Go Fiber and Redis Cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#070c08] text-white antialiased selection:bg-[#84cc16]/30">
        {children}
      </body>
    </html>
  );
}