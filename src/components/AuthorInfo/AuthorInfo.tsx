import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useAuthStore } from '../../store/authStore';
import SignInModal from '../SignInModal/SignInModal';
import css from './AuthorInfo.module.css';

export interface Author {
  id: string;
  name: string;
  avatar: string | null;
}

interface AuthorInfoProps {
  author: Author;
  variant?: 'card' | 'details';
  className?: string;
}

export default function AuthorInfo({
  author,
  variant = 'card',
  className,
}: AuthorInfoProps) {
  const { id, name, avatar } = author;
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);

  const profilePath = `/user/${id}`;
  const rootClassName = clsx(css.authorInfo, css[variant], className);
  const photo = avatar && avatar !== failedAvatar ? avatar : null;

  const handleSignInClose = () => {
    setIsSignInOpen(false);
    if (useAuthStore.getState().isLoggedIn) navigate(profilePath);
  };

  const content = (
    <>
      <span className={css.avatar}>
        {photo ? (
          <img
            className={css.avatarImage}
            src={photo}
            alt=''
            width={50}
            height={50}
            loading='lazy'
            decoding='async'
            onError={() => setFailedAvatar(photo)}
          />
        ) : (
          <span aria-hidden='true'>{name.charAt(0)}</span>
        )}
      </span>
      <span className={css.text}>
        {variant === 'details' && (
          <span className={css.label}>Created by:</span>
        )}
        <span className={css.name}>{name}</span>
      </span>
    </>
  );

  if (isLoggedIn) {
    return (
      <Link to={profilePath} className={rootClassName}>
        {content}
      </Link>
    );
  }

  return (
    <>
      <button
        type='button'
        className={rootClassName}
        aria-haspopup='dialog'
        onClick={() => setIsSignInOpen(true)}
      >
        {content}
      </button>
      {isSignInOpen && <SignInModal onClose={handleSignInClose} />}
    </>
  );
}
