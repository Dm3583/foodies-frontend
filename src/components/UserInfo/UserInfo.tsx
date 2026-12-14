import type { UserProfile } from '../../types/profile';
import Avatar from '../Avatar/Avatar';
import Icon from '../Icon/Icon';
import ImageUpload from '../ImageUpload/ImageUpload';
import Loader from '../Loader/Loader';
import css from './UserInfo.module.css';

interface UserInfoProps {
  profile: UserProfile;
  isOwn: boolean;
  onAvatarChange?: (avatarFile: File) => void;
  onAvatarError?: (message: string) => void;
  isAvatarPending?: boolean;
}

/**
 * Profile card with statistics. Own profile: 5 rows, another user: 3 rows.
 * <UserInfo profile={profile} isOwn={isOwn} />
 */
export default function UserInfo({
  profile,
  isOwn,
  onAvatarChange,
  onAvatarError,
  isAvatarPending = false,
}: UserInfoProps) {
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
        {isOwn && onAvatarChange ? (
          <ImageUpload
            inputLabel='Select avatar image'
            disabled={isAvatarPending}
            busy={isAvatarPending}
            onSelect={onAvatarChange}
            onError={onAvatarError}
            buttonClassName={css.addAvatarButton}
            buttonLabel={
              isAvatarPending
                ? 'Uploading avatar'
                : avatar
                  ? 'Change avatar'
                  : 'Add avatar'
            }
            buttonContent={
              <Icon name='plus' size={18} className={css.addAvatarIcon} />
            }
          >
            {(previewUrl) => (
              <Avatar
                src={(isAvatarPending && previewUrl) || avatar}
                size='large'
              />
            )}
          </ImageUpload>
        ) : (
          <Avatar src={avatar} size='large' />
        )}
      </div>

      {isOwn && isAvatarPending && (
        <div className={css.uploadStatus}>
          <Loader size='small' variant='inline' label='Uploading avatar' />
          <span aria-hidden='true'>Uploading avatar...</span>
        </div>
      )}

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
