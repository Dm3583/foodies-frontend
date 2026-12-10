import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { buttonClassName, type ButtonStyleOptions } from './buttonClassName';

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<ButtonStyleOptions, 'className'> {
  children: ReactNode;
}

/**
 * Pill button = color (variant) + size.
 * <Button>Publish</Button>
 * <Button variant='outline' size='lgCompact'>Add ingredient</Button>
 * <Button fullWidth type='submit'>Sign in</Button>
 * For a link styled as a button use buttonClassName() from './buttonClassName'.
 */
export default function Button({
  variant,
  size,
  fullWidth,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...rest}
    >
      {children}
    </button>
  );
}
