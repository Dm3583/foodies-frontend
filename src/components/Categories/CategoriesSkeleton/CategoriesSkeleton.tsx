import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import css from './CategoriesSkeleton.module.css';

// Loading placeholder for the whole categories block: the heading, the
// description and the card grid. Card heights mirror CategoryList
// (250 mobile / 369 tablet+desktop); the visible card count is capped
// per breakpoint (2 mobile, 4 tablet, 6 desktop) via CSS.
const SKELETON_COUNT = 6;

export default function CategoriesSkeleton() {
  return (
    <div role='status'>
      <span className='visually-hidden'>Loading categories</span>
      <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
        <Skeleton containerClassName={css.title} />
        <Skeleton count={2} containerClassName={css.text} />

        <ul className={css.list} aria-hidden='true'>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={index} className={css.item}>
              <Skeleton containerClassName={css.card} />
            </li>
          ))}
        </ul>
      </SkeletonTheme>
    </div>
  );
}
