import { useCallback, useId, useState } from 'react';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useAuthStore } from '../../store/authStore';
import Logo from '../Logo/Logo';
import Navigation from '../Navigation/Navigation';
import MobileMenu from '../MobileMenu/MobileMenu';
import UserBar from '../UserBar/UserBar';
import Icon from '../Icon/Icon';
import SignInModal from '../SignInModal/SignInModal';
import SignUpModal from '../SignUpModal/SignUpModal';
import LogOutModal from '../LogOutModal/LogOutModal';
import css from './Header.module.css';

type ActiveModal = 'signin' | 'signup' | 'logout' | null;

interface HeaderProps {
  /**
   * Colour scheme. `light` = dark text on a light background (inner pages),
   * `dark` = white text for placing the header over the dark hero.
   */
  theme?: 'light' | 'dark';
}

export default function Header({ theme = 'light' }: HeaderProps) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const user = useAuthStore((state) => state.user);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);
  const logout = useAuthStore((state) => state.logout);
  const isAuthedLayout = isLoggedIn || isAuthChecking;

  /* ─── Preview helper: see the logged-in header without signing in ─────────
     To use it, comment out the isLoggedIn / user lines above, add
     `import type { User } from '../../types/user';` at the top, and uncomment
     the block below. Flip MOCK_LOGGED_IN to false for the guest
     (Sign in / Sign up) variant; uncomment `avatar` for a photo avatar.
     Keep it commented out on commit.

  const authIsLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const authUser = useAuthStore((state) => state.user);
  const MOCK_LOGGED_IN = true as boolean;
  const mockUser: User = {
    id: 'mock-user',
    name: 'Victoria',
    email: 'victoria@example.com',
    // avatar: 'https://i.pravatar.cc/100',
  };
  const isLoggedIn = MOCK_LOGGED_IN ? true : authIsLoggedIn;
  const user = MOCK_LOGGED_IN ? mockUser : authUser;
  ──────────────────────────────────────────────────────────────────────── */

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const location = useLocation();
  const menuId = useId();
  const [menuLocation, setMenuLocation] = useState<string | null>(null);

  const menuOpen = isLoggedIn && menuLocation === location.key;

  // Clear stale menu state after navigation or logout.
  if (menuLocation !== null && (!isLoggedIn || menuLocation !== location.key)) {
    setMenuLocation(null);
  }

  const closeModal = () => setActiveModal(null);
  const closeMenu = useCallback(() => setMenuLocation(null), []);

  const handleLogOut = async () => {
    closeMenu();
    closeModal();
    await logout();
  };

  return (
    <header
      className={clsx(
        css.header,
        css[theme],
        isAuthedLayout ? css.authed : css.guest,
      )}
    >
      <div className={clsx(css.inner)}>
        <div className={css.logoCell}>
          <Logo onNavigate={closeMenu} />
        </div>

        {isAuthedLayout && (
          <div className={css.navCell}>
            <Navigation />
          </div>
        )}

        <div className={css.actions}>
          {isLoggedIn && user ? (
            <UserBar user={user} onLogOut={() => setActiveModal('logout')} />
          ) : isAuthChecking ? null : (
            <div className={css.auth}>
              <button
                type='button'
                className={css.signIn}
                onClick={() => setActiveModal('signin')}
              >
                Sign in
              </button>
              <button
                type='button'
                className={css.signUp}
                onClick={() => setActiveModal('signup')}
              >
                Sign up
              </button>
            </div>
          )}

          {isAuthedLayout && (
            <button
              type='button'
              className={css.burger}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-haspopup='dialog'
              aria-controls={menuOpen ? menuId : undefined}
              onClick={() => setMenuLocation(menuOpen ? null : location.key)}
            >
              <Icon name='menu' size={28} />
            </button>
          )}
        </div>
      </div>

      {menuOpen && <MobileMenu id={menuId} onClose={closeMenu} />}

      {activeModal === 'signin' && (
        <SignInModal
          onClose={closeModal}
          onSwitchToSignUp={() => setActiveModal('signup')}
        />
      )}
      {activeModal === 'signup' && (
        <SignUpModal
          onClose={closeModal}
          onSwitchToSignIn={() => setActiveModal('signin')}
        />
      )}
      {activeModal === 'logout' && (
        <LogOutModal onClose={closeModal} onConfirm={handleLogOut} />
      )}
    </header>
  );
}
