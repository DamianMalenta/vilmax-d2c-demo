"use client";

import Image from "next/image";
import { useInViewVideo } from "@/hooks/useInViewVideo";

interface VideoSource {
  src: string;
  type: string;
}

interface LazyVideoProps {
  /** Single URL (auto-detect type) or multiple sources for cross-browser support */
  src?: string;
  sources?: VideoSource[];
  poster?: string;
  alt?: string;
  className?: string;
  /** Aspect ratio 9:16 domyślnie (vertical reels) */
  aspect?: "9/16" | "16/9" | "1/1";
}

/**
 * LazyVideo — wideo 9:16 z lazy loading i Intersection Observer.
 * Atrybuty: muted, loop, playsInline, preload="metadata".
 * Pauzuje poza viewportem (oszczędność baterii).
 * Fallback: poster image gdy autoplay zablokowany.
 *
 * Multi-source: podaj `sources` z .webm + .mp4 dla cross-browser (iOS nie wspiera .webm).
 */
export function LazyVideo({
  src,
  sources,
  poster,
  alt = "",
  className = "",
  aspect = "9/16",
}: LazyVideoProps) {
  const { containerRef, videoRef, shouldLoad, playBlocked } = useInViewVideo({
    threshold: 0.1,
  });

  // Build sources array
  const videoSources = sources ?? (src ? [{ src, type: src.endsWith(".webm") ? "video/webm" : "video/mp4" }] : []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-charcoal ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {/* Poster image jako fallback */}
      {poster && (
        <Image
          src={poster}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-opacity duration-500 ${
            shouldLoad && !playBlocked ? "opacity-0" : "opacity-100"
          }`}
          priority={false}
        />
      )}

      {/* Wideo — src ustawiane dopiero gdy shouldLoad (lazy) */}
      {shouldLoad && !playBlocked && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          {videoSources.map((s, i) => (
            <source key={i} src={s.src} type={s.type} />
          ))}
        </video>
      )}

      {/* Subtelny indicator "wideo" */}
      <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-none bg-ink/60 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-paper backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-paper" />
        Reel
      </div>
    </div>
  );
}
