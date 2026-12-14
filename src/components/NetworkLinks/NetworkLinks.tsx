import Icon from '../Icon/Icon';
import css from './NetworkLinks.module.css';

const networks = [
  {
    name: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/goITclub/',
  },
  {
    name: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/goitclub/',
  },
  {
    name: 'YouTube',
    icon: 'youtube',
    href: 'https://www.youtube.com/c/GoIT',
  },
] as const;

export default function NetworkLinks() {
  return (
    <ul className={css.list} aria-label='Social media'>
      {networks.map(({ name, icon, href }) => (
        <li key={name}>
          <a
            className={css.link}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${name} (opens in a new tab)`}
          >
            <Icon name={icon} size={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
