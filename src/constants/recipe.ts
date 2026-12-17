// Limits of the Add recipe form — the same as on the backend (POST /api/recipes)

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_SIZE_MB = 5;

export const DESCRIPTION_MAX = 200;
export const INSTRUCTIONS_MAX = 1000;

export const MEASURE_MAX = 50;

/** Cooking time in minutes: −/+ step 5 */
export const TIME_STEP = 5;
export const TIME_MIN = 1;
export const TIME_MAX = 1440;
/** Starting value for a new recipe */
export const TIME_DEFAULT = 5;
