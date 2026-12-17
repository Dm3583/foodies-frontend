import { useEffect, useRef, useState } from 'react';
import { Form, Formik, type FormikHelpers } from 'formik';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import CookingTimeField from '../CookingTimeField/CookingTimeField';
import CounterTextarea from '../CounterTextarea/CounterTextarea';
import FieldError from '../FieldError/FieldError';
import IconButton from '../IconButton/IconButton';
import IngredientsField from '../IngredientsField/IngredientsField';
import RecipeImageUpload from '../RecipeImageUpload/RecipeImageUpload';
import SelectField from '../SelectField/SelectField';
import { createRecipe, updateRecipe } from '../../services/recipesApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import type { RecipeDetails } from '../../types/recipe';
import { useAreasStore } from '../../store/areasStore';
import { useAuthStore } from '../../store/authStore';
import { useCategoriesStore } from '../../store/categoriesStore';
import { useIngredientsStore } from '../../store/ingredientsStore';
import { DESCRIPTION_MAX, INSTRUCTIONS_MAX } from '../../constants/recipe';
import {
  addRecipeSchema,
  editRecipeSchema,
  initialValues,
  recipeToFormValues,
  toRecipeFormData,
  type AddRecipeValues,
} from './addRecipeSchema';
import css from './RecipeForm.module.css';

interface RecipeFormProps {
  recipe?: RecipeDetails;
}

export default function RecipeForm({ recipe }: RecipeFormProps) {
  const navigate = useNavigate();
  const isEdit = Boolean(recipe);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const { categories, loadCategories } = useCategoriesStore();
  const { areas, loadAreas } = useAreasStore();
  const {
    ingredients,
    isLoading: ingredientsLoading,
    loadIngredients,
  } = useIngredientsStore();

  const [resetKey, setResetKey] = useState(0);
  // Blocks a second submit (double click / Enter) while the request is running.
  const isSendingRef = useRef(false);

  useEffect(() => {
    void loadCategories();
    void loadAreas();
    void loadIngredients();
  }, [loadCategories, loadAreas, loadIngredients]);

  const categoryOptions = categories.map(({ id, name }) => ({
    value: id,
    label: name,
  }));
  const areaOptions = areas.map(({ id, name }) => ({ value: id, label: name }));

  const handleSubmit = async (
    values: AddRecipeValues,
    { setSubmitting }: FormikHelpers<AddRecipeValues>,
  ) => {
    if (isSendingRef.current) return;
    isSendingRef.current = true;

    try {
      const formData = toRecipeFormData(values);
      const saved = recipe
        ? await updateRecipe(recipe.id, formData)
        : await createRecipe(formData);
      toast.success(isEdit ? 'Recipe updated!' : 'Recipe published!');
      navigate(`/recipe/${saved.id}`);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        clearAuth();
        toast.error('Your session has expired. Please sign in again.');
        navigate('/');
        return;
      }
      toast.error(
        getErrorMessage(
          error,
          isEdit
            ? 'Failed to update the recipe.'
            : 'Failed to publish the recipe.',
        ),
      );
      setSubmitting(false);
    } finally {
      isSendingRef.current = false;
    }
  };

  return (
    <Formik<AddRecipeValues>
      initialValues={recipe ? recipeToFormValues(recipe) : initialValues}
      validationSchema={isEdit ? editRecipeSchema : addRecipeSchema}
      onSubmit={handleSubmit}
    >
      {({
        values,
        errors,
        touched,
        submitCount,
        isSubmitting,
        handleChange,
        handleBlur,
        setFieldValue,
        setFieldTouched,
        resetForm,
        dirty,
      }) => {
        const errorOf = (name: keyof AddRecipeValues) => {
          const message = errors[name];
          return (touched[name] || submitCount > 0) &&
            typeof message === 'string'
            ? message
            : undefined;
        };

        const handleClear = () => {
          resetForm();
          setResetKey((key) => key + 1);
        };

        return (
          <Form className={css.form} noValidate>
            <RecipeImageUpload
              key={resetKey}
              value={values.thumb}
              onChange={(file) => {
                void setFieldValue('thumb', file);
                void setFieldTouched('thumb', true, false);
              }}
              error={errorOf('thumb')}
              className={css.photo}
              initialPreviewUrl={recipe?.thumb}
            />

            <div className={css.fields}>
              <div className={css.nameGroup}>
                <label htmlFor='recipe-title' className='visually-hidden'>
                  The name of the recipe
                </label>
                <div>
                  <input
                    id='recipe-title'
                    name='title'
                    className={css.title}
                    placeholder='The name of the recipe'
                    maxLength={100}
                    value={values.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errorOf('title'))}
                    aria-describedby={
                      errorOf('title') ? 'recipe-title-error' : undefined
                    }
                  />
                  <FieldError
                    id='recipe-title-error'
                    message={errorOf('title')}
                  />
                </div>

                <CounterTextarea
                  name='description'
                  label='Description'
                  placeholder='Enter a description of the dish'
                  maxLength={DESCRIPTION_MAX}
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errorOf('description')}
                />
              </div>

              <div className={css.block}>
                <div className={css.row}>
                  <SelectField
                    label='Category'
                    showLabel
                    searchable
                    options={categoryOptions}
                    value={values.category}
                    onChange={(id) => void setFieldValue('category', id)}
                    onBlur={() => void setFieldTouched('category')}
                    placeholder='Select a category'
                    error={errorOf('category')}
                    className={css.category}
                  />
                  <CookingTimeField
                    value={values.time}
                    onChange={(time) => {
                      void setFieldTouched('time', true, false);
                      void setFieldValue('time', time);
                    }}
                    isPlaceholder={!touched.time}
                  />
                </div>

                <SelectField
                  label='Area'
                  showLabel
                  searchable
                  options={areaOptions}
                  value={values.area}
                  onChange={(id) => void setFieldValue('area', id)}
                  onBlur={() => void setFieldTouched('area')}
                  placeholder='Area'
                  error={errorOf('area')}
                  className={css.area}
                />

                <IngredientsField
                  key={resetKey}
                  options={ingredients}
                  isLoading={ingredientsLoading}
                  value={values.ingredients}
                  onChange={(list) => {
                    void setFieldValue('ingredients', list);
                    void setFieldTouched('ingredients', true, false);
                  }}
                  error={errorOf('ingredients')}
                />
              </div>

              <CounterTextarea
                name='instructions'
                label='Recipe preparation'
                showLabel
                placeholder='Enter recipe'
                maxLength={INSTRUCTIONS_MAX}
                value={values.instructions}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errorOf('instructions')}
                wrapperClassName={css.instructions}
              />

              <div className={css.actions}>
                <IconButton
                  icon='trash'
                  aria-label='Clear the form'
                  onClick={handleClear}
                  disabled={!dirty || isSubmitting}
                />
                <Button type='submit' disabled={isSubmitting}>
                  {isEdit
                    ? isSubmitting
                      ? 'Saving…'
                      : 'Save changes'
                    : isSubmitting
                      ? 'Publishing…'
                      : 'Publish'}
                </Button>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
