import type { UserProfile } from '../../types/profile';
import Icon from '../Icon/Icon';
import css from './UserInfo.module.css';

interface UserInfoProps {
  profile: UserProfile;
  isOwn: boolean;
}

/**
 * Profile card with statistics. Own profile: 5 rows, another user: 3 rows.
 * <UserInfo profile={profile} isOwn={isOwn} />
 */
export default function UserInfo({ profile, isOwn }: UserInfoProps) {
  const { name, email, avatar, recipesCount, followersCount } = profile;

  const stats = [
    { label: 'Email:', value: email },
    { label: 'Added recipes:', value: recipesCount },
    ...(isOwn ? [{ label: 'Favorites:', value: profile.favoritesCount }] : []),
    { label: 'Followers:', value: followersCount },
    ...(isOwn ? [{ label: 'Following:', value: profile.followingCount }] : []),
  ];

  return (
    <div className={css.card}>
      <div className={css.avatarWrapper}>
        {avatar ? (
          <img
            className={css.avatar}
            src={avatar}
            alt=''
            width={120}
            height={120}
          />
        ) : (
          <span className={css.avatar} aria-hidden='true' />
        )}
        {isOwn ? (
          <button
            type='button'
            className={css.addAvatarButton}
            aria-label='Add avatar'
            onClick={() => console.log('Add avatar button clicked')}
          >
            <Icon name='plus' size={18} className={css.addAvatarIcon} />
          </button>
        ) : null}
      </div>

      <h3 className={css.name}>{name}</h3>

      <ul className={css.stats}>
        {stats.map(({ label, value }) => (
          <li key={label} className={css.row}>
            <span className={css.label}>{label}</span>
            <span className={css.value}>{value ?? 0}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
