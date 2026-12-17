import { useEffect } from 'react';
import { useAreasStore } from '../../store/areasStore';
import { useIngredientsStore } from '../../store/ingredientsStore';
import type { RecipeFiltersValue } from '../../types/recipe';
import SelectField, { type SelectOption } from '../SelectField/SelectField';
import css from './RecipeFilters.module.css';

interface RecipeFiltersProps {
  value: RecipeFiltersValue;
  onChange: (next: RecipeFiltersValue) => void;
}

const ALL = '';

const withReset = (
  options: SelectOption[],
  selected: string | null,
  label: string,
): SelectOption[] =>
  selected === null ? options : [{ value: ALL, label }, ...options];

export default function RecipeFilters({ value, onChange }: RecipeFiltersProps) {
  const ingredients = useIngredientsStore((state) => state.ingredients);
  const loadIngredients = useIngredientsStore((state) => state.loadIngredients);
  const areas = useAreasStore((state) => state.areas);
  const loadAreas = useAreasStore((state) => state.loadAreas);

  useEffect(() => {
    void loadIngredients();
    void loadAreas();
  }, [loadIngredients, loadAreas]);

  const ingredientOptions = withReset(
    ingredients.map(({ id, name }) => ({ value: id, label: name })),
    value.ingredient,
    'All ingredients',
  );
  const areaOptions = withReset(
    areas.map(({ id, name }) => ({ value: id, label: name })),
    value.area,
    'All areas',
  );

  const change = (key: keyof RecipeFiltersValue, id: string) => {
    const next = id === ALL ? null : id;
    if (next !== value[key]) onChange({ ...value, [key]: next });
  };

  return (
    <div className={css.filters}>
      <SelectField
        label='Filter by ingredient'
        searchable
        options={ingredientOptions}
        value={value.ingredient ?? ALL}
        onChange={(id) => change('ingredient', id)}
        placeholder='Ingredients'
        className={css.field}
      />
      <SelectField
        label='Filter by area'
        searchable
        options={areaOptions}
        value={value.area ?? ALL}
        onChange={(id) => change('area', id)}
        placeholder='Area'
        className={css.field}
      />
    </div>
  );
}
