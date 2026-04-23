'use client';

import { CldImage } from 'next-cloudinary';

interface PropertyImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export function PropertyImage({ src, alt, width = 800, height = 600, className }: PropertyImageProps) {
  return (
    <CldImage
      width={width}
      height={height}
      src={src}
      alt={alt}
      crop="fill"
      gravity="auto"
      className={className}
      loading="lazy"
    />
  );
}
