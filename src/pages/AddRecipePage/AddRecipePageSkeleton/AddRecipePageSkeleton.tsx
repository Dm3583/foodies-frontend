import clsx from 'clsx';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import PathInfo from '../../../components/PathInfo/PathInfo';
import MainTitle from '../../../components/MainTitle/MainTitle';
import Subtitle from '../../../components/Subtitle/Subtitle';
// Reuse the page and form layout so the skeleton matches AddRecipePage while
// the session is restored and the lazy page chunk loads (no spinner).
import pageCss from '../AddRecipePage.module.css';
import formCss from '../../../components/AddRecipeForm/AddRecipeForm.module.css';
import css from './AddRecipePageSkeleton.module.css';

// A labelled field: label bar above a pill control (Category / Area / select)
function Field({ control }: { control?: string }) {
  return (
    <>
      <Skeleton containerClassName={css.label} />
      <Skeleton containerClassName={clsx(css.control, control)} />
    </>
  );
}

export default function AddRecipePageSkeleton() {
  return (
    <section className={pageCss.addRecipePage}>
      <PathInfo currentPage='Add recipe' />
      <div className={pageCss.heading}>
        <MainTitle>Add recipe</MainTitle>
        <Subtitle>
          Reveal your culinary art, share your favorite recipe and create
          gastronomic masterpieces with us.
        </Subtitle>
      </div>

      <div className={formCss.form} role='status'>
        <span className='visually-hidden'>Loading form</span>
        <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
          <Skeleton containerClassName={clsx(formCss.photo, css.photo)} />

          <div className={formCss.fields}>
            <div className={formCss.nameGroup}>
              {/* Recipe name (borderless h3 input, no visible label) */}
              <Skeleton containerClassName={css.recipeName} />
              {/* Description (underline textarea, one line when empty) */}
              <Skeleton containerClassName={css.textarea} />
            </div>

            <div className={formCss.block}>
              <div className={formCss.row}>
                <div className={formCss.category}>
                  <Field />
                </div>

                {/* Cooking time: label + [ − value + ] */}
                <div className={css.time}>
                  <Skeleton containerClassName={css.label} />
                  <div className={css.timeControls}>
                    <Skeleton circle containerClassName={css.iconBtn} />
                    <Skeleton containerClassName={css.timeValue} />
                    <Skeleton circle containerClassName={css.iconBtn} />
                  </div>
                </div>
              </div>

              <div className={formCss.area}>
                <Field />
              </div>

              {/* Ingredients: title + (select + quantity) row + add button */}
              <div className={css.ingredients}>
                <Skeleton containerClassName={css.ingredientsTitle} />
                <div className={css.ingredientsRow}>
                  <div className={css.ingredientField}>
                    <Field />
                  </div>
                  <div className={css.ingredientField}>
                    <Field />
                  </div>
                </div>
                <Skeleton containerClassName={css.addButton} />
              </div>
            </div>

            {/* Recipe preparation: label + underline textarea */}
            <div>
              <Skeleton containerClassName={css.label} />
              <Skeleton containerClassName={css.textarea} />
            </div>

            <div className={formCss.actions}>
              <Skeleton circle containerClassName={css.iconBtn} />
              <Skeleton containerClassName={css.publish} />
            </div>
          </div>
        </SkeletonTheme>
      </div>
    </section>
  );
}
