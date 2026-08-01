import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CompareProvider } from "./Components/Compare/CompareContext";
import { CompareBar } from "./Components/Compare/CompareBar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "K&T AutoMotive — New Cars, Old Cars, Insurance & Finance",
  description:
    "Explore every brand K&T AutoMotive deals in — browse models, specifications, features and pricing across Tata, Toyota, Mahindra, Hyundai, Kia and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CompareProvider>
          {children}
          <CompareBar />
        </CompareProvider>
      </body>
    </html>
  );
}
