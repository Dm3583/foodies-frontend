import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthorInfo from '../AuthorInfo/AuthorInfo';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import IconButton from '../IconButton/IconButton';
import type { RecipeCardData } from '../../types/recipe';
import css from './RecipeCard.module.css';

interface RecipeCardProps {
  recipe: RecipeCardData;
  isFavorite: boolean;
  isFavoritePending?: boolean;
  onFavoriteClick: (recipeId: string) => void;
}

// Shared card: home page recipe list and popular recipes. The width comes
// from the parent grid, favorites state and handler come from the parent.
export default function RecipeCard({
  recipe,
  isFavorite,
  isFavoritePending = false,
  onFavoriteClick,
}: RecipeCardProps) {
  const { id, title, description, thumb, owner } = recipe;
  const navigate = useNavigate();
  const [failedThumb, setFailedThumb] = useState<string | null>(null);

  const photo = thumb && thumb !== failedThumb ? thumb : null;
  const recipePath = `/recipe/${id}`;

  return (
    <article className={css.recipeCard}>
      {/* The photo repeats the title link, so it is skipped by keyboard
          and screen readers */}
      <Link
        to={recipePath}
        className={css.imageWrap}
        tabIndex={-1}
        aria-hidden='true'
      >
        {photo && (
          <img
            className={css.image}
            src={photo}
            alt=''
            loading='lazy'
            decoding='async'
            onError={() => setFailedThumb(photo)}
          />
        )}
      </Link>

      <div className={css.content}>
        <div className={css.text}>
          <h3>
            <Link to={recipePath} className={css.title}>
              {title}
            </Link>
          </h3>
          <p className={css.description}>{description}</p>
        </div>

        <div className={css.footer}>
          <AuthorInfo author={owner} className={css.author} />

          <div className={css.actions}>
            <FavoriteButton
              isFavorite={isFavorite}
              isLoading={isFavoritePending}
              onClick={() => onFavoriteClick(id)}
            />
            <IconButton
              icon='arrow-up-right'
              size='sm'
              aria-label={`Open recipe ${title}`}
              onClick={() => navigate(recipePath)}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
