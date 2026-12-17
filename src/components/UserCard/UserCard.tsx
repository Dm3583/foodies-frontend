import { Link } from 'react-router-dom';
import type { UserListItem } from '../../types/profile';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import css from './UserCard.module.css';

interface UserCardProps {
  user: UserListItem;
  isPending?: boolean;
  followAriaLabel?: string;
  onFollowToggle: (userId: string) => void;
}

/**
 * Card of a user in the Followers / Following tabs.
 * <UserCard user={user} isPending={false} onFollowToggle={toggle} />
 */
export default function UserCard({
  user,
  isPending = false,
  followAriaLabel,
  onFollowToggle,
}: UserCardProps) {
  const { id, name, avatar, recipesCount, recipes, isFollowing } = user;
  const followLabel = isFollowing ? 'Unfollow' : 'Follow';

  return (
    <article className={css.card}>
      <div className={css.info}>
        {avatar ? (
          <img
            className={css.avatar}
            src={avatar}
            alt=''
            width={85}
            height={85}
            loading='lazy'
            decoding='async'
          />
        ) : (
          <span className={css.avatar} aria-hidden='true' />
        )}

        <div className={css.details}>
          <div className={css.text}>
            <div className={css.name} title={name}>
              {name}
            </div>
            <p className={css.recipesCount}>Own recipes: {recipesCount}</p>
          </div>
          <Button
            variant='outlineLight'
            className={css.followBtn}
            disabled={isPending}
            aria-label={followAriaLabel ?? `${followLabel} ${name}`}
            onClick={() => onFollowToggle(id)}
          >
            {followLabel}
          </Button>
        </div>
      </div>

      {recipes.length > 0 && (
        <ul className={css.recipes} aria-hidden='true'>
          {recipes.slice(0, 4).map((recipe) => (
            <li key={recipe.id} className={css.recipe}>
              <img
                className={css.recipeImg}
                src={recipe.thumb}
                alt=''
                width={100}
                height={100}
                loading='lazy'
                decoding='async'
              />
            </li>
          ))}
        </ul>
      )}

      <Link
        to={`/user/${id}`}
        className={css.link}
        aria-label={`Open ${name} profile`}
      >
        <Icon name='arrow-up-right' className={css.linkIcon} />
      </Link>
    </article>
  );
}
