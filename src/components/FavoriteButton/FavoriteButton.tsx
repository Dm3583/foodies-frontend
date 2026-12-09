import IconButton from '../IconButton/IconButton';
import css from './FavoriteButton.module.css';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function FavoriteButton({
  isFavorite,
  onClick,
  disabled = false,
  isLoading = false,
}: FavoriteButtonProps) {
  return (
    <IconButton
      icon='heart'
      iconSize={18}
      type='button'
      className={css.favoriteButton}
      aria-label='Favorite recipe'
      aria-pressed={isFavorite}
      aria-busy={isLoading}
      disabled={disabled || isLoading}
      onClick={onClick}
    />
  );
}
