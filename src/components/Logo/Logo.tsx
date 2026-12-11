import { Link } from 'react-router-dom';
import css from './Logo.module.css';

interface LogoProps {
  /** Called after navigating home (e.g. to close an open mobile menu). */
  onNavigate?: () => void;
}

export default function Logo({ onNavigate }: LogoProps) {
  return (
    <Link to='/' className={css.logo} onClick={onNavigate}>
      Foodies
    </Link>
  );
}
