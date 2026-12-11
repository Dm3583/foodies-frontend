import { useState } from 'react';
import placeholder from '../../assets/ingredient-placeholder.svg';
import css from './RecipeIngredients.module.css';

// Shape of an ingredient in GET /api/recipes/:id
export interface RecipeIngredientItem {
  id: string;
  name: string;
  img: string | null;
  measure: string;
}

interface RecipeIngredientsProps {
  ingredients: RecipeIngredientItem[];
}

function IngredientImage({ src }: { src: string | null }) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !src || hasError;

  return (
    <img
      className={css.image}
      src={showPlaceholder ? placeholder : src}
      alt=''
      width={60}
      height={60}
      loading='lazy'
      onError={() => setHasError(true)}
    />
  );
}

// Presentational: the recipe data comes from RecipePage, no API calls here
export default function RecipeIngredients({
  ingredients,
}: RecipeIngredientsProps) {
  if (ingredients.length === 0) return null;

  return (
    <section className={css.recipeIngredients}>
      <h3 className={css.title}>Ingredients</h3>
      <ul className={css.list}>
        {ingredients.map(({ id, name, img, measure }) => (
          <li key={id} className={css.item}>
            <div className={css.imageWrapper}>
              <IngredientImage src={img} />
            </div>
            <div className={css.info}>
              <p className={css.name}>{name}</p>
              {measure && <p className={css.measure}>{measure}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
