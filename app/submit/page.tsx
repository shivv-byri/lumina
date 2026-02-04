"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const categories = [
  "UI",
  "Portfolio",
  "Landing Pages",
  "SaaS",
  "Animation",
  "Branding",
  "Ecommerce",
  "Studio",
];

type FormState = {
  title: string;
  designer: string;
  website: string;
  description: string;
  categories: string[];
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldClass =
  "border-input h-10 w-full rounded-md border bg-transparent px-3 py-2 text-sm text-zinc-900 shadow-xs transition-[color,box-shadow] placeholder:text-zinc-400 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] dark:text-white dark:placeholder:text-zinc-500";

export default function SubmitPage() {
  const [formState, setFormState] = React.useState<FormState>({
    title: "",
    designer: "",
    website: "",
    description: "",
    categories: [],
  });
  const [errors, setErrors] = React.useState<FormErrors>({});

  const updateField = (key: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  const toggleCategory = (category: string) => {
    setFormState((prev) => {
      const exists = prev.categories.includes(category);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((item) => item !== category)
          : [...prev.categories, category],
      };
    });
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!formState.title.trim()) {
      nextErrors.title = "Design title is required.";
    }

    if (!formState.designer.trim()) {
      nextErrors.designer = "Designer name is required.";
    }

    if (!formState.website.trim()) {
      nextErrors.website = "Website URL is required.";
    } else if (!/^https?:\/\//i.test(formState.website.trim())) {
      nextErrors.website = "Enter a valid URL starting with http:// or https://";
    }

    if (!formState.description.trim()) {
      nextErrors.description = "Description is required.";
    }

    if (formState.categories.length === 0) {
      nextErrors.categories = "Select at least one category.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    console.log("Submission", formState);
  };

  return (
    <main className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-6">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center py-16">
        <Card className="border-zinc-200/70 bg-white/80 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <CardHeader className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              Submit a design
            </p>
            <CardTitle className="text-2xl">Share your latest work</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    Design title
                  </label>
                  <Input
                    value={formState.title}
                    onChange={(event) => updateField("title", event.target.value)}
                    placeholder="Lumen Studio Landing"
                    aria-invalid={Boolean(errors.title)}
                  />
                  {errors.title && (
                    <p className="text-xs text-red-500">{errors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                    Designer name
                  </label>
                  <Input
                    value={formState.designer}
                    onChange={(event) => updateField("designer", event.target.value)}
                    placeholder="Studio Lumina"
                    aria-invalid={Boolean(errors.designer)}
                  />
                  {errors.designer && (
                    <p className="text-xs text-red-500">{errors.designer}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                  Website URL
                </label>
                <Input
                  value={formState.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  placeholder="https://yourstudio.com"
                  aria-invalid={Boolean(errors.website)}
                />
                {errors.website && (
                  <p className="text-xs text-red-500">{errors.website}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                  Categories
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border border-zinc-200/70 bg-white/70 px-3 py-2 text-sm text-zinc-700 transition hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300 dark:hover:border-zinc-700",
                        formState.categories.includes(category) &&
                          "border-indigo-400/60 bg-indigo-50/60 text-indigo-700 dark:border-indigo-500/60 dark:bg-indigo-500/10 dark:text-indigo-200"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={formState.categories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus-visible:ring-indigo-500"
                      />
                      {category}
                    </label>
                  ))}
                </div>
                {errors.categories && (
                  <p className="text-xs text-red-500">{errors.categories}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                  Description
                </label>
                <textarea
                  value={formState.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  placeholder="Tell us about the design intent, layout, and highlights."
                  rows={5}
                  className={cn(fieldClass, "min-h-[140px] resize-none")}
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                  <p className="text-xs text-red-500">{errors.description}</p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full">
                Submit for review
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
