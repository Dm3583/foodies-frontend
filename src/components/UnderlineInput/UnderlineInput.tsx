import clsx from 'clsx';
import { useId, type InputHTMLAttributes } from 'react';
import FieldError from '../FieldError/FieldError';
import css from './UnderlineInput.module.css';

interface UnderlineInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  showLabel?: boolean;
  error?: string;
  wrapperClassName?: string;
}

export default function UnderlineInput({
  label,
  showLabel = false,
  error,
  wrapperClassName,
  className,
  id,
  ...rest
}: UnderlineInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className={wrapperClassName}>
      <label
        htmlFor={inputId}
        className={showLabel ? css.label : 'visually-hidden'}
      >
        {label}
      </label>
      <input
        id={inputId}
        className={clsx(css.input, error && css.invalid, className)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}
