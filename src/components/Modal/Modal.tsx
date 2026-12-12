import {
  useEffect,
  useEffectEvent,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import Icon from '../Icon/Icon';
import css from './Modal.module.css';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
  className?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const modalRoot = document.getElementById('modal-root') ?? document.body;

const openModals: symbol[] = [];
let savedBodyStyles: { overflow: string; paddingRight: string } | null = null;

function lockBodyScroll() {
  const { body, documentElement } = document;
  const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

  savedBodyStyles = {
    overflow: body.style.overflow,
    paddingRight: body.style.paddingRight,
  };

  body.style.overflow = 'hidden';

  if (scrollbarWidth > 0) {
    const currentPadding = parseFloat(getComputedStyle(body).paddingRight);
    body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  if (!savedBodyStyles) return;

  document.body.style.overflow = savedBodyStyles.overflow;
  document.body.style.paddingRight = savedBodyStyles.paddingRight;
  savedBodyStyles = null;
}

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => element.getClientRects().length > 0);
}

export default function Modal({
  children,
  onClose,
  className,
  ariaLabel,
  ariaLabelledBy,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const isBackdropPressed = useRef(false);

  const handleClose = useEffectEvent(() => onClose());

  useEffect(() => {
    const modalId = Symbol('modal');
    const previouslyFocused = document.activeElement as HTMLElement | null;

    if (openModals.length === 0) lockBodyScroll();
    openModals.push(modalId);

    dialogRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      const isTopModal = openModals[openModals.length - 1] === modalId;

      if (event.key === 'Escape' && isTopModal) {
        event.preventDefault();
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);

      const index = openModals.indexOf(modalId);
      if (index !== -1) openModals.splice(index, 1);
      if (openModals.length === 0) unlockBodyScroll();

      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    isBackdropPressed.current = event.target === event.currentTarget;
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    const isBackdropClick =
      isBackdropPressed.current && event.target === event.currentTarget;

    isBackdropPressed.current = false;
    if (isBackdropClick) onClose();
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const dialog = dialogRef.current;
    if (event.key !== 'Tab' || !dialog) return;

    const focusable = getFocusableElements(dialog);

    if (focusable.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className={css.backdrop}
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
      role='presentation'
    >
      <div
        ref={dialogRef}
        className={clsx(css.modal, className)}
        role='dialog'
        aria-modal='true'
        aria-label={ariaLabelledBy ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledBy}
        tabIndex={-1}
        onKeyDown={handleDialogKeyDown}
      >
        <button
          type='button'
          className={css.closeButton}
          aria-label='Close modal'
          onClick={onClose}
        >
          <Icon name='x' size={24} />
        </button>
        {children}
      </div>
    </div>,
    modalRoot,
  );
}
