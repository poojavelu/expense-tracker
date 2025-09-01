import type { Metadata } from "next";
import { GeistSans } from "next/font/google";
import "./globals.css";
import RelayProvider from "@/components/RelayProvider";

const geistSans = GeistSans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "Track your daily income and expenses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        <RelayProvider>
          {children}
        </RelayProvider>
      </body>
    </html>
  );
}
