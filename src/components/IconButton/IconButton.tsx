import type { ButtonHTMLAttributes } from 'react';
import Icon, { type IconName } from '../Icon/Icon';
import css from './IconButton.module.css';

interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  'icon': IconName;
  'aria-label': string;
  'iconSize'?: number;
  'variant'?: 'default' | 'glass';
}

/**
 * Round icon button 48 → 56 px: trash, − / + in the time counter, heart, arrow.
 * <IconButton icon='trash' aria-label='Clear form' />
 */
export default function IconButton({
  icon,
  iconSize = 20,
  variant = 'default',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={[css.iconButton, css[variant], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
