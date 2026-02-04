"use client";

import * as React from "react";
import Image from "next/image";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type LightboxImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export default function LightboxImage({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className,
  imageClassName,
}: LightboxImageProps) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className={cn(
            "group relative block h-full w-full overflow-hidden focus:outline-none",
            className
          )}
          aria-label={`Open image: ${alt}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-cover object-center", imageClassName)}
          />
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 outline-none">
          <div className="relative h-[80vh] w-full overflow-hidden rounded-2xl bg-black">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <DialogPrimitive.Close className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-900 shadow-sm transition hover:bg-white">
            Close
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
