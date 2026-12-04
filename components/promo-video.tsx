"use client";

import { useEffect, useRef, useState } from "react";

/** A promo video is a file of ours (`/videos/<id>/promo.mp4`); anything else is an embed URL. */
export const isVideoFile = (src: string) => /\.(mp4|webm)$/i.test(src);

/** promo.mp4 ships with promo.webm and poster.webp beside it (video/render-all.sh writes all three). */
export function promoSources(src: string) {
  const base = src.replace(/\.(mp4|webm)$/i, "");
  return {
    mp4: `${base}.mp4`,
    webm: `${base}.webm`,
    poster: `${src.slice(0, src.lastIndexOf("/") + 1)}poster.webp`,
  };
}

/**
 * Muted, looping promo that plays only while its project is open. Nothing downloads until then
 * (preload="none"), and with reduced motion it stays a still: the poster.
 */
export function PromoVideo({ src, title, active }: { src: string; title: string; active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const { mp4, webm, poster } = promoSources(src);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (!active) {
      node.pause();
      return;
    }
    node.muted = true; // React does not reflect `muted` to the attribute, and autoplay needs it
    node.play().catch(() => {
      // Blocked or interrupted: the poster stays, which is fine
    });
  }, [active, still]);

  if (still) {
    return (
      <img data-promo-poster src={poster} alt={`${title} video`} className="h-full w-full object-cover" />
    );
  }

  return (
    <video
      ref={video}
      data-promo
      aria-label={`${title} video`}
      poster={poster}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      className="h-full w-full object-cover"
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
