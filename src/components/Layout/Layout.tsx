import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Loader from '../Loader/Loader';
import css from './Layout.module.css';

export default function Layout() {
  return (
    <div className={css.layout}>
      <header className={css.header}>
        <div className={css.container}>
          <Link to='/' className={css.logo}>
            Foodies
          </Link>
        </div>
      </header>

      <main className={css.main}>
        <div className={css.container}>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </div>
      </main>

      <footer className={css.footer}>
        <div className={css.container}>
          <p>&copy; {new Date().getFullYear()} Foodies</p>
        </div>
      </footer>
    </div>
  );
}
