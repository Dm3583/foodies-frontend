import clsx from 'clsx';
import css from './TabsList.module.css';

interface Tab {
  id: string;
  label: string;
}

interface TabsListProps {
  tabs: readonly Tab[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabsList({
  tabs,
  activeTab,
  onTabChange,
}: TabsListProps) {
  return (
    <nav className={css.tabsList} aria-label='Profile sections'>
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          type='button'
          className={clsx(css.tab, activeTab === id && css.active)}
          aria-pressed={activeTab === id}
          onClick={() => onTabChange(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
