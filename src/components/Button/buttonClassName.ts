import css from './Button.module.css';

export type ButtonVariant =
  'dark' | 'light' | 'outline' | 'outlineLight' | 'glass';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'lgCompact';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function buttonClassName({
  variant = 'dark',
  size = 'lg',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return [
    css.button,
    css[variant],
    fullWidth ? css.fullWidth : css[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
