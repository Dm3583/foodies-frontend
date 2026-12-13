import type { UserListItem } from '../../types/profile';
import UserList from '../UserList/UserList';

interface FollowersListProps {
  userId: string;
  userName: string;
  authUserId: string;
  isOwnProfile: boolean;
  reloadKey?: number;
}

export default function FollowersList({
  userId,
  userName,
  authUserId,
  isOwnProfile,
  reloadKey,
}: FollowersListProps) {
  // On another profile the own card unfollows the profile owner (spec).
  const getFollowAction = (user: UserListItem) =>
    user.id === authUserId
      ? {
          targetId: userId,
          follow: false,
          reload: true,
          ariaLabel: `Unfollow ${userName}`,
        }
      : { targetId: user.id, follow: !user.isFollowing, reload: false };

  const prepareUser = (user: UserListItem) =>
    user.id === authUserId ? { ...user, isFollowing: true } : user;

  return (
    <UserList
      userId={userId}
      type='followers'
      reloadKey={reloadKey}
      emptyText={
        isOwnProfile
          ? 'There are currently no followers on your account. Please engage our visitors with interesting content and draw their attention to your profile.'
          : 'This user has no followers yet.'
      }
      getFollowAction={getFollowAction}
      prepareUser={prepareUser}
    />
  );
}
