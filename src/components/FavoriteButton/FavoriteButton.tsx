import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import Button from '../Button/Button';
import IconButton from '../IconButton/IconButton';
import SignInModal from '../SignInModal/SignInModal';
import SignUpModal from '../SignUpModal/SignUpModal';
import css from './FavoriteButton.module.css';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onClick: () => void;
  variant?: 'icon' | 'text';
  disabled?: boolean;
  isLoading?: boolean;
}

type ActiveModal = 'signin' | 'signup' | null;

export default function FavoriteButton({
  isFavorite,
  onClick,
  variant = 'icon',
  disabled = false,
  isLoading = false,
}: FavoriteButtonProps) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const isDisabled = disabled || isLoading;

  const handleClick = () => {
    if (isDisabled) return;

    if (!isLoggedIn) {
      setActiveModal('signin');
      return;
    }

    onClick();
  };

  const closeModal = () => setActiveModal(null);

  return (
    <>
      {variant === 'icon' ? (
        <IconButton
          icon='heart'
          size='sm'
          type='button'
          className={css.favoriteButton}
          aria-label='Favorite recipe'
          aria-pressed={isFavorite}
          aria-busy={isLoading}
          disabled={isDisabled}
          onClick={handleClick}
        />
      ) : (
        <Button
          type='button'
          variant='outlineLight'
          size='lgCompact'
          className={css.textButton}
          aria-busy={isLoading}
          disabled={isDisabled}
          onClick={handleClick}
        >
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </Button>
      )}

      {activeModal === 'signin' && (
        <SignInModal
          onClose={closeModal}
          onSwitchToSignUp={() => setActiveModal('signup')}
        />
      )}

      {activeModal === 'signup' && (
        <SignUpModal
          onClose={closeModal}
          onSwitchToSignIn={() => setActiveModal('signin')}
        />
      )}
    </>
  );
}
