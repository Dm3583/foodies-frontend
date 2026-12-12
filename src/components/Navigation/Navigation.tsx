import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import css from './Navigation.module.css';

interface NavigationProps {
  /** Stretch links and align them vertically (used inside the mobile menu). */
  vertical?: boolean;
  /** Called when a link is activated (e.g. to close the mobile menu). */
  onNavigate?: () => void;
}

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/recipe/add', label: 'Add recipe', end: false },
];

export default function Navigation({ vertical, onNavigate }: NavigationProps) {
  return (
    <nav
      className={clsx(css.navigation, vertical && css.vertical)}
      aria-label='Main navigation'
    >
      {links.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) => clsx(css.link, isActive && css.active)}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
