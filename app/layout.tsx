import type { Metadata } from "next";
import Link from "next/link";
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

        <footer className="border-t border-zinc-200/70 bg-white/80 text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:text-zinc-300">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-3">
                <p className="text-sm font-semibold tracking-[0.4em] text-zinc-900 dark:text-white">
                  LUMINA
                </p>
                <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
                  A curated gallery of modern web design inspiration and digital craft.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    Explore
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link href="/gallery" className="transition hover:text-zinc-900 dark:hover:text-white">
                        Gallery
                      </Link>
                    </li>
                    <li>
                      <Link href="/submit" className="transition hover:text-zinc-900 dark:hover:text-white">
                        Submit
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    Studio
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link href="/pricing" className="transition hover:text-zinc-900 dark:hover:text-white">
                        Get Pro
                      </Link>
                    </li>
                    <li>
                      <a
                        href="https://github.com/shivv-byri/lumina"
                        target="_blank"
                        rel="noreferrer"
                        className="transition hover:text-zinc-900 dark:hover:text-white"
                      >
                        GitHub
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 Lumina Gallery. All rights reserved.</p>
              <p>Designed to celebrate digital craft.</p>
            </div>
          </div>
        </footer>

       {/* <div className="bg-red-500 text-white p-4">
        TEST BOX
        //</div> */}


      </body>

    </html>
  );
}
