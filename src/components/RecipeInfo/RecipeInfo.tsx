import type { RecipeDetails } from '../../types/recipe';
import RecipeIngredients from '../RecipeIngredients/RecipeIngredients';
import RecipeMainInfo from '../RecipeMainInfo/RecipeMainInfo';
import RecipePreparation from '../RecipePreparation/RecipePreparation';
import css from './RecipeInfo.module.css';

interface RecipeInfoProps {
  recipe: RecipeDetails;
}

// Desktop: photo on the left, all details on the right. Mobile/tablet: one column.
export default function RecipeInfo({ recipe }: RecipeInfoProps) {
  return (
    <div className={css.recipeInfo}>
      <RecipeMainInfo
        title={recipe.title}
        description={recipe.description}
        thumb={recipe.thumb}
        time={recipe.time}
        category={recipe.category}
        owner={recipe.owner}
      />
      <RecipeIngredients ingredients={recipe.ingredients} />
      {/* FE-27 passes the Add / Remove favorites button via favoriteButton */}
      <RecipePreparation instructions={recipe.instructions} />
    </div>
  );
}
