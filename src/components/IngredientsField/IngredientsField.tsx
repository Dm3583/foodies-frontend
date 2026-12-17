import { useId, useState, type KeyboardEvent } from 'react';
import Button from '../Button/Button';
import FieldError from '../FieldError/FieldError';
import Icon from '../Icon/Icon';
import IngredientsList from '../IngredientsList/IngredientsList';
import SelectField, { type SelectOption } from '../SelectField/SelectField';
import UnderlineInput from '../UnderlineInput/UnderlineInput';
import type { Ingredient, RecipeIngredient } from '../../types/ingredient';
import { MEASURE_MAX } from '../../constants/recipe';
import css from './IngredientsField.module.css';

interface IngredientsFieldProps {
  options: Ingredient[];
  isLoading?: boolean;
  value: RecipeIngredient[];
  onChange: (list: RecipeIngredient[]) => void;
  error?: string;
}

interface DraftErrors {
  ingredient?: string;
  measure?: string;
}

export default function IngredientsField({
  options,
  isLoading = false,
  value,
  onChange,
  error,
}: IngredientsFieldProps) {
  const titleId = useId();
  const errorId = useId();
  const [ingredientId, setIngredientId] = useState('');
  const [measure, setMeasure] = useState('');
  const [draftErrors, setDraftErrors] = useState<DraftErrors>({});

  const selectOptions: SelectOption[] = options
    .filter(({ id }) => !value.some((item) => item.id === id))
    .map(({ id, name }) => ({ value: id, label: name }));

  const handleAdd = () => {
    const ingredient = options.find(({ id }) => id === ingredientId);
    const trimmed = measure.trim();

    const errors: DraftErrors = {
      ingredient: ingredient ? undefined : 'Select an ingredient',
      measure: !trimmed
        ? 'Enter the quantity'
        : trimmed.length > MEASURE_MAX
          ? `Maximum ${MEASURE_MAX} characters`
          : undefined,
    };

    if (!ingredient || errors.measure) {
      setDraftErrors(errors);
      return;
    }

    onChange([...value, { ...ingredient, measure: trimmed }]);
    setIngredientId('');
    setMeasure('');
    setDraftErrors({});
  };

  const handleRemove = (id: string) => {
    onChange(value.filter((item) => item.id !== id));
  };

  const handleMeasureKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAdd();
    }
  };

  return (
    <div
      className={css.field}
      role='group'
      aria-labelledby={titleId}
      aria-describedby={error ? errorId : undefined}
    >
      <h3 id={titleId} className={css.title}>
        Ingredients
      </h3>

      <div className={css.row}>
        <SelectField
          className={css.select}
          label='Ingredient'
          searchable
          options={selectOptions}
          value={ingredientId}
          onChange={(id) => {
            setIngredientId(id);
            setDraftErrors((prev) => ({ ...prev, ingredient: undefined }));
          }}
          placeholder={isLoading ? 'Loading…' : 'Add the ingredient'}
          disabled={isLoading}
          error={draftErrors.ingredient}
        />

        <UnderlineInput
          wrapperClassName={css.measure}
          className={css.measureInput}
          label='Quantity'
          placeholder='Enter quantity'
          value={measure}
          maxLength={MEASURE_MAX}
          onChange={(event) => {
            setMeasure(event.target.value);
            setDraftErrors((prev) => ({ ...prev, measure: undefined }));
          }}
          onKeyDown={handleMeasureKeyDown}
          error={draftErrors.measure}
        />
      </div>

      <Button
        className={css.addButton}
        variant='outline'
        size='lgCompact'
        onClick={handleAdd}
      >
        Add ingredient
        <Icon name='plus' size={20} />
      </Button>

      <IngredientsList
        className={css.list}
        ingredients={value}
        onRemove={handleRemove}
      />

      <FieldError id={errorId} message={error} />
    </div>
  );
}
