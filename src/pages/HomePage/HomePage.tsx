import { useSearchParams } from 'react-router-dom';
import { useCategoriesStore } from '../../store/categoriesStore';
import Categories from '../../components/Categories/Categories';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import HeroSkeleton from '../../components/Hero/HeroSkeleton/HeroSkeleton';
import Recipes from '../../components/Recipes/Recipes';
import Testimonials from '../../components/Testimonials/Testimonials';
import { usePageMeta } from '../../hooks/usePageMeta';

// ?category=<id> shows recipes of that category, ?category=all shows all
// recipes, no param shows the categories block. Hero always stays.
const CATEGORY_PARAM = 'category';
const ALL_CATEGORIES = 'all';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get(CATEGORY_PARAM);

  const categories = useCategoriesStore((state) => state.categories);
  const isLoading = useCategoriesStore((state) => state.isLoading);
  const error = useCategoriesStore((state) => state.error);

  // On the categories view, the hero shows a skeleton while the first
  // categories request is in flight (no data yet and no error).
  const isInitialLoading =
    !categoryParam && (isLoading || (categories.length === 0 && !error));

  const handleSelectCategory = (categoryId: string | null) => {
    setSearchParams({ [CATEGORY_PARAM]: categoryId ?? ALL_CATEGORIES });
  };

  const isAllCategories = categoryParam === ALL_CATEGORIES;
  const categoryName = categories.find(({ id }) => id === categoryParam)?.name;
  const listTitle = isAllCategories
    ? 'All recipes'
    : categoryName
      ? `${categoryName} recipes`
      : 'Recipes';
  usePageMeta(
    categoryParam
      ? {
          title: listTitle,
          description: isAllCategories
            ? 'Browse all recipes on Foodies and filter them by ingredient and cuisine. Find your next favorite dish and share your own.'
            : `Browse ${categoryName ?? 'delicious'} recipes on Foodies, filter them by ingredient and cuisine, and find your next favorite dish.`,
          path: `/?${CATEGORY_PARAM}=${encodeURIComponent(categoryParam)}`,
        }
      : {},
  );

  const handleBack = () => {
    setSearchParams({});
  };

  return (
    <>
      {isInitialLoading ? (
        <HeroSkeleton header={<Header theme='dark' />} />
      ) : (
        <Hero header={<Header theme='dark' />} />
      )}

      {categoryParam ? (
        <Recipes
          categoryId={categoryParam === ALL_CATEGORIES ? null : categoryParam}
          onBack={handleBack}
        />
      ) : (
        <Categories onSelect={handleSelectCategory} />
      )}
      <Testimonials />
    </>
  );
}
