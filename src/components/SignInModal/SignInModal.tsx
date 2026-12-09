import Modal from '../Modal/Modal';
import css from './SignInModal.module.css';

interface SignInModalProps {
  onClose: () => void;
}

export default function SignInModal({ onClose }: SignInModalProps) {
  return (
    <Modal onClose={onClose}>
      <div className={css.signInModal}>
        {/* TODO: implement SignInModal content */}
      </div>
    </Modal>
  );
}
