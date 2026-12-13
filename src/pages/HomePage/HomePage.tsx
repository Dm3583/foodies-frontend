import { useSearchParams } from 'react-router-dom';
import Categories from '../../components/Categories/Categories';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import Recipes from '../../components/Recipes/Recipes';
import Testimonials from '../../components/Testimonials/Testimonials';

// ?category=<id> shows recipes of that category, ?category=all shows all
// recipes, no param shows the categories block. Hero always stays.
const CATEGORY_PARAM = 'category';
const ALL_CATEGORIES = 'all';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get(CATEGORY_PARAM);

  const handleSelectCategory = (categoryId: string | null) => {
    setSearchParams({ [CATEGORY_PARAM]: categoryId ?? ALL_CATEGORIES });
  };

  const handleBack = () => {
    setSearchParams({});
  };

  return (
    <>
      <Hero header={<Header theme='dark' />} />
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
