import Skeleton from 'react-loading-skeleton';
// Reuse the real card layout (border, padding, radius, stats spacing) so the
// skeleton keeps the exact same box as UserInfo.
import userInfoCss from '../UserInfo.module.css';
import css from './UserInfoSkeleton.module.css';

interface UserInfoSkeletonProps {
  // Own profile shows 5 stat rows, another user 3 — match so the card height
  // equals the real UserInfo and the layout does not jump.
  isOwn?: boolean;
}

export default function UserInfoSkeleton({
  isOwn = false,
}: UserInfoSkeletonProps) {
  const rows = isOwn ? 5 : 3;

  return (
    <div className={userInfoCss.card}>
      <Skeleton circle containerClassName={css.avatar} />
      <Skeleton containerClassName={css.name} />
      <ul className={userInfoCss.stats} aria-hidden='true'>
        {Array.from({ length: rows }, (_, index) => (
          <li key={index}>
            <Skeleton containerClassName={css.row} />
          </li>
        ))}
      </ul>
    </div>
  );
}
