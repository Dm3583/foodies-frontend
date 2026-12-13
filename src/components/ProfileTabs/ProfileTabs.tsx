import TabsList from '../TabsList/TabsList';
import css from './ProfileTabs.module.css';

const OWN_PROFILE_TABS = [
  { id: 'recipes', label: 'My Recipes' },
  { id: 'favorites', label: 'My Favorites' },
  { id: 'followers', label: 'Followers' },
  { id: 'following', label: 'Following' },
] as const;

const OTHER_PROFILE_TABS = [
  { id: 'recipes', label: 'Recipes' },
  { id: 'followers', label: 'Followers' },
] as const;

interface ProfileTabsProps {
  isOwnProfile: boolean;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function ProfileTabs({
  isOwnProfile,
  activeTab,
  onTabChange,
}: ProfileTabsProps) {
  const tabs = isOwnProfile ? OWN_PROFILE_TABS : OTHER_PROFILE_TABS;

  return (
    <div className={css.profileTabs}>
      <TabsList tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
