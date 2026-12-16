import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
// Reuse RecipePreview layout so the skeleton rows match the real list.
import previewCss from '../RecipePreview.module.css';
import css from './RecipePreviewSkeleton.module.css';

interface RecipePreviewSkeletonProps {
  count?: number;
}

export default function RecipePreviewSkeleton({
  count = 4,
}: RecipePreviewSkeletonProps) {
  return (
    <div role='status'>
      <span className='visually-hidden'>Loading recipes</span>
      <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
        <ul className={css.list} aria-hidden='true'>
          {Array.from({ length: count }, (_, index) => (
            <li key={index}>
              <div className={previewCss.recipePreview}>
                <div className={previewCss.imageWrapper}>
                  <Skeleton containerClassName={css.image} />
                </div>

                <div className={previewCss.content}>
                  <Skeleton containerClassName={css.title} />
                  <Skeleton count={2} containerClassName={css.desc} />
                </div>

                <div className={previewCss.actions}>
                  <Skeleton circle containerClassName={css.action} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </SkeletonTheme>
    </div>
  );
}
