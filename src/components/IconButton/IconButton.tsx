import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import Icon, { type IconName } from '../Icon/Icon';
import css from './IconButton.module.css';

interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  'icon': IconName;
  'aria-label': string;
  'size'?: 'sm' | 'md';
  'variant'?: 'default' | 'glass';
  'iconClassName'?: string;
}

/**
 * Round icon button. Sizes from Figma, mobile → 768+.
 * <IconButton icon='heart' size='sm' aria-label='Add to favorites' />
 * <IconButton icon='trash' aria-label='Clear the form' />
 */
export default function IconButton({
  icon,
  size = 'md',
  variant = 'default',
  iconClassName,
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={clsx(css.iconButton, css[size], css[variant], className)}
      {...rest}
    >
      <Icon name={icon} className={clsx(css.icon, iconClassName)} />
    </button>
  );
}
