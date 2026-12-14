import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import css from './Navigation.module.css';

interface NavigationProps {
  vertical?: boolean;
  onNavigate?: () => void;
}

const links = [
  {
    to: '/',
    label: 'Home',
    end: true,
  },
  {
    to: '/recipe/add',
    label: 'Add recipe',
    end: true,
  },
] as const;

export default function Navigation({
  vertical = false,
  onNavigate,
}: NavigationProps) {
  return (
    <nav
      className={clsx(css.navigation, vertical && css.vertical)}
      aria-label='Main navigation'
    >
      <ul className={css.list}>
        {links.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                clsx(css.link, isActive && css.active)
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
