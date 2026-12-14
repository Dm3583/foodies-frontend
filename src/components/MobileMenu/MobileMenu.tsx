import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Logo from '../Logo/Logo';
import Icon from '../Icon/Icon';
import Navigation from '../Navigation/Navigation';
import ResponsiveImage from '../ResponsiveImage/ResponsiveImage';
import dishLarge from '../../assets/hero/hero-dish-large.png';
import dishLarge2x from '../../assets/hero/hero-dish-large@2x.png';
import dishSmall from '../../assets/hero/hero-dish-small.png';
import dishSmall2x from '../../assets/hero/hero-dish-small@2x.png';
import css from './MobileMenu.module.css';

interface MobileMenuProps {
  id: string;
  onClose: () => void;
}

export default function MobileMenu({ id, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const desktop = window.matchMedia('(min-width: 768px)');
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };

    document.body.style.overflow = 'hidden';

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus();

    desktop.addEventListener('change', handleBreakpointChange);

    return () => {
      desktop.removeEventListener('change', handleBreakpointChange);

      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  return createPortal(
    <dialog
      ref={dialogRef}
      id={id}
      className={css.menu}
      aria-label='Mobile navigation'
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className={css.inner}>
        <header className={css.header}>
          <Logo onNavigate={onClose} />

          <button
            ref={closeButtonRef}
            type='button'
            className={css.close}
            aria-label='Close menu'
            onClick={onClose}
          >
            <Icon name='x' size={28} />
          </button>
        </header>

        <div className={css.navigation}>
          <Navigation vertical onNavigate={onClose} />
        </div>

        <div className={css.decorations} aria-hidden='true'>
          <ResponsiveImage
            className={css.dishLarge}
            sources={{
              src: dishLarge,
              src2x: dishLarge2x,
            }}
            width={222}
            height={208}
            alt=''
            loading='eager'
          />

          <ResponsiveImage
            className={css.dishSmall}
            sources={{
              src: dishSmall,
              src2x: dishSmall2x,
            }}
            width={89}
            height={83}
            alt=''
            loading='eager'
          />
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
