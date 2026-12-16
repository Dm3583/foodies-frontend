import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
// Reuse the list and card layout so the skeleton matches the real UserList.
import listCss from '../UserList.module.css';
import cardCss from '../../UserCard/UserCard.module.css';
import css from './UserListSkeleton.module.css';

interface UserListSkeletonProps {
  count?: number;
}

export default function UserListSkeleton({ count = 3 }: UserListSkeletonProps) {
  return (
    <div role='status'>
      <span className='visually-hidden'>Loading users</span>
      <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
        <ul className={listCss.list} aria-hidden='true'>
          {Array.from({ length: count }, (_, index) => (
            <li key={index} className={listCss.item}>
              <div className={cardCss.card}>
                <div className={cardCss.info}>
                  <Skeleton circle containerClassName={css.avatar} />

                  <div className={cardCss.details}>
                    <div className={cardCss.text}>
                      <Skeleton containerClassName={css.name} />
                      <Skeleton containerClassName={css.count} />
                    </div>
                    <Skeleton containerClassName={css.button} />
                  </div>
                </div>

                <ul className={cardCss.recipes} aria-hidden='true'>
                  {Array.from({ length: 4 }, (_, thumb) => (
                    <li key={thumb} className={cardCss.recipe}>
                      <Skeleton containerClassName={css.thumb} />
                    </li>
                  ))}
                </ul>

                <Skeleton circle containerClassName={css.link} />
              </div>
            </li>
          ))}
        </ul>
      </SkeletonTheme>
    </div>
  );
}
