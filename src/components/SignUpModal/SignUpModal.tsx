import Modal from '../Modal/Modal';
import css from './SignUpModal.module.css';

interface SignUpModalProps {
  onClose: () => void;
}

export default function SignUpModal({ onClose }: SignUpModalProps) {
  return (
    <Modal onClose={onClose}>
      <div className={css.signUpModal}>
        {/* TODO: implement SignUpModal content */}
      </div>
    </Modal>
  );
}
