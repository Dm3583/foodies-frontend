import toast from 'react-hot-toast';
import Notification, { type NotificationType } from './Notification';

const DURATION: Record<NotificationType, number> = {
  success: 3000,
  info: 4000,
  error: 5000,
};

function show(type: NotificationType, message: string) {
  return toast.custom(
    (t) => (
      <Notification
        type={type}
        message={message}
        isVisible={t.visible}
        onClose={() => toast.dismiss(t.id)}
      />
    ),
    { id: `${type}:${message}`, duration: DURATION[type] },
  );
}

export const notify = {
  success: (message: string) => show('success', message),
  error: (message: string) => show('error', message),
  info: (message: string) => show('info', message),
};
