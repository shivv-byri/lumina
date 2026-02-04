import { Suspense } from "react";
import GalleryClient from "./GalleryClient";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-10">Loading gallery...</div>}>
      <GalleryClient />
    </Suspense>
  );
}
