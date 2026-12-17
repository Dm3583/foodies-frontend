import IconButton from '../IconButton/IconButton';
import type { RecipePreviewData } from '../../types/recipe';
import css from './RecipePreview.module.css';

interface RecipePreviewProps {
  recipe: RecipePreviewData;
  onOpen: (recipeId: string) => void;
  onRemove?: (recipeId: string) => void;
  removeLabel?: string;
  isRemoving?: boolean;
}

export default function RecipePreview({
  recipe,
  onOpen,
  onRemove,
  removeLabel = 'Delete recipe',
  isRemoving = false,
}: RecipePreviewProps) {
  const { id, title, description, thumb } = recipe;

  return (
    <article className={css.recipePreview}>
      <div className={css.imageWrapper}>
        {thumb && (
          <img
            className={css.image}
            src={thumb}
            alt={title}
            loading='lazy'
            decoding='async'
          />
        )}
      </div>

      <div className={css.content}>
        <h3 className={css.title}>{title}</h3>
        <p className={css.description}>{description}</p>
      </div>

      <div className={css.actions}>
        <IconButton
          icon='arrow-up-right'
          size='sm'
          aria-label={`Open ${title}`}
          className={css.actionButton}
          onClick={() => onOpen(id)}
        />

        {onRemove && (
          <IconButton
            icon='trash'
            size='sm'
            aria-label={`${removeLabel}: ${title}`}
            className={css.actionButton}
            disabled={isRemoving}
            onClick={() => onRemove(id)}
          />
        )}
      </div>
    </article>
  );
}
