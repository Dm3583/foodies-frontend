import type { ReactNode } from 'react';
import css from './RecipePreparation.module.css';

interface RecipePreparationProps {
  instructions: string;
  // Add / Remove favorites button from FE-27, shown under the text (see the spec)
  favoriteButton?: ReactNode;
}

// Presentational: the recipe data comes from RecipePage, no API calls here.
// The API sends one string with line breaks, each block becomes a paragraph.
export default function RecipePreparation({
  instructions,
  favoriteButton,
}: RecipePreparationProps) {
  const paragraphs = instructions
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <section className={css.recipePreparation}>
      <h3 className={css.title}>Recipe Preparation</h3>
      <div className={css.text}>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      {favoriteButton && <div className={css.action}>{favoriteButton}</div>}
    </section>
  );
}
