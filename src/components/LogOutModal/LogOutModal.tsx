import Modal from '../Modal/Modal';
import css from './LogOutModal.module.css';

interface LogOutModalProps {
  onClose: () => void;
}

export default function LogOutModal({ onClose }: LogOutModalProps) {
  return (
    <Modal onClose={onClose}>
      <div className={css.logOutModal}>
        {/* TODO: implement LogOutModal content */}
      </div>
    </Modal>
  );
}
