import { useEffect, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import css from './Modal.module.css';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}

// Portal target declared in index.html; falls back to <body> if missing.
const modalRoot = document.getElementById('modal-root') ?? document.body;

export default function Modal({ children, onClose }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div
      className={css.backdrop}
      onClick={handleBackdropClick}
      role='presentation'
    >
      <div className={css.modal} role='dialog' aria-modal='true'>
        <button
          type='button'
          className={css.closeButton}
          aria-label='Close modal'
          onClick={onClose}
        >
          &times;
        </button>
        {children}
      </div>
    </div>,
    modalRoot,
  );
}
