import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import {
  getImageValidationError,
  IMAGE_UPLOAD_ACCEPT,
} from '../../services/fileUpload';

interface ImageUploadProps {
  onSelect: (file: File) => void;
  onError?: (message: string) => void;
  disabled?: boolean;
  busy?: boolean;
  inputLabel?: string;
  buttonLabel: string;
  buttonContent: ReactNode;
  buttonClassName?: string;
  children?: (previewUrl: string | null) => ReactNode;
}

export default function ImageUpload({
  onSelect,
  onError,
  disabled = false,
  busy = false,
  inputLabel = 'Select image',
  buttonLabel,
  buttonContent,
  buttonClassName,
  children,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file || disabled) return;

    const error = getImageValidationError(file);
    if (error) {
      onError?.(error);
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));
    onSelect(file);
  };

  return (
    <>
      {children?.(previewUrl)}
      <input
        ref={inputRef}
        type='file'
        accept={IMAGE_UPLOAD_ACCEPT}
        aria-label={inputLabel}
        hidden
        disabled={disabled}
        onChange={handleChange}
      />
      <button
        type='button'
        className={buttonClassName}
        aria-label={buttonLabel}
        aria-busy={busy}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        {buttonContent}
      </button>
    </>
  );
}
