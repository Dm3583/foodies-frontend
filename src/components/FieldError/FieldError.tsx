import clsx from 'clsx';
import css from './FieldError.module.css';

interface FieldErrorProps {
  id: string;
  message?: string;
  className?: string;
}

export default function FieldError({
  id,
  message,
  className,
}: FieldErrorProps) {
  if (!message) return null;
  return (
    <p id={id} className={clsx(css.error, className)} role='alert'>
      {message}
    </p>
  );
}
