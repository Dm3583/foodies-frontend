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

type ProfileTabCounts = Partial<
  Record<'recipes' | 'favorites' | 'followers' | 'following', number>
>;

interface ProfileTabsProps {
  isOwnProfile: boolean;
  counts: ProfileTabCounts;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function ProfileTabs({
  isOwnProfile,
  counts,
  activeTab,
  onTabChange,
}: ProfileTabsProps) {
  const tabs = (isOwnProfile ? OWN_PROFILE_TABS : OTHER_PROFILE_TABS).map(
    (tab) => ({ ...tab, count: counts[tab.id] }),
  );

  return (
    <div className={css.profileTabs}>
      <TabsList tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
