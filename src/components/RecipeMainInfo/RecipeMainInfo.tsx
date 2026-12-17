import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import SignInModal from '../SignInModal/SignInModal';
import type { RecipeDetails } from '../../types/recipe';
import css from './RecipeMainInfo.module.css';

type RecipeMainInfoProps = Pick<
  RecipeDetails,
  'title' | 'description' | 'thumb' | 'time' | 'category' | 'owner'
>;

// Recipe photo + title, category and time tags, description and the author.
// Returns two blocks (photo and text) so RecipeInfo can place them in its grid.
export default function RecipeMainInfo({
  title,
  description,
  thumb,
  time,
  category,
  owner,
}: RecipeMainInfoProps) {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  // Logged-in users open the author profile, guests get the sign-in modal
  const handleAuthorClick = () => {
    if (isLoggedIn) {
      navigate(`/user/${owner.id}`);
    } else {
      setIsSignInOpen(true);
    }
  };

  return (
    <>
      {thumb ? (
        <img
          className={css.image}
          src={thumb}
          alt={title}
          width={551}
          height={400}
          fetchPriority='high'
          decoding='async'
        />
      ) : (
        <div className={css.image} aria-hidden='true' />
      )}

      <div className={css.mainInfo}>
        <h1 className={css.title}>{title}</h1>

        <ul className={css.tags}>
          <li>
            <Link
              to={`/?category=${category.id}`}
              state={{ scrollToRecipes: true }}
              className={`${css.tag} ${css.tagLink}`}
              aria-label={`Show all ${category.name} recipes`}
            >
              {category.name}
            </Link>
          </li>
          {time > 0 && <li className={css.tag}>{time} min</li>}
        </ul>

        {description && <p className={css.description}>{description}</p>}

        <button
          type='button'
          className={css.author}
          onClick={handleAuthorClick}
        >
          <span className={css.avatar}>
            {owner.avatar ? (
              <img
                className={css.avatarImage}
                src={owner.avatar}
                alt=''
                width={50}
                height={50}
                loading='lazy'
                decoding='async'
              />
            ) : (
              owner.name.charAt(0)
            )}
          </span>
          <span className={css.authorInfo}>
            <span className={css.authorLabel}>Created by:</span>
            <span className={css.authorName}>{owner.name}</span>
          </span>
        </button>
      </div>

      {isSignInOpen && <SignInModal onClose={() => setIsSignInOpen(false)} />}
    </>
  );
}
