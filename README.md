# Foodies — Frontend

> 🇺🇦 Українська версія: [README.uk.md](README.uk.md)

## About

**Foodies** is a recipe-sharing web app. Anyone can browse and search recipes
by category, region and ingredient, open a recipe for its ingredients and
step-by-step instructions, and discover popular recipes and other cooks.
Registered users can publish their own recipes with a photo, edit and delete
them, save recipes to favorites, follow other users and manage their profile.

This repository holds the **frontend** — a single-page React (Vite) application
that consumes the Foodies backend REST API.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** (with the React Compiler enabled)
- **react-router-dom** — routing with **lazy-loaded** pages
- **zustand** (with `persist`) — state management (`src/store`)
- **axios** — HTTP client (`src/services`)
- **formik** + **yup** — forms and validation
- **react-hot-toast** — notifications
- **modern-normalize** — CSS reset
- **Mulish** — web font (self-hosted, see `src/styles/fonts.css`)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.template .env   # then fill in the values

# 3. Start the dev server
npm run dev
```

## Deployment

- **Live app:** https://foodies-frontend-9avf.vercel.app/
- Hosted on **Vercel**. Pushes to the production branch are built and deployed
  automatically; the SPA routing fallback lives in `vercel.json`.
- Production build: `npm run build` (static output in `dist/`, servable by any
  static host).
- Set `VITE_API_URL` to the deployed backend — see
  [Environment variables](#environment-variables). The live app talks to
  `https://foodies-backend-rmrl.onrender.com/api`.

## Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start the Vite dev server     |
| `npm run build`   | Type-check and build for prod |
| `npm run preview` | Preview the production build  |
| `npm run lint`    | Run ESLint                    |

## Project structure

```
src/
├─ assets/            # static images (optimized by the bundler)
├─ components/        # reusable UI components (one folder each)
│  ├─ App/            # routes (lazy loaded)
│  ├─ Layout/         # shared layout with <Outlet />
│  ├─ Modal/          # portal-based modal (see below)
│  ├─ Loader/
│  └─ ...             # Header, Footer, RecipeCard, and the rest of the UI
├─ pages/             # route pages (Home, Recipe, AddRecipe, EditRecipe, User, NotFound)
├─ hooks/             # reusable React hooks
├─ store/             # zustand stores
├─ services/          # axios client and API calls
├─ constants/         # app-wide constants (breakpoints, ...)
├─ styles/            # global CSS: design tokens (variables.css), fonts (fonts.css)
├─ types/             # shared TypeScript types
├─ index.css          # global styles + token imports
└─ main.tsx           # entry point
```

Every component and page lives in its own folder as `Name/Name.tsx` +
`Name/Name.module.css`. Components with a loading state keep their skeleton in a
nested `Name/NameSkeleton/` folder.

### Modal (portal)

`components/Modal` renders its children into the `#modal-root` node declared in
`index.html` via `createPortal`. It closes on the close button, `Escape` and a
backdrop click, locks body scroll while open (without a layout shift), keeps
keyboard focus inside the dialog and returns it to the trigger on close. Sizes
follow Figma: 343px / padding 60×30 on mobile, 560px / padding 80 from 768px.

| Prop             | Type         | Description                                   |
| ---------------- | ------------ | --------------------------------------------- |
| `children`       | `ReactNode`  | modal content                                 |
| `onClose`        | `() => void` | called on close button, `Escape` and backdrop |
| `ariaLabelledBy` | `string`     | id of the content heading (preferred)         |
| `ariaLabel`      | `string`     | accessible name when there is no heading      |
| `className`      | `string`     | extra class for the dialog box                |

```tsx
import Modal from '../Modal/Modal';

{
  isOpen && (
    <Modal onClose={() => setIsOpen(false)} ariaLabelledBy='sign-in-title'>
      <h2 id='sign-in-title'>Sign in</h2>
      <SignInForm />
    </Modal>
  );
}
```

### IngredientCard, IngredientsList

Shared ingredient display for `RecipePage` (view) and `AddRecipeForm` (with
removal). Data comes through props, the cards make no API calls. When `img` is
empty or fails to load, a placeholder image is shown. Sizes follow Figma:
75px image box / 14px text on mobile, 90px / 16px from 768px.

| Component         | Props                                                         | Purpose                                                         |
| ----------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| `IngredientCard`  | `name`, `img`, `measure`, `onRemove`, `className`             | one ingredient; `onRemove` adds the remove button in the corner |
| `IngredientsList` | `ingredients` (`RecipeIngredient[]`), `onRemove`, `className` | list of cards; renders nothing for an empty array               |

`RecipeIngredient` (`types/ingredient.ts`) matches an item of
`GET /api/recipes/:id` → `ingredients`: `{ id, name, img, measure }`.

```tsx
import IngredientsList from '../IngredientsList/IngredientsList';

<IngredientsList ingredients={recipe.ingredients} />

<IngredientsList
  ingredients={ingredients}
  onRemove={(id) => setIngredients((prev) => prev.filter((item) => item.id !== id))}
/>
```

### MainTitle, Subtitle, PathInfo

Shared page and section headings plus the breadcrumbs shown above them. The
components carry no outer margins — spacing comes from the parent (Figma: 16px
between title and subtitle on mobile, 20px from 768px; 32 / 40px below the
breadcrumbs).

| Component   | Props                                                                    | Renders                                               |
| ----------- | ------------------------------------------------------------------------ | ----------------------------------------------------- |
| `MainTitle` | `children`, `as` (`h1` \| `h2` \| `h3`, default `h2`), `id`, `className` | heading 28/32 → 40/44, uppercase                      |
| `Subtitle`  | `children`, `id`, `className`                                            | `<p>` 14/20 → 16/24, `--color-text-secondary`         |
| `PathInfo`  | `current`, `className`                                                   | `<nav aria-label="Breadcrumbs">`: Home link / current |

```tsx
import MainTitle from '../../components/MainTitle/MainTitle';
import Subtitle from '../../components/Subtitle/Subtitle';
import PathInfo from '../../components/PathInfo/PathInfo';

<PathInfo current='Add recipe' />
<MainTitle as='h1'>Add recipe</MainTitle>
<Subtitle>Reveal your culinary art, share your favorite recipe…</Subtitle>
```

### AuthorInfo

Recipe author: avatar and name, for `RecipeCard` and `RecipeMainInfo`. A
signed-in user gets a link to `/user/:id`; a guest gets a button that opens
`SignInModal`, and after a successful sign-in the author's profile opens. With
no avatar (or a broken link) the first letter of the name is shown.

| Prop        | Type                                                   | Description                                                                                |
| ----------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `author`    | `{ id: string; name: string; avatar: string \| null }` | `owner` from the recipe API can be passed as is                                            |
| `variant`   | `'card' \| 'details'`                                  | `card` (default): 32/40px avatar and the name; `details`: 32/50px avatar and "Created by:" |
| `className` | `string`                                               | extra class for the root element                                                           |

```tsx
import AuthorInfo from '../AuthorInfo/AuthorInfo';

<AuthorInfo author={recipe.owner} />
<AuthorInfo author={recipe.owner} variant='details' />
```

### Avatar, ImageUpload

`Avatar` — a round user photo. With no photo (or a broken link) a default
image is shown. Sizes follow the design: `small` 32/40px (author in a card),
`medium` 32/50px (header, recipe details), `large` 80/120px (profile).

| Prop        | Type                             | Description                      |
| ----------- | -------------------------------- | -------------------------------- |
| `src`       | `string \| null`                 | photo URL; empty → default image |
| `size`      | `'small' \| 'medium' \| 'large'` | default `medium`                 |
| `alt`       | `string`                         | empty by default (decorative)    |
| `className` | `string`                         | extra class                      |

`ImageUpload` — picks an image from the device. It checks the type (JPEG, PNG,
WebP) and the size (up to 5 MB, limits from `src/constants/recipe.ts`, the
same as on the backend), shows a preview of the picked file and frees its
temporary URL after a replacement or unmount. It makes no API requests: the
file goes to `onSelect`.

| Prop              | Type                                        | Description                               |
| ----------------- | ------------------------------------------- | ----------------------------------------- |
| `onSelect`        | `(file: File) => void`                      | a valid file was picked                   |
| `onError`         | `(message: string) => void`                 | the file was rejected, with the reason    |
| `buttonLabel`     | `string`                                    | accessible name of the pick button        |
| `buttonContent`   | `ReactNode`                                 | content of the pick button                |
| `buttonClassName` | `string`                                    | class of the pick button                  |
| `disabled`        | `boolean`                                   | blocks picking                            |
| `busy`            | `boolean`                                   | `aria-busy` on the button while uploading |
| `inputLabel`      | `string`                                    | accessible name of the file input         |
| `children`        | `(previewUrl: string \| null) => ReactNode` | renders the preview of the picked file    |

```tsx
import Avatar from '../Avatar/Avatar';
import ImageUpload from '../ImageUpload/ImageUpload';

<Avatar src={user.avatar} size='large' />

<ImageUpload
  onSelect={uploadAvatar}
  onError={notify.error}
  buttonLabel='Change avatar'
  buttonContent={<Icon name='plus' size={18} />}
>
  {(previewUrl) => <Avatar src={previewUrl ?? user.avatar} size='large' />}
</ImageUpload>
```

### Loader, Notification, EmptyState

Shared UI states: loading, operation result and "no data".

| Component      | Props                                                                                                       | Use                                                                                                                   |
| -------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `Loader`       | `variant` (`block` \| `inline` \| `overlay`), `size` (`small` \| `medium` \| `large`), `label`, `className` | `block` — centered in a section, `inline` — inside a button (takes the text color), `overlay` — covers the whole page |
| `Notification` | `type` (`success` \| `error` \| `info`), `message`, `isVisible`, `onClose`, `className`                     | notification card; shown as a toast through `notify`                                                                  |
| `EmptyState`   | `children`, `className`                                                                                     | centered text when a list has no data                                                                                 |

Show a notification from anywhere (the `Toaster` is already mounted in `App`).
The same message is not stacked twice:

```tsx
import { notify } from '../Notification/notify';

notify.success('Recipe added to favorites');
notify.error('Failed to load categories. Please try again.');
notify.info('You are already following this user');
```

```tsx
import Loader from '../Loader/Loader';
import EmptyState from '../EmptyState/EmptyState';

{
  isLoading && <Loader />;
}

<Button type='submit' disabled={isSubmitting}>
  {isSubmitting ? (
    <Loader variant='inline' size='small' label='Publishing' />
  ) : (
    'Publish'
  )}
</Button>;

{
  !isLoading && recipes.length === 0 && (
    <EmptyState>
      Nothing has been added to your recipes list yet. Please browse our recipes
      and add your favorites for easy access in the future.
    </EmptyState>
  );
}
```

## Styles & design tokens

All design tokens come from the Foodies Figma design and live as CSS custom
properties in [`src/styles/variables.css`](src/styles/variables.css), imported
once at the top of [`src/index.css`](src/index.css). Use the tokens — never
hard-code colors, font sizes, or spacing.

### Colors

| Token           | Value     | Use                           |
| --------------- | --------- | ----------------------------- |
| `--color-black` | `#050505` | primary text, buttons         |
| `--color-dark`  | `#1a1a1a` | input text, secondary text    |
| `--color-gray`  | `#bfbebe` | borders, muted text, disabled |
| `--color-white` | `#ffffff` | background                    |

Semantic aliases: `--color-text`, `--color-text-secondary`,
`--color-text-muted`, `--color-border`, `--color-bg`.

```css
.card {
  color: var(--color-text);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
}
```

### Typography

Font family: **Mulish**, via `--font-family`. The font is self-hosted: the file is in
`public/fonts/` (keep the `Mulish-OFL.txt` license next to it) and is declared in
[`src/styles/fonts.css`](src/styles/fonts.css).
Weights: `--fw-regular` (400), `--fw-medium` (500), `--fw-bold` (700),
`--fw-extrabold` (800). The design uses 500 / 700 / 800 everywhere except the
pagination page numbers, which use 400. Letter-spacing is `-0.02em` on all text
(`--letter-spacing`).

The type scale is **responsive** — the same token changes value at the tablet
breakpoint:

| Style | Token pair                 | Mobile (<768px) | Tablet / Desktop (≥768px) | Weight |
| ----- | -------------------------- | --------------- | ------------------------- | ------ |
| H1    | `--fs-h1` / `--lh-h1`      | 40 / 40         | 90 / 90                   | 800    |
| H2    | `--fs-h2` / `--lh-h2`      | 28 / 32         | 40 / 44                   | 800    |
| H3    | `--fs-h3` / `--lh-h3`      | 24 / 28         | 24 / 28                   | 800    |
| H4    | `--fs-h4` / `--lh-h4`      | 20 / 24         | 20 / 24                   | 800    |
| body  | `--fs-body` / `--lh-body`  | 14 / 20         | 16 / 24                   | 500    |
| small | `--fs-small`/ `--lh-small` | 14 / 18         | 14 / 18                   | 500    |

Ready-made utility classes (defined in `index.css`):
`text-h1`, `text-h2`, `text-h3`, `text-h4`, `text-body`, `text-small`.

```tsx
<h1 className='text-h1'>Foodies</h1>
<p className='text-body'>Description…</p>
```

Or use the raw tokens in a CSS module:

```css
.title {
  font-size: var(--fs-h2);
  line-height: var(--lh-h2);
  font-weight: var(--fw-extrabold);
  letter-spacing: var(--letter-spacing);
}
```

### Breakpoints & container

Design breakpoints (frame widths): **mobile 375 / tablet 768 / desktop 1440**.
Styling is mobile-first; bump up at these min-widths:

| Breakpoint | Min-width | Container padding |
| ---------- | --------- | ----------------- |
| mobile     | —         | 16px              |
| tablet     | 768px     | 32px              |
| desktop    | 1440px    | 80px              |

Content is capped by a `.container` helper class (in `index.css`), centered with
`margin: 0 auto` and the responsive padding (`--container-padding`). Its
max-width is `calc(var(--container-max) + 2 * var(--container-padding))`, so the
content area maxes out at `--container-max` (1280px):

```tsx
<div className='container'>…</div>
```

> CSS media queries must use literal pixel values — the `--breakpoint-*`
> variables are informational only.

For breakpoints in **JavaScript/TypeScript**, use
[`src/constants/breakpoints.ts`](src/constants/breakpoints.ts):

```ts
import { BREAKPOINTS, MEDIA } from '../constants/breakpoints';

const isTablet = window.matchMedia(MEDIA.TABLET_UP).matches;
BREAKPOINTS.DESKTOP; // 1440
```

## Environment variables

All secrets and configuration live in `.env` (git-ignored).
`.env.template` lists every variable required to run the project.
Variables must be prefixed with `VITE_` to be available in the client.

## Working with the repository

`master` is the protected default branch — **you cannot push to it
directly**. All changes go through a pull request.

### Workflow

1. **Branch off `master`** for every task:

   ```bash
   git checkout master
   git pull
   git checkout -b feat/short-description   # or fix/..., chore/...
   ```

2. **Commit your work.** A Husky `pre-commit` hook runs `lint-staged`
   (ESLint `--fix` + Prettier) on staged files and then `type-check`, so a
   commit only lands when the code lints, formats, and type-checks.

3. **Push the branch** and open a pull request into `master`:

   ```bash
   git push -u origin feat/short-description
   ```

4. **Pass the gates.** Before a PR can be merged it must:
   - have a **green CI run** — the `Lint, type-check & build` check must pass
     (see [`.github/workflows/ci.yml`](.github/workflows/ci.yml));
   - get **at least one approving review** from a teammate (you cannot
     approve your own PR);
   - be **up to date with `master`** (merge or rebase the latest `master` in
     if GitHub asks).

5. **Merge** once CI is green and the PR is approved, then delete the branch.

### Before you push — run the same checks CI runs

```bash
npm run format:check   # Prettier
npm run lint           # ESLint
npm run type-check     # tsc
npm run build          # production build
```

These rules are enforced by GitHub branch protection, not by convention —
direct pushes and unreviewed or failing merges are rejected by the server.
