import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import css from './LogOutModal.module.css';

interface LogOutModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogOutModal({ onClose, onConfirm }: LogOutModalProps) {
  return (
    <Modal onClose={onClose} ariaLabel='Log out'>
      <div className={css.content}>
        <div className={css.text}>
          <h2 className={css.title}>Are you logging out?</h2>
          <p className={css.subtitle}>
            You can always log back in at any time.
          </p>
        </div>

        <div className={css.actions}>
          <Button type='button' variant='dark' fullWidth onClick={onConfirm}>
            Log out
          </Button>
          <Button
            type='button'
            variant='outlineLight'
            fullWidth
            onClick={onClose}
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}
