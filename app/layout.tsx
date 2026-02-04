import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ClientNavbar from "@/components/ClientNavbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina Gallery — Design Inspiration Platform",
  description:
    "Discover curated web design inspiration with pixel-perfect layouts, elegant typography, and modern UI patterns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        <ClientNavbar />
        {children}

       {/* <div className="bg-red-500 text-white p-4">
        TEST BOX
        //</div> */}


      </body>

    </html>
  );
}
