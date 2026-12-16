import AddRecipeForm from '../../components/AddRecipeForm/AddRecipeForm';
import MainTitle from '../../components/MainTitle/MainTitle';
import PathInfo from '../../components/PathInfo/PathInfo';
import Subtitle from '../../components/Subtitle/Subtitle';
import { usePageMeta } from '../../hooks/usePageMeta';
import css from './AddRecipePage.module.css';

export default function AddRecipePage() {
  usePageMeta({ title: 'Add recipe', noIndex: true });

  return (
    <section className={css.addRecipePage}>
      <PathInfo currentPage='Add recipe' />
      <div className={css.heading}>
        <MainTitle as='h1'>Add recipe</MainTitle>
        <Subtitle>
          Reveal your culinary art, share your favorite recipe and create
          gastronomic masterpieces with us.
        </Subtitle>
      </div>
      <AddRecipeForm />
    </section>
  );
}
