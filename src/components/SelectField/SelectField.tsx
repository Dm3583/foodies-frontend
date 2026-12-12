import clsx from 'clsx';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import FieldError from '../FieldError/FieldError';
import Icon from '../Icon/Icon';
import css from './SelectField.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  /** Show the label above the field (true) or only for screen readers */
  showLabel?: boolean;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  /** pill (default, as in Figma) or underline */
  variant?: 'pill' | 'underline';
  disabled?: boolean;
  /** For Formik: () => setFieldTouched(name) */
  onBlur?: () => void;
  className?: string;
}

export default function SelectField({
  label,
  showLabel = false,
  options,
  value,
  onChange,
  placeholder = 'Select',
  error,
  variant = 'pill',
  disabled = false,
  onBlur,
  className,
}: SelectFieldProps) {
  const id = useId();
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.find((option) => option.value === value);

  const open = () => {
    const index = options.findIndex((option) => option.value === value);
    setActiveIndex(index >= 0 ? index : 0);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const select = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    close();
  };

  // close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        close();
        onBlur?.();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen, onBlur]);

  // keep the active option visible while scrolling with arrows
  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    const item = listRef.current?.children[activeIndex] as
      HTMLElement | undefined;
    item?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;

    if (!isOpen) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        open();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, last));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        select(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        close();
        break;
    }
  };

  return (
    <div ref={rootRef} className={clsx(css.root, className)}>
      <span
        id={`${id}-label`}
        className={showLabel ? css.label : 'visually-hidden'}
      >
        {label}
      </span>
      <button
        type='button'
        role='combobox'
        className={clsx(
          css.trigger,
          css[variant],
          Boolean(selected) && css.hasValue,
          error && css.invalid,
        )}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? `${id}-opt-${activeIndex}` : undefined
        }
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        disabled={disabled}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        onBlur={() => !isOpen && onBlur?.()}
      >
        <span id={`${id}-value`} className={css.value}>
          {selected?.label ?? placeholder}
        </span>
        <Icon
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          className={css.chevron}
        />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listId}
          role='listbox'
          aria-labelledby={`${id}-label`}
          className={css.list}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-opt-${index}`}
              role='option'
              aria-selected={option.value === value}
              className={clsx(
                css.option,
                index === activeIndex && css.active,
                option.value === value && css.selected,
              )}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      <FieldError
        id={errorId}
        message={error}
        className={variant === 'pill' ? css.errorPill : undefined}
      />
    </div>
  );
}
