"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "@/components/site/ResponsiveImage";
import type { MediaInfo } from "@/lib/types";

export function LightboxImage({ media, alt, sizes, className }: {
  media: MediaInfo;
  alt?: string;
  sizes: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    dialog.current?.close();
    setOpen(false);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [open]);

  return (
    <>
      <button ref={opener} type="button" className="image-lightbox-trigger" aria-label={`Agrandir : ${alt ?? media.alt}`} onClick={(event) => {
        opener.current = event.currentTarget;
        setOpen(true);
      }}>
        <ResponsiveImage media={media} sizes={sizes} priority className={className} />
      </button>
      {open ? (
        <dialog ref={dialog} className="project-lightbox image-lightbox" aria-label={alt ?? media.alt} onCancel={(event) => {
          event.preventDefault();
          close();
        }} onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
          <div className="project-lightbox-layout">
            <header>
              <p>{alt ?? media.alt}</p>
              <button type="button" onClick={close} autoFocus>Fermer ✕</button>
            </header>
            <div className="project-lightbox-image">
              <ResponsiveImage media={media} sizes="(min-width: 1024px) 75vw, 100vw" className="h-full w-full object-contain" priority />
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
