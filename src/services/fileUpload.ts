const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export const IMAGE_UPLOAD_ACCEPT = IMAGE_MIME_TYPES.join(',');

export function getImageValidationError(file: File): string | null {
  if (!IMAGE_MIME_TYPES.includes(file.type)) {
    return 'Only JPEG, PNG and WebP images are allowed.';
  }
  if (file.size === 0) {
    return 'Please select a non-empty image.';
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return 'Image is too large. Maximum size is 5 MiB.';
  }
  return null;
}
