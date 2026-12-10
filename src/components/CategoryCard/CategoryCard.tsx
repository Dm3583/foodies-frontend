import type { Category } from '../../types/category';
import Icon from '../Icon/Icon';
import css from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
  onSelect: (categoryId: string) => void;
}

export default function CategoryCard({
  category,
  onSelect,
}: CategoryCardProps) {
  const { id, name, thumb } = category;

  return (
    <button type='button' className={css.card} onClick={() => onSelect(id)}>
      {thumb && (
        <img
          className={css.image}
          src={thumb}
          alt=''
          width={590}
          height={369}
          loading='lazy'
          decoding='async'
        />
      )}

      <span className={css.footer}>
        <span className={css.label}>{name}</span>
        <span className={css.arrow} aria-hidden='true'>
          <Icon name='arrow-up-right' size={18} />
        </span>
      </span>
    </button>
  );
}
