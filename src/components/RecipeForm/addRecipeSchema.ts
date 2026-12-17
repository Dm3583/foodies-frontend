import * as Yup from 'yup';
import type { RecipeIngredient } from '../../types/ingredient';
import type { RecipeDetails } from '../../types/recipe';
import {
  ACCEPTED_IMAGE_TYPES,
  DESCRIPTION_MAX,
  INSTRUCTIONS_MAX,
  MAX_IMAGE_SIZE_MB,
  MEASURE_MAX,
  TIME_DEFAULT,
  TIME_MAX,
  TIME_MIN,
} from '../../constants/recipe';

export interface AddRecipeValues {
  thumb: File | null;
  title: string;
  description: string;
  category: string;
  area: string;
  time: number;
  ingredients: RecipeIngredient[];
  instructions: string;
}

export const initialValues: AddRecipeValues = {
  thumb: null,
  title: '',
  description: '',
  category: '',
  area: '',
  time: TIME_DEFAULT,
  ingredients: [],
  instructions: '',
};

export const addRecipeSchema: Yup.ObjectSchema<AddRecipeValues> = Yup.object({
  thumb: Yup.mixed<File>()
    .nullable()
    .defined()
    .test('required', 'Upload a photo of the dish', (file) => Boolean(file))
    .test(
      'fileType',
      'Only JPEG, PNG and WebP images are allowed',
      (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
    )
    .test(
      'fileSize',
      `The photo must be smaller than ${MAX_IMAGE_SIZE_MB} MB`,
      (file) => !file || file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024,
    ),
  title: Yup.string()
    .trim()
    .min(2, 'At least 2 characters')
    .max(100, 'Maximum 100 characters')
    .required('Enter the name of the recipe'),
  description: Yup.string()
    .trim()
    .max(DESCRIPTION_MAX, `Maximum ${DESCRIPTION_MAX} characters`)
    .required('Enter a description of the dish'),
  category: Yup.string().required('Select a category'),
  area: Yup.string().required('Select an area'),
  time: Yup.number()
    .integer()
    .min(TIME_MIN, `At least ${TIME_MIN} minute${TIME_MIN === 1 ? '' : 's'}`)
    .max(TIME_MAX, 'Too long')
    .required(),
  ingredients: Yup.array()
    .of(
      Yup.object({
        id: Yup.string().required(),
        name: Yup.string().required(),
        img: Yup.string().nullable().defined(),
        measure: Yup.string()
          .trim()
          .min(1, 'Enter the quantity')
          .max(MEASURE_MAX, `Maximum ${MEASURE_MAX} characters`)
          .required('Enter the quantity'),
      }),
    )
    .min(1, 'Add at least one ingredient')
    .required(),
  instructions: Yup.string()
    .trim()
    .max(INSTRUCTIONS_MAX, `Maximum ${INSTRUCTIONS_MAX} characters`)
    .required('Enter the recipe preparation'),
});

export const editRecipeSchema: Yup.ObjectSchema<AddRecipeValues> =
  addRecipeSchema.shape({
    thumb: Yup.mixed<File>()
      .nullable()
      .defined()
      .test(
        'fileType',
        'Only JPEG, PNG and WebP images are allowed',
        (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
      )
      .test(
        'fileSize',
        `The photo must be smaller than ${MAX_IMAGE_SIZE_MB} MB`,
        (file) => !file || file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024,
      ),
  });

export function recipeToFormValues(recipe: RecipeDetails): AddRecipeValues {
  return {
    thumb: null,
    title: recipe.title,
    description: recipe.description,
    category: recipe.category.id,
    area: recipe.area.id,
    time: recipe.time,
    ingredients: recipe.ingredients.map(({ id, name, img, measure }) => ({
      id,
      name,
      img,
      measure,
    })),
    instructions: recipe.instructions,
  };
}

export function toRecipeFormData(values: AddRecipeValues): FormData {
  const formData = new FormData();

  formData.append('title', values.title.trim());
  formData.append('description', values.description.trim());
  formData.append('instructions', values.instructions.trim());
  formData.append('time', String(values.time));
  formData.append('category', values.category);
  formData.append('area', values.area);
  formData.append(
    'ingredients',
    JSON.stringify(
      values.ingredients.map(({ id, measure }) => ({ id, measure })),
    ),
  );
  if (values.thumb) formData.append('thumb', values.thumb);

  return formData;
}
