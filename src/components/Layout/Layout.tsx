import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import Header from '../Header/Header';
import Loader from '../Loader/Loader';
import css from './Layout.module.css';

export default function Layout() {
  // On the home page the Hero carries its own dark header and spans full width,
  // so the global light header and the padded container are skipped there.
  const isHome = useLocation().pathname === '/';

  return (
    <div className={clsx(css.layout, isHome && css.home)}>
      {!isHome && <Header />}

      <main className={css.main}>
        {isHome ? (
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        ) : (
          <div className={css.container}>
            <Suspense fallback={<Loader />}>
              <Outlet />
            </Suspense>
          </div>
        )}
      </main>

      <footer className={css.footer}>
        <div className={css.container}>
          <p>&copy; {new Date().getFullYear()} Foodies</p>
        </div>
      </footer>
    </div>
  );
}
