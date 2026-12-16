import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import css from './RecipesSkeleton.module.css';

// Loading placeholder for the recipe list: a grid of card skeletons that
// mirror RecipeList (1 / 2 / 3 columns) and RecipeCard (image, title,
// description, author + actions footer).
const SKELETON_COUNT = 6;

export default function RecipesSkeleton() {
  return (
    <div role='status'>
      <span className='visually-hidden'>Loading recipes</span>
      <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
        <ul className={css.list} aria-hidden='true'>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={index}>
              <div className={css.card}>
                <Skeleton containerClassName={css.image} />

                <div className={css.body}>
                  <Skeleton containerClassName={css.title} />
                  <Skeleton count={2} containerClassName={css.text} />

                  <div className={css.footer}>
                    <div className={css.author}>
                      <Skeleton circle containerClassName={css.avatar} />
                      <Skeleton containerClassName={css.name} />
                    </div>
                    <div className={css.actions}>
                      <Skeleton circle containerClassName={css.action} />
                      <Skeleton circle containerClassName={css.action} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </SkeletonTheme>
    </div>
  );
}
