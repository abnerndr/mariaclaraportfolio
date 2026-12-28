'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { MediaItem } from '@/data/portfolio';

/**
 * Montado só enquanto está aberto, então fechar também interrompe o vídeo.
 * Esc, foco preso e retorno do foco ao cartão vêm do <dialog> nativo.
 */
export function Lightbox({ item, onClose }: { item: MediaItem; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  // Maior tamanho que cabe na tela sem cortar, descontando a barra do título.
  const ratio = item.width / item.height;
  const fit = {
    width: `min(100vw - 2rem, (100dvh - var(--bar) - 1.5rem) * ${ratio})`,
    aspectRatio: ratio,
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={item.title}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white [--bar:5rem] sm:[--bar:4rem]"
    >
      <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="flex h-(--bar) shrink-0 items-center justify-between gap-4 px-4">
          <div className="min-w-0">
            <p className="truncate font-semibold">{item.title}</p>
            {item.description && <p className="line-clamp-2 text-sm text-white/80 sm:line-clamp-1">{item.description}</p>}
          </div>
          <button
            type="button"
            onClick={close}
            className="cursor-pointer px-4 py-2.5 font-semibold transition-colors hover:bg-white hover:text-ink"
          >
            Fechar
          </button>
        </div>
        <div
          className="grid min-h-0 flex-1 place-items-center pb-6"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          {item.type === 'video' ? (
            <video src={item.src} poster={item.poster} aria-label={item.alt} controls autoPlay playsInline style={fit} />
          ) : (
            <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="100vw" style={fit} />
          )}
        </div>
      </div>
    </dialog>
  );
}
