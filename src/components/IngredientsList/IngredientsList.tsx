import clsx from 'clsx';
import type { RecipeIngredient } from '../../types/ingredient';
import IngredientCard from '../IngredientCard/IngredientCard';
import css from './IngredientsList.module.css';

interface IngredientsListProps {
  ingredients: RecipeIngredient[];
  onRemove?: (id: string) => void;
  className?: string;
}

export default function IngredientsList({
  ingredients,
  onRemove,
  className,
}: IngredientsListProps) {
  if (ingredients.length === 0) return null;

  return (
    <ul className={clsx(css.list, onRemove && css.editable, className)}>
      {ingredients.map(({ id, name, img, measure }) => (
        <li key={id} className={css.item}>
          <IngredientCard
            name={name}
            img={img}
            measure={measure}
            onRemove={onRemove && (() => onRemove(id))}
          />
        </li>
      ))}
    </ul>
  );
}
