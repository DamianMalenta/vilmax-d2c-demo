"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

interface UseInViewVideoOptions {
  threshold?: number;
  rootMargin?: string;
}

interface UseInViewVideoResult {
  containerRef: (node: Element | null) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  inView: boolean;
  shouldLoad: boolean;
  isPlaying: boolean;
  playBlocked: boolean;
}

/**
 * useInViewVideo — 4-gate Intersection Observer dla wideo 9:16.
 *
 * Gate 1: intersectionRatio >= threshold (domyślnie 0.1 — wideo 9:16 jest
 *         wyższe niż ekran mobile, threshold 0.5 nigdy nie triggeruje)
 * Gate 2: document.visibilityState === 'visible' (ukryta karta = pauza)
 * Gate 3: !prefers-reduced-motion (a11y — szanuj preferencje użytkownika)
 * Gate 4: muted + playsInline (wymóg autoplay policy)
 *
 * Lazy src: shouldLoad = true dopiero gdy inView pierwszy raz (nie ładuj
 * wszystkich wideo na PDP naraz).
 *
 * Fallback: jeśli play() odrzucone (NotAllowedError) → playBlocked = true,
 * komponent pokazuje poster image.
 */
export function useInViewVideo({
  threshold = 0.1,
  rootMargin = "0px",
}: UseInViewVideoOptions = {}): UseInViewVideoResult {
  const { ref: containerRef, inView } = useInView({
    threshold,
    rootMargin,
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);

  // shouldLoad — true po pierwszym wejściu w viewport (lazy src)
  useEffect(() => {
    if (inView) setShouldLoad(true);
  }, [inView]);

  // Gate 2 + 3: visibility + reduced-motion
  useEffect(() => {
    if (!shouldLoad) return;

    const video = videoRef.current;
    if (!video) return;
    // Capture in const so TS narrows inside nested closures
    const v = video;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const handleVisibility = () => {
      if (document.visibilityState !== "visible") {
        v.pause();
        setIsPlaying(false);
        return;
      }
      tryPlay();
    };

    async function tryPlay() {
      if (prefersReducedMotion) {
        v.pause();
        setIsPlaying(false);
        return;
      }
      if (!inView) {
        v.pause();
        v.currentTime = 0;
        setIsPlaying(false);
        return;
      }
      try {
        await v.play();
        setIsPlaying(true);
        setPlayBlocked(false);
      } catch (err) {
        const name = (err as DOMException)?.name;
        if (name === "NotAllowedError" || name === "AbortError") {
          setPlayBlocked(true);
          setIsPlaying(false);
        }
      }
    }

    // Gate 1: intersection zmiana
    if (inView) {
      tryPlay();
    } else {
      v.pause();
      v.currentTime = 0;
      setIsPlaying(false);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [inView, shouldLoad]);

  return {
    containerRef,
    videoRef,
    inView,
    shouldLoad,
    isPlaying,
    playBlocked,
  };
}
