import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_MB } from '../constants/recipe';

export const IMAGE_UPLOAD_ACCEPT = ACCEPTED_IMAGE_TYPES.join(',');

export function getImageValidationError(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return 'Only JPEG, PNG and WebP images are allowed.';
  }
  if (file.size === 0) {
    return 'Please select a non-empty image.';
  }
  if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    return `Image is too large. Maximum size is ${MAX_IMAGE_SIZE_MB} MB.`;
  }
  return null;
}
