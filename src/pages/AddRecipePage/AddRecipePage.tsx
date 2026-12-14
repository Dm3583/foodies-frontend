import AddRecipeForm from '../../components/AddRecipeForm/AddRecipeForm';
import MainTitle from '../../components/MainTitle/MainTitle';
import PathInfo from '../../components/PathInfo/PathInfo';
import Subtitle from '../../components/Subtitle/Subtitle';
import css from './AddRecipePage.module.css';

export default function AddRecipePage() {
  return (
    <section className={css.addRecipePage}>
      <PathInfo currentPage='Add recipe' />
      <div className={css.heading}>
        <MainTitle>Add recipe</MainTitle>
        <Subtitle>
          Reveal your culinary art, share your favorite recipe and create
          gastronomic masterpieces with us.
        </Subtitle>
      </div>
      <AddRecipeForm />
    </section>
  );
}
