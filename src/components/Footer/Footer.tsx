import Logo from '../Logo/Logo';
import NetworkLinks from '../NetworkLinks/NetworkLinks';
import Copyright from '../Copyright/Copyright';
import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className='container'>
        <div className={css.content}>
          <Logo />
          <NetworkLinks />
        </div>
      </div>

      <div className={css.divider} aria-hidden='true' />

      <div className='container'>
        <Copyright />
      </div>
    </footer>
  );
}
