import { SITE_NAME, SITE_URL } from '../../constants/seo';
import { toAbsoluteUrl, toMetaDescription } from '../../hooks/usePageMeta';
import type { RecipeDetails } from '../../types/recipe';

const toSteps = (instructions: string) =>
  instructions
    .split(/\r?\n+/)
    .map((line) => line.replace(/^\s*(?:step\s*)?\d+[.):-]?\s*/i, '').trim())
    .filter(Boolean)
    .map((text) => ({ '@type': 'HowToStep', text }));

export function buildRecipeJsonLd(recipe: RecipeDetails) {
  const url = `${SITE_URL}/recipe/${recipe.id}`;

  const recipeLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    '@id': `${url}#recipe`,
    url,
    'name': recipe.title,
    'description': toMetaDescription(recipe.description || recipe.title),
    ...(recipe.thumb && { image: [toAbsoluteUrl(recipe.thumb)] }),
    'author': { '@type': 'Person', 'name': recipe.owner.name },
    'publisher': {
      '@type': 'Organization',
      'name': SITE_NAME,
      'url': SITE_URL,
    },
    'recipeCategory': recipe.category.name,
    'recipeCuisine': recipe.area.name,
    'keywords': [recipe.category.name, recipe.area.name].join(', '),
    ...(recipe.time > 0 && { totalTime: `PT${recipe.time}M` }),
    'recipeIngredient': recipe.ingredients.map(({ name, measure }) =>
      [measure, name].filter(Boolean).join(' ').trim(),
    ),
    'recipeInstructions': toSteps(recipe.instructions),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': recipe.category.name,
        'item': `${SITE_URL}/?category=${encodeURIComponent(recipe.category.id)}`,
      },
      { '@type': 'ListItem', 'position': 3, 'name': recipe.title, 'item': url },
    ],
  };

  return [recipeLd, breadcrumbLd];
}
