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
}

export default function RecipeImageUpload({
  value,
  onChange,
  error,
  className,
}: RecipeImageUploadProps) {
  const errorId = useId();
  const [fileError, setFileError] = useState<string | null>(null);
  const message = fileError ?? error;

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
        buttonLabel={value ? 'Upload another photo' : 'Upload a photo'}
        buttonClassName={
          value ? css.link : clsx(css.dropzone, message && css.invalid)
        }
        buttonContent={
          value ? (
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
        {(previewUrl) =>
          value &&
          previewUrl && (
            <img
              src={previewUrl}
              alt='Recipe preview'
              className={css.preview}
            />
          )
        }
      </ImageUpload>

      <FieldError id={errorId} message={message} />
    </div>
  );
}
