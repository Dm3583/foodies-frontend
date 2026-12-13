import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import clsx from 'clsx';
import FieldError from '../FieldError/FieldError';
import Icon from '../Icon/Icon';
import { ACCEPTED_IMAGE_TYPES } from '../../constants/recipe';
import css from './RecipeImageUpload.module.css';

interface RecipeImageUploadProps {
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  className?: string;
}

export default function RecipeImageUpload({
  value,
  onChange,
  error,
  className,
}: RecipeImageUploadProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<{ file: File; url: string } | null>(
    null,
  );
  const previewUrl = preview && preview.file === value ? preview.url : null;

  useEffect(() => {
    if (!value) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreview({ file: value, url: reader.result });
      }
    };
    reader.readAsDataURL(value);
    return () => reader.abort();
  }, [value]);

  useEffect(() => {
    if (!value && inputRef.current) inputRef.current.value = '';
  }, [value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onChange(file);
  };

  return (
    <div className={clsx(css.root, className)}>
      <input
        ref={inputRef}
        id={inputId}
        type='file'
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        className='visually-hidden'
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />

      {previewUrl ? (
        <>
          <img src={previewUrl} alt='Recipe preview' className={css.preview} />
          <label htmlFor={inputId} className={css.link}>
            Upload another photo
          </label>
        </>
      ) : (
        <label
          htmlFor={inputId}
          className={clsx(css.dropzone, error && css.invalid)}
        >
          <div className={css.frame}>
            <Icon name='upload' size={24} />
          </div>

          <span className={css.link}>Upload a photo</span>
        </label>
      )}

      <FieldError id={errorId} message={error} />
    </div>
  );
}
