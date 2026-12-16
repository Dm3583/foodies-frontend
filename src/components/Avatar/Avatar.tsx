import { useState } from 'react';
import clsx from 'clsx';
import placeholder from '../../assets/avatar-placeholder.svg';
import css from './Avatar.module.css';

export type AvatarSize = 'small' | 'medium' | 'large';

interface AvatarProps {
  src?: string | null;
  size?: AvatarSize;
  alt?: string;
  className?: string;
}

export default function Avatar({
  src,
  size = 'medium',
  alt = '',
  className,
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = src && src !== failedSrc ? src : placeholder;

  return (
    <img
      className={clsx(css.avatar, css[size], className)}
      src={imageSrc}
      alt={alt}
      loading='lazy'
      decoding='async'
      onError={() => setFailedSrc(src ?? null)}
    />
  );
}
