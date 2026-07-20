"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/api";

/**
 * next/image wrapper that never leaves a broken image on screen.
 * If the source fails to load (dead API URL, 404, hotlink block…),
 * it swaps to a neutral vene.zla placeholder instead of erroring.
 */
export function SafeImage({ src, alt, ...props }: ImageProps) {
  const initial = typeof src === "string" && src.length > 0 ? src : PLACEHOLDER_IMAGE;
  const [current, setCurrent] = useState<ImageProps["src"]>(initial);

  useEffect(() => {
    setCurrent(typeof src === "string" && src.length > 0 ? src : PLACEHOLDER_IMAGE);
  }, [src]);

  const isPlaceholder = current === PLACEHOLDER_IMAGE;

  return (
    <Image
      {...props}
      src={current}
      alt={alt}
      unoptimized={isPlaceholder || undefined}
      onError={() => setCurrent(PLACEHOLDER_IMAGE)}
    />
  );
}
