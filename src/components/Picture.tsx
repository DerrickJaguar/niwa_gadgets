import type { ImgHTMLAttributes } from "react";

interface PictureProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  webpSrc?: string;
}

export default function Picture({ src, webpSrc, ...imgProps }: PictureProps) {
  if (!webpSrc) {
    return <img src={src} {...imgProps} />;
  }

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} {...imgProps} />
    </picture>
  );
}
