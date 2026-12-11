import clsx from 'clsx';
import { useId, type ChangeEvent, type TextareaHTMLAttributes } from 'react';
import FieldError from '../FieldError/FieldError';
import css from './CounterTextarea.module.css';

interface CounterTextareaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'maxLength'
> {
  label: string;
  showLabel?: boolean;
  value: string;
  maxLength: number;
  error?: string;
  wrapperClassName?: string;
}

export default function CounterTextarea({
  label,
  showLabel = false,
  value,
  maxLength,
  error,
  wrapperClassName,
  className,
  id,
  onChange,
  ...rest
}: CounterTextareaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const counterId = `${fieldId}-counter`;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
    onChange?.(event);
  };

  return (
    <div className={wrapperClassName}>
      <label
        htmlFor={fieldId}
        className={showLabel ? css.label : 'visually-hidden'}
      >
        {label}
      </label>
      <div className={clsx(css.control, error && css.invalid)}>
        <textarea
          id={fieldId}
          rows={1}
          value={value}
          maxLength={maxLength}
          onChange={handleChange}
          className={clsx(css.textarea, className)}
          aria-invalid={Boolean(error)}
          aria-describedby={clsx(counterId, error && errorId)}
          {...rest}
        />
        <span id={counterId} className={css.counter}>
          <span className={value.length > 0 ? css.filled : undefined}>
            {value.length}
          </span>
          /{maxLength}
        </span>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
