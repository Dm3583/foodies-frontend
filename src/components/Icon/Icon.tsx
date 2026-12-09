import clsx from 'clsx';
import css from './Icon.module.css';

export type IconName = string; // або union із назв іконок: 'heart' | 'arrow' | ...

interface IconProps {
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
}

export default function Icon({
  name,
  size = 24,
  width,
  height,
  className,
}: IconProps) {
  return (
    <svg
      className={clsx(css.icon, className)}
      width={width ?? size}
      height={height ?? size}
      aria-hidden='true'
      focusable='false'
    >
      <use href={`/sprite.svg#icon-${name}`} />
    </svg>
  );
}
