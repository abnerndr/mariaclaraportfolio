'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { MediaItem } from '@/data/portfolio';
import { Lightbox } from './Lightbox';

export function MediaCard({ item, sizes }: { item: MediaItem; sizes: string }) {
  const [open, setOpen] = useState(false);
  const isVideo = item.type === 'video';

  return (
    <>
      <button
        type="button"
        data-media={item.id}
        onClick={() => setOpen(true)}
        aria-label={`${isVideo ? 'Assistir' : 'Ampliar'}: ${item.title}`}
        className="group relative block w-full cursor-pointer bg-ink"
      >
        <Image
          src={isVideo ? item.poster! : item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={sizes}
          className="block h-auto w-full transition-opacity duration-200 group-hover:opacity-85"
        />
        {isVideo && (
          <span className="absolute bottom-1.5 left-1.5 grid size-8 place-items-center rounded-full bg-pink text-white lg:bottom-3 lg:left-3 lg:size-12">
            <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5 lg:size-5" fill="currentColor" aria-hidden="true">
              <path d="M6 4v16l14-8z" />
            </svg>
          </span>
        )}
      </button>
      {open && <Lightbox item={item} onClose={() => setOpen(false)} />}
    </>
  );
}
