import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, ReactNode } from 'react';
import clsx from 'clsx';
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
  enableDragAndDrop?: boolean;
  dropzoneClassName?: string;
  dragActiveClassName?: string;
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
  enableDragAndDrop = false,
  dropzoneClassName,
  dragActiveClassName,
  children,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleFile = (file: File) => {
    if (disabled) return;

    const error = getImageValidationError(file);
    if (error) {
      onError?.(error);
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));
    onSelect(file);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';

    if (file) handleFile(file);
  };

  const containsFiles = (event: DragEvent<HTMLDivElement>) =>
    Array.from(event.dataTransfer.types).includes('Files');

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    if (!containsFiles(event)) return;

    event.preventDefault();
    event.stopPropagation();

    if (disabled || busy) return;

    dragDepth.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (!containsFiles(event)) return;

    event.preventDefault();
    event.stopPropagation();

    event.dataTransfer.dropEffect = disabled || busy ? 'none' : 'copy';
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    dragDepth.current = Math.max(0, dragDepth.current - 1);

    if (dragDepth.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    dragDepth.current = 0;
    setIsDragging(false);

    if (disabled || busy) return;

    const files = event.dataTransfer.files;

    if (files.length > 1) {
      onError?.('Please select only one image.');
      return;
    }

    const file = files[0];

    if (file) handleFile(file);
  };

  const content = (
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

  if (!enableDragAndDrop) {
    return content;
  }

  return (
    <div
      className={clsx(
        dropzoneClassName,
        isDragging && !disabled && !busy && dragActiveClassName,
      )}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {content}
    </div>
  );
}
