import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import Icon from '../Icon/Icon';
import type { User } from '../../types/user';
import css from './UserBar.module.css';

interface UserBarProps {
  user: User;
  onLogOut: () => void;
}

export default function UserBar({ user, onLogOut }: UserBarProps) {
  const [open, setOpen] = useState(false);
  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const initial = user.name.trim().charAt(0).toUpperCase() || 'U';

  return (
    <div className={css.userBar} ref={containerRef}>
      <button
        type='button'
        className={css.trigger}
        aria-haspopup='menu'
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={css.avatar}>
          {user.avatar && user.avatar !== failedAvatar ? (
            <img
              src={user.avatar}
              alt=''
              className={css.avatarImage}
              decoding='async'
              onError={() => setFailedAvatar(user.avatar ?? null)}
            />
          ) : (
            <span className={css.avatarInitial}>{initial}</span>
          )}
        </span>
        <span className={css.nameBox}>
          <span className={css.name}>{user.name}</span>
          <Icon
            name='chevron-down'
            size={18}
            className={clsx(css.chevron, open && css.chevronOpen)}
          />
        </span>
      </button>

      {open && (
        <div className={css.dropdown} role='menu'>
          <Link
            to={`/user/${user.id}`}
            role='menuitem'
            className={css.dropdownItem}
            onClick={() => setOpen(false)}
          >
            Profile
          </Link>
          <button
            type='button'
            role='menuitem'
            className={clsx(css.dropdownItem, css.logout)}
            onClick={() => {
              setOpen(false);
              onLogOut();
            }}
          >
            Log out
            <Icon name='arrow-up-right' size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
