import designs from "@/data/designs.json";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

type Design = {
  slug: string;
  sitename: string;
  designer: string;
  rating: number;
  year: number;
  image: string;
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10">
            
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Curated Collection
          </h1>

          <p className="text-gray-400 max-w-2xl">
            Explore high-quality web experiences curated for design excellence.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {designs.map((item: Design) => (
            <Link key={item.slug} href={`/gallery/${item.slug}`}>

              <Card className="group overflow-hidden bg-zinc-900 border-zinc-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">

                {/* Thumbnail */}
                <div className="relative w-full h-[220px] overflow-hidden bg-zinc-800 rounded-md">

                  <Image
                    src={item.image}
                    alt={item.sitename}
                    fill
                    className="
                      object-cover
                      object-top
                      group-hover:scale-105
                      transition-transform
                      duration-300
                    "
                  />

                </div>

                {/* Info */}
                <CardContent className="p-4 space-y-1">

                  <h3 className="font-semibold text-lg truncate">
                    {item.sitename}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {item.designer}
                  </p>

                  <div className="flex items-center justify-between text-sm pt-2">

                    <span className="text-gray-500">
                      {item.year}
                    </span>

                    <span className="text-yellow-400 font-medium">
                      ★ {item.rating}
                    </span>

                  </div>

                </CardContent>

              </Card>

            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}
