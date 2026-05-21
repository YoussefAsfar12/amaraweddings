"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { galleryImages } from "@/data/site";
import { cn } from "@/lib/utils";

type GalleryGridProps = {
  limit?: number;
};

export function GalleryGrid({ limit }: GalleryGridProps) {
  const images = typeof limit === "number" ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {images.map((image, index) => (
        <motion.figure
          key={`${image.src}-${index}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.62, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className={cn("group relative overflow-hidden rounded-lg bg-champagne", image.span)}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-106"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-85 transition group-hover:opacity-70" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-ivory/88 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brown backdrop-blur">
            {image.category}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
