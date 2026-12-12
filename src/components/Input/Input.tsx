import clsx from 'clsx';
import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import FieldError from '../FieldError/FieldError';
import Icon from '../Icon/Icon';
import css from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  endAdornment?: ReactNode;
  wrapperClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export default function Input({
  label,
  error,
  endAdornment,
  wrapperClassName,
  className,
  id,
  type = 'text',
  disabled,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  const isPassword = type === 'password';
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const passwordToggle = isPassword && (
    <button
      type='button'
      className={css.toggle}
      onClick={() => setIsPasswordVisible((visible) => !visible)}
      aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
      aria-pressed={isPasswordVisible}
      disabled={disabled}
    >
      <Icon name={isPasswordVisible ? 'eye' : 'eye-off'} size={20} />
    </button>
  );

  const adornment = endAdornment ?? passwordToggle;

  return (
    <div className={wrapperClassName}>
      <label htmlFor={inputId} className='visually-hidden'>
        {label}
      </label>
      <div className={css.control}>
        <input
          id={inputId}
          type={isPassword && isPasswordVisible ? 'text' : type}
          disabled={disabled}
          className={clsx(
            css.input,
            error && css.invalid,
            Boolean(adornment) && css.withAdornment,
            className,
          )}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
        {adornment && <span className={css.adornment}>{adornment}</span>}
      </div>
      <FieldError id={errorId} message={error} className={css.error} />
    </div>
  );
}
