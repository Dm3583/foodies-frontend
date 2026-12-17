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
  /** Add a search box that filters the loaded options client-side */
  searchable?: boolean;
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
  searchable = false,
  onBlur,
  className,
}: SelectFieldProps) {
  const id = useId();
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = options.find((option) => option.value === value);

  // Client-side filter over the already loaded list (no backend request):
  // narrowing prefix search — the query must start a word (or the whole label)
  const q = query.trim().toLowerCase();
  const filtered =
    searchable && q
      ? options.filter((option) => {
          const label = option.label.toLowerCase();
          return (
            label.startsWith(q) ||
            label.split(/[^\p{L}\p{N}]+/u).some((word) => word.startsWith(q))
          );
        })
      : options;

  const open = () => {
    setQuery('');
    const index = options.findIndex((option) => option.value === value);
    setActiveIndex(index >= 0 ? index : 0);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
    setQuery('');
  };

  const select = (index: number) => {
    const option = filtered[index];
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

  // move focus into the search box when the list opens
  useEffect(() => {
    if (isOpen && searchable) inputRef.current?.focus();
  }, [isOpen, searchable]);

  // keep the active option visible while scrolling with arrows
  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    const item = listRef.current?.children[activeIndex] as
      HTMLElement | undefined;
    item?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  // Arrow / Enter / Escape navigation shared by the trigger and the search box
  const handleNavKeys = (
    event: KeyboardEvent<HTMLButtonElement | HTMLInputElement>,
  ) => {
    const last = filtered.length - 1;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, last));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
        event.preventDefault();
        if (filtered.length) select(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        triggerRef.current?.focus();
        break;
      case 'Tab':
        close();
        break;
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        open();
      }
      return;
    }

    // While open, the search box handles the keyboard
    if (searchable) return;

    if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(filtered.length - 1);
      return;
    }
    if (event.key === ' ') {
      event.preventDefault();
      select(activeIndex);
      return;
    }
    handleNavKeys(event);
  };

  const activeDescendant =
    isOpen && activeIndex >= 0 ? `${id}-opt-${activeIndex}` : undefined;

  return (
    <div ref={rootRef} className={clsx(css.root, className)}>
      <span
        id={`${id}-label`}
        className={showLabel ? css.label : 'visually-hidden'}
      >
        {label}
      </span>
      <button
        ref={triggerRef}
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
        aria-activedescendant={searchable ? undefined : activeDescendant}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        disabled={disabled}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleTriggerKeyDown}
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
        <div className={css.popover}>
          {searchable && (
            <input
              ref={inputRef}
              type='text'
              className={css.search}
              placeholder='Search'
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleNavKeys}
              aria-label={`Search ${label}`}
              aria-controls={listId}
              aria-activedescendant={activeDescendant}
              aria-autocomplete='list'
            />
          )}

          <ul
            ref={listRef}
            id={listId}
            role='listbox'
            aria-labelledby={`${id}-label`}
            className={css.list}
          >
            {filtered.map((option, index) => (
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

            {filtered.length === 0 && (
              <li role='presentation' className={css.empty}>
                No matches
              </li>
            )}
          </ul>
        </div>
      )}

      <FieldError
        id={errorId}
        message={error}
        className={variant === 'pill' ? css.errorPill : undefined}
      />
    </div>
  );
}
