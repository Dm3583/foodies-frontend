import type { ImgHTMLAttributes } from 'react';

export interface ImageSources {
  src: string;
  src2x?: string;
  webp?: string;
  webp2x?: string;
}

interface ResponsiveImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'alt' | 'width' | 'height'
> {
  sources: ImageSources;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}

export default function ResponsiveImage({
  sources,
  alt,
  width,
  height,
  priority = false,
  ...rest
}: ResponsiveImageProps) {
  const { src, src2x, webp, webp2x } = sources;

  return (
    <picture>
      {webp && (
        <source
          type='image/webp'
          srcSet={webp2x ? `${webp} 1x, ${webp2x} 2x` : webp}
        />
      )}
      <img
        src={src}
        srcSet={src2x ? `${src} 1x, ${src2x} 2x` : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        {...rest}
      />
    </picture>
  );
}
