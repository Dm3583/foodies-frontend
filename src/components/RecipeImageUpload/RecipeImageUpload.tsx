import { useId, useState } from 'react';
import clsx from 'clsx';
import FieldError from '../FieldError/FieldError';
import Icon from '../Icon/Icon';
import ImageUpload from '../ImageUpload/ImageUpload';
import css from './RecipeImageUpload.module.css';

interface RecipeImageUploadProps {
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  className?: string;
  // Edit mode: the recipe's current photo, shown until a new file is chosen
  initialPreviewUrl?: string | null;
}

export default function RecipeImageUpload({
  value,
  onChange,
  error,
  className,
  initialPreviewUrl,
}: RecipeImageUploadProps) {
  const errorId = useId();
  const [fileError, setFileError] = useState<string | null>(null);
  const message = fileError ?? error;

  // A photo is present when a new file is chosen or the recipe already has one
  const hasImage = Boolean(value || initialPreviewUrl);

  const handleSelect = (file: File) => {
    setFileError(null);
    onChange(file);
  };

  return (
    <div className={clsx(css.root, className)}>
      <ImageUpload
        enableDragAndDrop
        dropzoneClassName={css.dropArea}
        dragActiveClassName={css.dragActive}
        onSelect={handleSelect}
        onError={setFileError}
        inputLabel='Recipe photo'
        buttonLabel={hasImage ? 'Upload another photo' : 'Upload a photo'}
        buttonClassName={
          hasImage ? css.link : clsx(css.dropzone, message && css.invalid)
        }
        buttonContent={
          hasImage ? (
            'Upload another photo'
          ) : (
            <>
              <span className={css.frame}>
                <Icon name='upload' size={24} />
              </span>
              <span className={css.link}>Upload a photo</span>
            </>
          )
        }
      >
        {(previewUrl) => {
          const src = (value && previewUrl) || initialPreviewUrl;
          return (
            src && (
              <img src={src} alt='Recipe preview' className={css.preview} />
            )
          );
        }}
      </ImageUpload>

      <FieldError id={errorId} message={message} />
    </div>
  );
}
