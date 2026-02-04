import path from "path";
import { existsSync } from "fs";
import designs from "@/data/designs.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/testimonials";
import LightboxImage from "@/components/LightboxImage";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

type Design = {
  slug: string;
  sitename: string;
  designer: string;
  rating: number;
  year: number;
  image: string;
  link: string;
  tags: string[];
  gallery?: string[];
};

export default async function DesignDetailPage({ params }: Props) {
  const { slug } = await params;
  const design = designs.find((item: Design) => item.slug === slug);

  if (!design) {
    notFound();
  }

  const resolveExistingImages = (sources: string[]) => {
    const publicDir = path.join(process.cwd(), "public");
    return sources.filter((src) => {
      const normalized = src.replace(/^\//, "");
      return existsSync(path.join(publicDir, normalized));
    });
  };

  const candidateImages = [
    `/thumbnails/${ slug}.jpg`,
    `/thumbnails/${ slug}-1.jpg`,
    `/thumbnails/${ slug}-2.jpg`,
    `/thumbnails/${ slug}-3.jpg`,
  ];

  const availableImages = resolveExistingImages(candidateImages);
  const fallbackImages = resolveExistingImages(design.gallery ?? []);
  const galleryImages = availableImages.length ? availableImages : fallbackImages;
  const mainImage = galleryImages[0] ?? design.image;
  const previewImages = galleryImages.slice(1);

  const hashSlug = (value: string) => {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash * 31 + value.charCodeAt(i)) % 1000000007;
    }
    return hash;
  };

  const shuffledTestimonials = [...testimonials];
  let seed = hashSlug(slug);
  for (let i = shuffledTestimonials.length - 1; i > 0; i -= 1) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = seed % (i + 1);
    [shuffledTestimonials[i], shuffledTestimonials[j]] = [
      shuffledTestimonials[j],
      shuffledTestimonials[i],
    ];
  }

  const selectedTestimonials = shuffledTestimonials.slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-6 pt-24 pb-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/gallery"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← Back to Gallery
        </Link>

        <div className="space-y-8">
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {design.sitename}
              </h1>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                Designed by{" "}
                <Link
                  href={`/gallery?q=${encodeURIComponent(design.designer)}`}
                  className="font-medium text-zinc-900 transition hover:underline dark:text-white"
                >
                  {design.designer}
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="rounded-full px-4 py-1 text-xs">
                ★ {design.rating}
              </Badge>
              <Badge variant="outline" className="rounded-full px-4 py-1 text-xs">
                {design.year}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {design.tags.map((tag: string) => (
                <Badge key={tag} variant="outline" className="rounded-full text-[10px] uppercase">
                  {tag}
                </Badge>
              ))}
            </div>

            <Button asChild size="lg" variant="outline">
              <a href={design.link} target="_blank"  rel="noopener noreferrer">
                Visit Website
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-zinc-100 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative h-[60vh] max-h-[70vh] w-full">
              <LightboxImage
                src={mainImage}
                alt={design.sitename}
                sizes="100vw"
                priority
                className="h-full"
                imageClassName="object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Gallery</h2>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {previewImages.length} preview{previewImages.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {previewImages.map((img: string, index: number) => (
              <div
                key={img}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="relative aspect-[4/3] w-full">
                  <LightboxImage
                    src={img}
                    alt={`${design.sitename} preview ${index + 1}`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-full"
                    imageClassName="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            ))}

            {previewImages.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-zinc-200/70 bg-white/80 p-10 text-center text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
                No additional previews available for this case study.
              </div>
            )}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Testimonials</h2>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Verified reviews
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {selectedTestimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="border-zinc-200/70 bg-white/80 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                      {testimonial.role}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    “{testimonial.comment}”
                  </p>
                  <div className="mt-auto flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Rating</span>
                    <span className="text-yellow-500">
                      {"★".repeat(testimonial.rating)}
                      <span className="text-zinc-300 dark:text-zinc-600">
                        {"★".repeat(5 - testimonial.rating)}
                      </span>
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
