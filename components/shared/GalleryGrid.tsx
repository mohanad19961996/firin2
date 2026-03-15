'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageIcon, ZoomIn } from 'lucide-react';
import { RevealOnScroll } from '@/components/shared/RevealOnScroll';
import { ImageLightbox } from '@/components/shared/ImageLightbox';

interface GalleryGridProps {
  images: string[];
  title: string;
  emptyCount?: number;
}

export function GalleryGrid({ images, title, emptyCount = 3 }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasImages = images.length > 0;
  const displayItems = hasImages ? images : Array.from({ length: emptyCount }, () => null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayItems.map((img, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div
              className={`card-premium overflow-hidden aspect-[4/3] group transition-all duration-300 hover:-translate-y-1${
                img ? ' cursor-zoom-in' : ''
              }`}
              onClick={img ? () => setLightboxIndex(i) : undefined}
            >
              {img ? (
                <div className="relative w-full h-full img-zoom">
                  <Image
                    src={img}
                    alt={`${title} - ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay with zoom icon */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <ZoomIn size={24} className="text-white" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-electric-900/20 to-electric-950/30 flex items-center justify-center">
                  <ImageIcon size={40} className="text-electric-500/20" />
                </div>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {lightboxIndex !== null && hasImages && (
        <ImageLightbox
          images={images}
          initialIndex={lightboxIndex}
          alt={title}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
