"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const categories = [
  "UI",
  "Portfolio",
  "Landing Pages",
  "SaaS",
  "Animation",
  "Branding",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  /* Scroll detection */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = () => {
    const query = searchValue.trim();
    const params = new URLSearchParams();
    if (query) {
      params.set("q", query);
    }

    const url = params.toString() ? `/gallery?${params.toString()}` : "/gallery";
    router.push(url);
  };

  const handleCategoryClick = (category: string) => {
    const params = new URLSearchParams();
    params.set("categories", category);
    router.push(`/gallery?${params.toString()}`);
  };

  return (
    <nav
      className={`fixed top-0 z-50 h-16 w-full transition-colors duration-300
      ${
        scrolled
          ? "border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl"
          : "bg-zinc-950"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-[0.35em] text-white"
          onClick={(event) => {
            event.preventDefault();
            window.location.assign("/");
          }}
        >
          LUMINA
        </Link>

        {/* Desktop Center */}
        <div className="hidden items-center gap-4 lg:flex">

          {/* Explore */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="cursor-pointer text-white hover:bg-white/10"
              >
                Explore
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="
                w-72 rounded-xl p-4 shadow-xl
                bg-zinc-900/90
                border border-white/10
                text-white
              "
            >
              <DropdownMenuLabel className="text-zinc-400">
                Categories
              </DropdownMenuLabel>

              <DropdownMenuSeparator className="bg-white/10" />

              <div className="mt-3 grid grid-cols-2 gap-2">
                {categories.map((item) => (
                  <DropdownMenuItem key={item} className="p-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="
                        w-full justify-start rounded-full
                        cursor-pointer
                        bg-white/5 text-white
                        hover:bg-white/15
                      "
                      onClick={() => handleCategoryClick(item)}
                    >
                      {item}
                    </Button>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Search */}
          <Input
            placeholder="Search designs, studios, tags…"
            className="
              h-9 w-64 rounded-full
              bg-white/5 text-white
              placeholder:text-zinc-400
              border-white/10
              focus-visible:ring-indigo-500
            "
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSearchSubmit();
              }
            }}
          />
        </div>

        {/* Desktop Right */}
        <div className="hidden items-center gap-2 lg:flex">

          <Button
            variant="ghost"
            className="cursor-pointer text-white hover:bg-white/10"
            asChild
          >
            <Link href="/gallery">Gallery</Link>
          </Button>

          <Button
            variant="ghost"
            className="cursor-pointer text-white hover:bg-white/10"
            asChild
          >
            <Link href="/submit">Submit</Link>
          </Button>

          <Button
            className="cursor-pointer text-white hover:bg-white/10"
            asChild
          >
            <Link href="/pricing">Get Pro</Link>
          </Button>

          <Button
            variant="ghost"
            className="cursor-pointer text-white hover:bg-white/10"
            asChild
          >
            <Link href="/login">Login</Link>
          </Button>

          <Button
            variant="secondary"
            className="cursor-pointer cursor-pointer text-white hover:bg-white/10"
            asChild
          >
            <Link href="/signup">Signup</Link>
          </Button>

        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">

          <Sheet>

            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="cursor-pointer border-white/20 text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5">
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[300px] sm:w-[360px] bg-zinc-950 text-white"
            >

              <SheetHeader className="sr-only">
                <SheetTitle>Navigation</SheetTitle>
                <SheetDescription>
                  Main navigation menu
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-6">

                {/* Categories */}
                <div className="space-y-3">

                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    Explore
                  </p>

                  <div className="flex flex-col gap-2">
                    {categories.map((item) => (
                      <Button
                        key={item}
                        variant="secondary"
                        size="sm"
                        className="justify-start rounded-full cursor-pointer"
                        onClick={() => handleCategoryClick(item)}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>

                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">

                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/gallery">Gallery</Link>
                  </Button>

                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/submit">Submit</Link>
                  </Button>

                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/pricing">Get Pro</Link>
                  </Button>

                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/login">Login</Link>
                  </Button>

                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/signup">Signup</Link>
                  </Button>

                </div>

              </div>

            </SheetContent>
          </Sheet>
        </div>

      </div>
    </nav>
  );
}
