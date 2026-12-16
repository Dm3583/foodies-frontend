import { useEffect, useState } from 'react';
import { fetchUserList } from '../../services/usersApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';
import type {
  UserListItem,
  UserListResponse,
  UserListType,
} from '../../types/profile';
import UserCard from '../UserCard/UserCard';
import UserListSkeleton from './UserListSkeleton/UserListSkeleton';
import Pagination from '../Pagination/Pagination';
import EmptyState from '../EmptyState/EmptyState';
import Button from '../Button/Button';
import { notify } from '../Notification/notify';
import css from './UserList.module.css';

export interface FollowAction {
  targetId: string;
  follow: boolean;
  reload: boolean;
  ariaLabel?: string;
}

interface UserListProps {
  userId: string;
  type: UserListType;
  emptyText: string;
  reloadKey?: number;
  getFollowAction: (user: UserListItem) => FollowAction;
  prepareUser?: (user: UserListItem) => UserListItem;
}

const PAGE_LIMIT = 5;

export default function UserList(props: UserListProps) {
  return <UserListContent key={`${props.type}-${props.userId}`} {...props} />;
}

function UserListContent({
  userId,
  type,
  emptyText,
  reloadKey = 0,
  getFollowAction,
  prepareUser,
}: UserListProps) {
  const authUserId = useAuthStore((state) => state.user?.id);
  const pendingIds = useProfileStore((state) => state.pendingIds);
  const setFollow = useProfileStore((state) => state.setFollow);

  const [page, setPage] = useState(1);
  const [result, setResult] = useState<UserListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [leavingId, setLeavingId] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadUsers = async () => {
      try {
        const response = await fetchUserList(userId, type, page, PAGE_LIMIT);

        if (cancelled) return;

        // The last card of the page was removed: go to the previous page.
        if (page > Math.max(1, response.totalPages)) {
          setPage(Math.max(1, response.totalPages));
          return;
        }

        setResult(response);
        setLeavingId(null);
        setError(null);
        setIsLoading(false);
      } catch (error) {
        if (cancelled) return;

        setError(
          getErrorMessage(error, 'Failed to load users. Please try again.'),
        );

        setIsLoading(false);
      }
    };

    void loadUsers();

    return () => {
      cancelled = true;
    };
  }, [userId, type, page, revision, reloadKey]);

  const retry = () => {
    setIsLoading(true);
    setError(null);
    setRevision((previous) => previous + 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (togglingId || leavingId || nextPage === page) return;

    setIsLoading(true);
    setError(null);
    setPage(nextPage);
  };

  const handleFollowToggle = async (user: UserListItem) => {
    if (!authUserId || togglingId || leavingId) return;

    const { targetId, follow, reload } = getFollowAction(user);

    setTogglingId(user.id);

    try {
      const isDone = await setFollow(authUserId, targetId, follow);
      if (!isDone) return;
    } catch (error) {
      notify.error(
        getErrorMessage(
          error,
          'Failed to update subscription. Please try again.',
        ),
      );
      return;
    } finally {
      setTogglingId(null);
    }

    if (reload) {
      setLeavingId(user.id);
      setRevision((previous) => previous + 1);
      return;
    }

    setResult((previous) =>
      previous
        ? {
            ...previous,
            data: previous.data.map((item) =>
              item.id === user.id ? { ...item, isFollowing: follow } : item,
            ),
          }
        : previous,
    );
  };

  if (isLoading) {
    return <UserListSkeleton />;
  }

  if (error) {
    return (
      <div className={css.messageWrapper}>
        <p className={css.error} role='alert'>
          {error}
        </p>

        <Button variant='outline' onClick={retry}>
          Try again
        </Button>
      </div>
    );
  }

  if (!result?.data.length) {
    return <EmptyState className={css.empty}>{emptyText}</EmptyState>;
  }

  return (
    <div className={css.userList}>
      <ul className={css.list}>
        {result.data.map((item) => {
          const user = prepareUser ? prepareUser(item) : item;
          const { targetId, ariaLabel } = getFollowAction(user);

          return (
            <li key={user.id} className={css.item}>
              <UserCard
                user={user}
                isPending={
                  togglingId === user.id ||
                  leavingId === user.id ||
                  pendingIds.includes(targetId)
                }
                followAriaLabel={ariaLabel}
                onFollowToggle={() => void handleFollowToggle(user)}
              />
            </li>
          );
        })}
      </ul>

      <Pagination
        page={page}
        totalPages={result.totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
