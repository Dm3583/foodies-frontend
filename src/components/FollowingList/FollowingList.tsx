import type { UserListItem } from '../../types/profile';
import UserList from '../UserList/UserList';

interface FollowingListProps {
  userId: string;
}

export default function FollowingList({ userId }: FollowingListProps) {
  const getFollowAction = (user: UserListItem) => ({
    targetId: user.id,
    follow: !user.isFollowing,
    reload: user.isFollowing,
  });

  return (
    <UserList
      userId={userId}
      type='following'
      emptyText='Your account currently has no subscriptions to other users. Learn more about our users and select those whose content interests you.'
      getFollowAction={getFollowAction}
    />
  );
}
