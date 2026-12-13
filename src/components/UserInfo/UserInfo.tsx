import { useRef } from 'react';
import { IMAGE_UPLOAD_ACCEPT } from '../../services/fileUpload';
import type { UserProfile } from '../../types/profile';
import Icon from '../Icon/Icon';
import Loader from '../Loader/Loader';
import css from './UserInfo.module.css';

interface UserInfoProps {
  profile: UserProfile;
  isOwn: boolean;
  onAvatarChange?: (avatarFile: File) => void;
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
  isAvatarPending = false,
}: UserInfoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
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
          <>
            <input
              ref={fileInputRef}
              type='file'
              accept={IMAGE_UPLOAD_ACCEPT}
              aria-label='Select avatar image'
              hidden
              disabled={isAvatarPending || !onAvatarChange}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = '';
                if (file && !isAvatarPending) onAvatarChange?.(file);
              }}
            />
            <button
              type='button'
              className={css.addAvatarButton}
              aria-label={isAvatarPending ? 'Uploading avatar' : 'Add avatar'}
              aria-busy={isAvatarPending}
              disabled={isAvatarPending || !onAvatarChange}
              onClick={() => fileInputRef.current?.click()}
            >
              <Icon name='plus' size={18} className={css.addAvatarIcon} />
            </button>
          </>
        ) : null}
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
