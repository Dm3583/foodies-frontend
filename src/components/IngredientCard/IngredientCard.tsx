import { useState } from 'react';
import clsx from 'clsx';
import placeholder from '../../assets/ingredient-placeholder.svg';
import Icon from '../Icon/Icon';
import css from './IngredientCard.module.css';

interface IngredientCardProps {
  name: string;
  img?: string | null;
  measure?: string;
  onRemove?: () => void;
  className?: string;
}

export default function IngredientCard({
  name,
  img,
  measure,
  onRemove,
  className,
}: IngredientCardProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = img && img !== failedSrc ? img : placeholder;

  return (
    <div className={clsx(css.card, onRemove && css.removable, className)}>
      <div className={css.imageWrapper}>
        <img
          className={css.image}
          src={src}
          alt=''
          width={60}
          height={60}
          loading='lazy'
          decoding='async'
          onError={() => setFailedSrc(img ?? null)}
        />
      </div>
      <div className={css.info}>
        <p className={css.name}>{name}</p>
        {measure && <p className={css.measure}>{measure}</p>}
      </div>
      {onRemove && (
        <button
          type='button'
          className={css.removeButton}
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          <Icon name='x' size={16} />
        </button>
      )}
    </div>
  );
}
