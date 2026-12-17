import { useId } from 'react';
import clsx from 'clsx';
import IconButton from '../IconButton/IconButton';
import { TIME_MAX, TIME_MIN, TIME_STEP } from '../../constants/recipe';
import css from './CookingTimeField.module.css';

interface CookingTimeFieldProps {
  value: number;
  onChange: (minutes: number) => void;
  className?: string;
  isPlaceholder?: boolean;
}

export default function CookingTimeField({
  value,
  onChange,
  className,
  isPlaceholder,
}: CookingTimeFieldProps) {
  const labelId = useId();

  return (
    <div
      className={clsx(css.root, className)}
      role='group'
      aria-labelledby={labelId}
    >
      <span id={labelId} className={css.label}>
        Cooking time
      </span>
      <div className={css.controls}>
        <IconButton
          icon='minus'
          aria-label={`Decrease cooking time by ${TIME_STEP} minute${TIME_STEP === 1 ? '' : 's'}`}
          disabled={value <= TIME_MIN}
          onClick={() => onChange(Math.max(TIME_MIN, value - TIME_STEP))}
        />
        <span className={clsx(css.value, isPlaceholder && css.placeholder)}>
          {value} min
        </span>
        <IconButton
          icon='plus'
          aria-label={`Increase cooking time by ${TIME_STEP} minute${TIME_STEP === 1 ? '' : 's'}`}
          disabled={value >= TIME_MAX}
          onClick={() => onChange(Math.min(TIME_MAX, value + TIME_STEP))}
        />
      </div>
    </div>
  );
}
