import clsx from 'clsx';
import css from './TabsList.module.css';

interface Tab {
  id: string;
  label: string;
  count?: number;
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
      <div className={css.tabsWrapper}>
        {tabs.map(({ id, label, count }) => (
          <button
            key={id}
            type='button'
            className={clsx(css.tab, activeTab === id && css.active)}
            aria-pressed={activeTab === id}
            onClick={() => onTabChange(id)}
          >
            {label}
            {count !== undefined && (
              <>
                {' '}
                <span className={css.count}>{count}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
