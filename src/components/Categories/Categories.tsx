import { useEffect } from 'react';
import { useCategoriesStore } from '../../store/categoriesStore';
import Button from '../Button/Button';
import CategoriesSkeleton from './CategoriesSkeleton/CategoriesSkeleton';
import CategoryList from '../CategoryList/CategoryList';
import css from './Categories.module.css';

interface CategoriesProps {
  // null means "All categories" (recipes without a category filter)
  onSelect: (categoryId: string | null) => void;
}

export default function Categories({ onSelect }: CategoriesProps) {
  const categories = useCategoriesStore((state) => state.categories);
  const isLoading = useCategoriesStore((state) => state.isLoading);
  const error = useCategoriesStore((state) => state.error);
  const loadCategories = useCategoriesStore((state) => state.loadCategories);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // Skeleton covers the first load (no data yet and no error), so the
  // heading and description show as skeletons too.
  const showSkeleton = isLoading || (categories.length === 0 && !error);

  return (
    <section className={css.categories} aria-label='Categories'>
      <div className='container'>
        {showSkeleton ? (
          <CategoriesSkeleton />
        ) : (
          <>
            <h2 className={`text-h2 ${css.title}`}>Categories</h2>
            <p className={`text-body ${css.text}`}>
              Discover a limitless world of culinary possibilities and enjoy
              exquisite recipes that combine taste, style and the warm
              atmosphere of the kitchen.
            </p>

            {error ? (
              <div className={css.error} role='alert'>
                <p className='text-body'>{error}</p>
                <Button variant='outline' size='md' onClick={loadCategories}>
                  Try again
                </Button>
              </div>
            ) : (
              categories.length > 0 && (
                <CategoryList categories={categories} onSelect={onSelect} />
              )
            )}
          </>
        )}
      </div>
    </section>
  );
}
