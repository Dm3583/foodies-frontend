import type { Category } from '../../types/category';
import CategoryCard from '../CategoryCard/CategoryCard';
import css from './CategoryList.module.css';

interface CategoryListProps {
  categories: Category[];
  onSelect: (categoryId: string | null) => void;
}

export default function CategoryList({
  categories,
  onSelect,
}: CategoryListProps) {
  return (
    <ul className={css.list}>
      {categories.map((category) => (
        <li key={category.id} className={css.item}>
          <CategoryCard category={category} onSelect={onSelect} />
        </li>
      ))}

      <li className={`${css.item} ${css.allItem}`}>
        <button
          type='button'
          className={css.allButton}
          onClick={() => onSelect(null)}
        >
          All categories
        </button>
      </li>
    </ul>
  );
}
