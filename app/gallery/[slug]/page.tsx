import designs from "@/data/designs.json";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
  };
};

export default function DesignDetailPage({ params }: Props) {
  const design = designs.find(
    (item: any) => item.slug === params.slug
  );

  if (!design) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">

        {/* Back */}
        <Link
          href="/gallery"
          className="text-sm text-gray-400 hover:text-white mb-6 inline-block"
        >
          ← Back to Gallery
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            {design.sitename}
          </h1>

          <p className="text-gray-400">
            Designed by {design.designer}
          </p>
        </div>

        {/* Main Image */}
        <div className="w-full h-[400px] overflow-hidden rounded-xl mb-8 bg-zinc-800">
          <img
            src={design.image}
            alt={design.sitename}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-4 items-center mb-8">

          {/* Rating */}
          <span className="px-3 py-1 rounded-full bg-zinc-800 text-yellow-400 text-sm">
            ★ {design.rating}
          </span>

          {/* Year */}
          <span className="px-3 py-1 rounded-full bg-zinc-800 text-sm text-gray-300">
            {design.year}
          </span>

          {/* Tags */}
          {design.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-zinc-900 text-sm text-gray-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Visit Button */}
        <a
          href={design.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mb-12 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition"
        >
          Visit Website →
        </a>

        {/* Gallery */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">
            Gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {design.gallery.map((img: string, index: number) => (
              <div
                key={index}
                className="w-full h-[250px] overflow-hidden rounded-lg bg-zinc-800"
              >
                <img
                  src={img}
                  alt={`${design.sitename} preview ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
