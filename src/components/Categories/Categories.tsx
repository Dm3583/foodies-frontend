import { useEffect } from 'react';
import { useCategoriesStore } from '../../store/categoriesStore';
import Button from '../Button/Button';
import CategoryList from '../CategoryList/CategoryList';
import Loader from '../Loader/Loader';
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

  return (
    <section className={css.categories} aria-labelledby='categories-title'>
      <div className='container'>
        <h2 id='categories-title' className={`text-h2 ${css.title}`}>
          Categories
        </h2>
        <p className={`text-body ${css.text}`}>
          Discover a limitless world of culinary possibilities and enjoy
          exquisite recipes that combine taste, style and the warm atmosphere of
          the kitchen.
        </p>

        {isLoading && <Loader />}

        {error && !isLoading && (
          <div className={css.error} role='alert'>
            <p className='text-body'>{error}</p>
            <Button variant='outline' size='md' onClick={loadCategories}>
              Try again
            </Button>
          </div>
        )}

        {!isLoading && !error && categories.length > 0 && (
          <CategoryList categories={categories} onSelect={onSelect} />
        )}
      </div>
    </section>
  );
}
