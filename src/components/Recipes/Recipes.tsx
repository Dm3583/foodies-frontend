import { useEffect } from 'react';
import { useCategoriesStore } from '../../store/categoriesStore';
import Icon from '../Icon/Icon';
import RecipeList from '../RecipeList/RecipeList';
import css from './Recipes.module.css';

interface RecipesProps {
  // null means "All categories" (no category filter)
  categoryId: string | null;
  onBack: () => void;
}

export default function Recipes({ categoryId, onBack }: RecipesProps) {
  const categoryName = useCategoriesStore(
    (state) => state.categories.find(({ id }) => id === categoryId)?.name,
  );
  const loadCategories = useCategoriesStore((state) => state.loadCategories);

  // The page can be opened by a direct link (?category=<id>), so the
  // categories may not be loaded yet — the title needs the category name.
  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const title = categoryId === null ? 'All categories' : (categoryName ?? '');

  return (
    <section className={css.recipes} aria-labelledby='recipes-title'>
      <div className='container'>
        <button type='button' className={css.back} onClick={onBack}>
          <Icon name='arrow-left' size={16} />
          Back
        </button>

        <h2 id='recipes-title' className={`text-h2 ${css.title}`}>
          {title}
        </h2>
        <p className={`text-body ${css.text}`}>
          Go on a taste journey, where every sip is a sophisticated creative
          chord, and every dessert is an expression of the most refined
          gastronomic desires.
        </p>

        {/* Filters (FE-12) and the recipe list itself (FE-11) */}
        <RecipeList categoryId={categoryId} />
      </div>
    </section>
  );
}
