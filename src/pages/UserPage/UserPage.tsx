import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';
import { getErrorMessage } from '../../services/getErrorMessage';
import PathInfo from '../../components/PathInfo/PathInfo';
import MainTitle from '../../components/MainTitle/MainTitle';
import Subtitle from '../../components/Subtitle/Subtitle';
import UserInfo from '../../components/UserInfo/UserInfo';
import UserInfoSkeleton from '../../components/UserInfo/UserInfoSkeleton/UserInfoSkeleton';
import Button from '../../components/Button/Button';
import LogOutModal from '../../components/LogOutModal/LogOutModal';
import ProfileTabs from '../../components/ProfileTabs/ProfileTabs';
import UserRecipes from '../../components/UserRecipes/UserRecipes';
import FavoritesList from '../../components/FavoritesList/FavoritesList';
import FollowersList from '../../components/FollowersList/FollowersList';
import FollowingList from '../../components/FollowingList/FollowingList';
import { notify } from '../../components/Notification/notify';
import { usePageMeta } from '../../hooks/usePageMeta';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import css from './UserPage.module.css';

const DEFAULT_TAB = 'recipes';

export default function UserPage() {
  const { userId = '' } = useParams();

  const authUserId = useAuthStore((state) => state.user?.id);
  const logout = useAuthStore((state) => state.logout);
  const isOwn = authUserId === userId;

  const storedProfile = useProfileStore((state) => state.profile);
  const isLoading = useProfileStore((state) => state.isLoading);
  const error = useProfileStore((state) => state.error);
  const isNotFound = useProfileStore((state) => state.isNotFound);
  const isFollowPending = useProfileStore((state) => state.isFollowPending);
  const isAvatarPending = useProfileStore((state) => state.isAvatarPending);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);
  const toggleFollow = useProfileStore((state) => state.toggleFollow);
  const uploadAvatar = useProfileStore((state) => state.uploadAvatar);
  const changeStat = useProfileStore((state) => state.changeStat);
  const reset = useProfileStore((state) => state.reset);

  const [isLogOutOpen, setIsLogOutOpen] = useState(false);
  const [followersReloadKey, setFollowersReloadKey] = useState(0);
  // The tab goes back to Recipes when another profile is opened.
  const [tabState, setTabState] = useState({ userId, tab: DEFAULT_TAB });
  const activeTab = tabState.userId === userId ? tabState.tab : DEFAULT_TAB;
  // Do not show the previous profile while the new one is loading.
  const profile = storedProfile?.id === userId ? storedProfile : null;

  usePageMeta({
    title: isOwn ? 'My profile' : profile ? profile.name : 'Profile',
    noIndex: true,
  });

  useEffect(() => {
    void fetchProfile(userId, isOwn);
  }, [userId, isOwn, fetchProfile]);

  useEffect(() => reset, [reset]);

  const handleTabChange = (tab: string) => {
    setTabState({ userId, tab });
  };

  const handleFollowToggle = async () => {
    if (!authUserId) return;

    try {
      const isDone = await toggleFollow(authUserId);
      if (isDone) setFollowersReloadKey((previous) => previous + 1);
    } catch (err) {
      notify.error(
        getErrorMessage(
          err,
          'Failed to update subscription. Please try again.',
        ),
      );
    }
  };

  const handleAvatarChange = async (file: File) => {
    if (!isOwn || isAvatarPending) return;

    try {
      const isDone = await uploadAvatar(userId, file);
      if (isDone) notify.success('Avatar updated successfully.');
    } catch (error) {
      notify.error(
        getErrorMessage(error, 'Failed to update avatar. Please try again.'),
      );
    }
  };

  const handleLogOut = async () => {
    setIsLogOutOpen(false);
    await logout();
  };

  if (isNotFound) return <NotFoundPage />;

  return (
    <section>
      <div className={css.heading}>
        <PathInfo currentPage='Profile' />
        <div className={css.titles}>
          <MainTitle as='h1'>Profile</MainTitle>
          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>
      </div>

      <div className={css.content}>
        <div className={css.sidebar}>
          {(isLoading || (!profile && !error)) && (
            <div className={css.sidebarSkeleton} role='status'>
              <span className='visually-hidden'>Loading profile</span>
              <SkeletonTheme baseColor='#e8e8e8' highlightColor='#f4f4f4'>
                <UserInfoSkeleton isOwn={isOwn} />
                <Skeleton containerClassName={css.buttonSkeleton} />
              </SkeletonTheme>
            </div>
          )}
          {error && (
            <p className={css.error} role='alert'>
              {error}
            </p>
          )}

          {profile && (
            <>
              <UserInfo
                profile={profile}
                isOwn={isOwn}
                onAvatarChange={handleAvatarChange}
                onAvatarError={notify.error}
                isAvatarPending={isAvatarPending}
              />

              {isOwn ? (
                <Button fullWidth onClick={() => setIsLogOutOpen(true)}>
                  Log out
                </Button>
              ) : (
                <Button
                  fullWidth
                  disabled={isFollowPending}
                  onClick={handleFollowToggle}
                >
                  {profile.isFollowing ? 'Unfollow' : 'Follow'}
                </Button>
              )}
            </>
          )}
        </div>

        {profile && (
          <div className={css.tabs}>
            <ProfileTabs
              isOwnProfile={isOwn}
              counts={{
                recipes: profile.recipesCount,
                favorites: profile.favoritesCount,
                followers: profile.followersCount,
                following: profile.followingCount,
              }}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />

            {activeTab === 'recipes' && (
              <UserRecipes
                userId={profile.id}
                isOwnProfile={isOwn}
                onRecipeDeleted={() => changeStat('recipesCount', -1)}
              />
            )}

            {activeTab === 'favorites' && isOwn && (
              <FavoritesList
                onFavoriteRemoved={() => {
                  if (useProfileStore.getState().profile?.id === profile.id) {
                    changeStat('favoritesCount', -1);
                  }
                }}
              />
            )}

            {activeTab === 'followers' && authUserId && (
              <FollowersList
                userId={profile.id}
                userName={profile.name}
                authUserId={authUserId}
                isOwnProfile={isOwn}
                reloadKey={followersReloadKey}
              />
            )}

            {activeTab === 'following' && isOwn && (
              <FollowingList userId={profile.id} />
            )}
          </div>
        )}
      </div>

      {isLogOutOpen && (
        <LogOutModal
          onClose={() => setIsLogOutOpen(false)}
          onConfirm={handleLogOut}
        />
      )}
    </section>
  );
}
