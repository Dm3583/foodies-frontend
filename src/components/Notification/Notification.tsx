import clsx from 'clsx';
import Icon from '../Icon/Icon';
import css from './Notification.module.css';

export type NotificationType = 'success' | 'error' | 'info';

interface NotificationProps {
  type?: NotificationType;
  message: string;
  isVisible?: boolean;
  onClose?: () => void;
  className?: string;
}

export default function Notification({
  type = 'info',
  message,
  isVisible = true,
  onClose,
  className,
}: NotificationProps) {
  return (
    <div
      className={clsx(
        css.notification,
        css[type],
        !isVisible && css.hidden,
        className,
      )}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <span className={css.marker} aria-hidden='true' />
      <p className={css.message}>{message}</p>
      {onClose && (
        <button
          type='button'
          className={css.closeButton}
          aria-label='Close notification'
          onClick={onClose}
        >
          <Icon name='x' size={16} />
        </button>
      )}
    </div>
  );
}
