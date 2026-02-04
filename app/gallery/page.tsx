"use client";

import { useMemo } from "react";
import designs from "@/data/designs.json";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Award,
  Calendar,
  ChevronRight,
  Filter,
  Globe,
  Layers,
  Palette,
  SlidersHorizontal,
  Tag,
  X,
} from "lucide-react";

type Design = {
  slug: string;
  sitename: string;
  designer: string;
  rating: number;
  year: number;
  image: string;
  tags: string[];
};

const categories = [
  "UI",
  "SaaS",
  "Portfolio",
  "Landing",
  "Branding",
  "Animation",
  "Ecommerce",
  "Studio",
];

const awards = ["Honorable", "Mobile", "Site of the Day"];
const dummyCountries = ["United States", "United Kingdom", "France", "Japan", "Canada"];
const dummyColors = ["#0f172a", "#6366f1", "#14b8a6", "#f97316", "#ef4444"];

const normalize = (value: string) =>
  value.toLowerCase().replace(/[\s_]+/g, "-").trim();

export default function GalleryPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const searchQuery =
    searchParams.get("q")?.trim() ??
    searchParams.get("search")?.trim() ??
    "";
  const legacyCategory = searchParams.get("category")?.trim() ?? "";
  const selectedCategories = searchParams.get("categories")?.trim() ?? "";
  const selectedTags = searchParams.get("tags")?.trim() ?? "";
  const ratingMinParam = searchParams.get("ratingMin")?.trim() ?? "";
  const ratingMaxParam = searchParams.get("ratingMax")?.trim() ?? "";
  const legacyRating = searchParams.get("rating")?.trim() ?? "";
  const yearMinParam = searchParams.get("yearMin")?.trim() ?? "";
  const yearMaxParam = searchParams.get("yearMax")?.trim() ?? "";
  const legacyYear = searchParams.get("year")?.trim() ?? "";

  const years = useMemo(() => {
    const values = Array.from(
      new Set(designs.map((item) => item.year))
    ).sort((a, b) => a - b);
    return values.map((year) => ({ label: year.toString(), value: year.toString() }));
  }, []);

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    designs.forEach((item) => item.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort((a, b) => a.localeCompare(b));
  }, []);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const parseList = (value: string) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const categoryList = Array.from(
    new Set([legacyCategory, ...parseList(selectedCategories)].filter(Boolean))
  );
  const tagList = parseList(selectedTags);

  const ratingMin = Number(ratingMinParam || legacyRating || 0);
  const ratingMax = Number(ratingMaxParam || 10);
  const yearMin = Number(yearMinParam || legacyYear || (years[0]?.value ?? 0));
  const yearMax = Number(
    yearMaxParam || legacyYear || (years[years.length - 1]?.value ?? 0)
  );

  const toggleListParam = (key: string, value: string, current: string[]) => {
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    updateParams({ [key]: next.length ? next.join(",") : undefined, category: undefined });
  };

  const resetFilters = () => {
    updateParams({
      q: undefined,
      search: undefined,
      category: undefined,
      categories: undefined,
      tags: undefined,
      rating: undefined,
      ratingMin: undefined,
      ratingMax: undefined,
      year: undefined,
      yearMin: undefined,
      yearMax: undefined,
    });
  };

  const filteredDesigns = useMemo(() => {
    const query = searchQuery.toLowerCase();
    const categoryNorms = categoryList.map(normalize);
    const tagNorms = tagList.map(normalize);

    return designs.filter((item: Design) => {
      const matchesSearch = query
        ? [item.sitename, item.designer, item.slug, ...item.tags]
            .join(" ")
            .toLowerCase()
            .includes(query)
        : true;

      const matchesCategory = categoryNorms.length
        ? item.tags.some((tag) => categoryNorms.includes(normalize(tag)))
        : true;

      const matchesTags = tagNorms.length
        ? item.tags.some((tag) => tagNorms.includes(normalize(tag)))
        : true;

      const matchesRating =
        !Number.isNaN(ratingMin) && !Number.isNaN(ratingMax)
          ? item.rating >= ratingMin && item.rating <= ratingMax
          : true;

      const matchesYear =
        !Number.isNaN(yearMin) && !Number.isNaN(yearMax)
          ? item.year >= yearMin && item.year <= yearMax
          : true;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesTags &&
        matchesRating &&
        matchesYear
      );
    });
  }, [
    searchQuery,
    categoryList,
    tagList,
    ratingMin,
    ratingMax,
    yearMin,
    yearMax,
  ]);

  const defaultYearMin = years[0]?.value ? Number(years[0].value) : yearMin;
  const defaultYearMax = years[years.length - 1]?.value
    ? Number(years[years.length - 1].value)
    : yearMax;

  const hasActiveFilters =
    Boolean(searchQuery) ||
    categoryList.length > 0 ||
    tagList.length > 0 ||
    ratingMin > 0 ||
    ratingMax < 10 ||
    yearMin !== defaultYearMin ||
    yearMax !== defaultYearMax;

  const filterPanelContent = (
    <div className="flex flex-col gap-6">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Categories
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              size="sm"
              variant={categoryList.includes(category) ? "secondary" : "outline"}
              className={
                categoryList.includes(category)
                  ? "border-indigo-300/60 bg-indigo-50 text-indigo-700 dark:border-indigo-500/60 dark:bg-indigo-500/10 dark:text-indigo-200"
                  : "border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }
              onClick={() => toggleListParam("categories", category, categoryList)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Rating
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
            <span>Min {ratingMin.toFixed(1)}</span>
            <span>Max {ratingMax.toFixed(1)}</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={ratingMin}
              onChange={(event) => {
                const nextMin = Math.min(Number(event.target.value), ratingMax);
                updateParams({ ratingMin: nextMin.toString(), rating: undefined });
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 dark:bg-zinc-800"
            />
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={ratingMax}
              onChange={(event) => {
                const nextMax = Math.max(Number(event.target.value), ratingMin);
                updateParams({ ratingMax: nextMax.toString(), rating: undefined });
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 dark:bg-zinc-800"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Year
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="justify-between border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                From {yearMin}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white">
              {years.map((year) => (
                <DropdownMenuItem
                  key={year.value}
                  onClick={() => {
                    const nextMin = Number(year.value);
                    updateParams({
                      yearMin: nextMin.toString(),
                      yearMax: Math.max(nextMin, yearMax).toString(),
                      year: undefined,
                    });
                  }}
                  className="cursor-pointer"
                >
                  {year.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="justify-between border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                To {yearMax}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white">
              {years.map((year) => (
                <DropdownMenuItem
                  key={year.value}
                  onClick={() => {
                    const nextMax = Number(year.value);
                    updateParams({
                      yearMax: nextMax.toString(),
                      yearMin: Math.min(yearMin, nextMax).toString(),
                      year: undefined,
                    });
                  }}
                  className="cursor-pointer"
                >
                  {year.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Tags
        </p>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              variant={tagList.includes(tag) ? "secondary" : "outline"}
              className={
                tagList.includes(tag)
                  ? "border-indigo-300/60 bg-indigo-50 text-indigo-700 dark:border-indigo-500/60 dark:bg-indigo-500/10 dark:text-indigo-200"
                  : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }
              onClick={() => toggleListParam("tags", tag, tagList)}
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Color
          </p>
          <div className="flex flex-wrap gap-2">
            {dummyColors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Select color ${color}`}
                className="h-6 w-6 rounded-full border border-white/70 shadow-sm ring-offset-2 transition hover:scale-105 dark:border-zinc-900"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Country
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                Any country
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white">
              {dummyCountries.map((country) => (
                <DropdownMenuItem key={country} className="cursor-pointer">
                  {country}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Awards
          </p>
          <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            {awards.map((award) => (
              <label key={award} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus-visible:ring-indigo-500"
                />
                {award}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-6 pt-20 pb-12">
      <div className="max-w-7xl mx-auto">

        <div className="sticky top-16 z-40 -mx-6 mb-8 px-6">
          <div className="relative">
            <div className="group hidden lg:block">
              <div className="flex h-12 w-20 items-center justify-center gap-2 rounded-xl border border-zinc-200/70 bg-white/75 text-zinc-600 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-indigo-300/70 hover:shadow-lg dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-300">
                <Filter className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
              </div>

              <div className="pointer-events-none absolute left-0 top-0 w-full scale-95 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:scale-100 group-focus-within:opacity-100">
                <div className="rounded-2xl border border-zinc-200/70 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
                        Filters
                      </span>
                      {hasActiveFilters && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                          onClick={resetFilters}
                        >
                          Clear Filters
                        </Button>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      onClick={(event) => (event.currentTarget as HTMLButtonElement).blur()}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Collapse filters</span>
                    </Button>
                  </div>
                  <div className="mt-6">{filterPanelContent}</div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-white/70 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/50" title="Category">
                  <Layers className="h-3.5 w-3.5" />
                  Category
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-white/70 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/50" title="Rating">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Rating
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-white/70 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/50" title="Year">
                  <Calendar className="h-3.5 w-3.5" />
                  Year
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/70 bg-white/70 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900/50" title="Tags">
                  <Tag className="h-3.5 w-3.5" />
                  Tags
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200/70 bg-white/75 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/60 lg:hidden">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
                <Filter className="h-4 w-4" />
                Filters
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    Open filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto bg-white text-zinc-900 dark:bg-zinc-950 dark:text-white">
                  <SheetHeader className="text-left">
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>Refine the gallery collection.</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6">{filterPanelContent}</div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap gap-2">
              {searchQuery && (
                <Button
                  size="sm"
                  variant="outline"
                  className="border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  onClick={() => updateParams({ q: undefined, search: undefined })}
                >
                  Search: {searchQuery} ×
                </Button>
              )}
              {categoryList.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant="outline"
                  className="border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  onClick={() => toggleListParam("categories", category, categoryList)}
                >
                  {category} ×
                </Button>
              ))}
              {tagList.map((tag) => (
                <Button
                  key={tag}
                  size="sm"
                  variant="outline"
                  className="border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  onClick={() => toggleListParam("tags", tag, tagList)}
                >
                  {tag} ×
                </Button>
              ))}
              {(ratingMin > 0 || ratingMax < 10) && (
                <Button
                  size="sm"
                  variant="outline"
                  className="border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  onClick={() => updateParams({ ratingMin: undefined, ratingMax: undefined, rating: undefined })}
                >
                  Rating {ratingMin.toFixed(1)}–{ratingMax.toFixed(1)} ×
                </Button>
              )}
              {(yearMin !== defaultYearMin || yearMax !== defaultYearMax) && (
                <Button
                  size="sm"
                  variant="outline"
                  className="border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  onClick={() => updateParams({ yearMin: undefined, yearMax: undefined, year: undefined })}
                >
                  Year {yearMin}–{yearMax} ×
                </Button>
              )}
            </div>
          )}
        </div>
        
        {/* Header */}
        <div className="mb-10">
            
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Curated Collection
          </h1>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Explore high-quality web experiences curated for design excellence.
          </p>
        </div>

        <div className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
          Showing {filteredDesigns.length} of {designs.length} designs
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filteredDesigns.map((item: Design) => (
            <Link key={item.slug} href={`/gallery/${item.slug}`} className="block">
              <Card className="group overflow-hidden bg-white border-zinc-200/70 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 dark:bg-zinc-900 dark:border-zinc-800">
                {/* Thumbnail */}
                <div className="relative w-full h-[220px] overflow-hidden bg-zinc-100 rounded-md dark:bg-zinc-800">
                  <Image
                    src={item.image}
                    alt={item.sitename}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-300 "
                  />
                </div>

                {/* Info */}
                <CardContent className="p-4 space-y-1">
                  <h3 className="font-semibold text-lg truncate">
                    {item.sitename}
                  </h3>

                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {item.designer}
                  </p>

                  <div className="flex items-center justify-between text-sm pt-2">
                    <span className="text-zinc-500">{item.year}</span>

                    <span className="text-yellow-400 font-medium">
                      ★ {item.rating}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}

          {filteredDesigns.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-zinc-200/70 bg-white/80 p-10 text-center text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
              No designs match your filters. Try adjusting the filters or reset.
            </div>
          )}

        </div>

      </div>
    </main>
  );
}
