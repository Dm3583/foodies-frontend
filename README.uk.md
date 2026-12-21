# Foodies — Frontend

> 🇬🇧 English version: [README.md](README.md)

## Про проєкт

**Foodies** — вебзастосунок для обміну рецептами. Будь-хто може переглядати й
шукати рецепти за категорією, регіоном та інгредієнтом, відкривати рецепт з його
інгредієнтами та покроковими інструкціями, а також знаходити популярні рецепти й
інших кулінарів. Зареєстровані користувачі можуть публікувати власні рецепти з
фото, редагувати та видаляти їх, зберігати рецепти в обрані, підписуватися на
інших користувачів і керувати профілем.

Цей репозиторій містить **фронтенд** — односторінковий React-застосунок (Vite),
що працює з REST API бекенду Foodies.

## Технологічний стек

- **React 19** + **TypeScript**
- **Vite** (з увімкненим React Compiler)
- **react-router-dom** — маршрутизація з **лінивим завантаженням** сторінок
- **zustand** (з `persist`) — керування станом (`src/store`)
- **axios** — HTTP-клієнт (`src/services`)
- **formik** + **yup** — форми та валідація
- **react-hot-toast** — сповіщення
- **modern-normalize** — скидання CSS
- **Mulish** — вебшрифт (зберігається в проєкті, див. `src/styles/fonts.css`)

## Початок роботи

```bash
# 1. Встановити залежності
npm install

# 2. Створити локальний файл оточення
cp .env.template .env   # далі заповнити значення

# 3. Запустити дев-сервер
npm run dev
```

## Розгортання

- **Живий застосунок:** https://foodies-frontend-9avf.vercel.app/
- Хостинг — **Vercel**. Пуші у продакшн-гілку збираються й деплояться
  автоматично; SPA-фолбек для маршрутизації описано у `vercel.json`.
- Продакшн-збірка: `npm run build` (статика в `dist/`, роздається будь-яким
  статик-хостингом).
- Встанови `VITE_API_URL` на задеплоєний бекенд — див.
  [Змінні оточення](#змінні-оточення). Живий застосунок звертається до
  `https://foodies-backend-rmrl.onrender.com/api`.

## Скрипти

| Команда           | Опис                          |
| ----------------- | ----------------------------- |
| `npm run dev`     | Запустити дев-сервер Vite     |
| `npm run build`   | Перевірка типів і прод-збірка |
| `npm run preview` | Перегляд продакшн-збірки      |
| `npm run lint`    | Запустити ESLint              |

## Структура проєкту

```
src/
├─ assets/            # статичні зображення (оптимізуються бандлером)
├─ components/        # перевикористовувані UI-компоненти (кожен у своїй теці)
│  ├─ App/            # маршрути (ліниве завантаження)
│  ├─ Layout/         # спільний layout з <Outlet />
│  ├─ Modal/          # модалка через портал (див. нижче)
│  ├─ Loader/
│  └─ ...             # Header, Footer, RecipeCard та решта UI
├─ pages/             # сторінки маршрутів (Home, Recipe, AddRecipe, EditRecipe, User, NotFound)
├─ hooks/             # перевикористовувані React-хуки
├─ store/             # стори zustand
├─ services/          # axios-клієнт і виклики API
├─ constants/         # загальні константи (breakpoints, ...)
├─ styles/            # глобальний CSS: дизайн-токени (variables.css), шрифти (fonts.css)
├─ types/             # спільні типи TypeScript
├─ index.css          # глобальні стилі + імпорт токенів
└─ main.tsx           # точка входу
```

Кожен компонент і сторінка живуть у власній теці як `Name/Name.tsx` +
`Name/Name.module.css`. Компоненти зі станом завантаження тримають свій скелетон
у вкладеній теці `Name/NameSkeleton/`.

### Modal (портал)

`components/Modal` рендерить своїх дітей у вузол `#modal-root`, оголошений в
`index.html`, через `createPortal`. Закривається кнопкою закриття, на `Escape` і
клік по бекдропу, блокує прокрутку body поки відкрита (без зсуву сторінки),
утримує фокус клавіатури всередині вікна й повертає його на елемент, що відкрив
модалку. Розміри за Figma: 343px / padding 60×30 на mobile, 560px / padding 80
від 768px.

| Проп             | Тип          | Опис                                       |
| ---------------- | ------------ | ------------------------------------------ |
| `children`       | `ReactNode`  | вміст модалки                              |
| `onClose`        | `() => void` | викликається кнопкою, `Escape` і бекдропом |
| `ariaLabelledBy` | `string`     | id заголовка всередині вмісту (бажано)     |
| `ariaLabel`      | `string`     | доступна назва, якщо заголовка немає       |
| `className`      | `string`     | додатковий клас для вікна                  |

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

Спільне відображення інгредієнтів для `RecipePage` (перегляд) і `AddRecipeForm`
(з видаленням). Дані приходять через пропси, запитів до API в картках немає.
Якщо `img` порожній або не завантажився, показується зображення-заглушка.
Розміри за Figma: рамка 75px і текст 14px на mobile, 90px і 16px від 768px.

| Компонент         | Пропси                                                        | Призначення                                                |
| ----------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| `IngredientCard`  | `name`, `img`, `measure`, `onRemove`, `className`             | один інгредієнт; `onRemove` додає кнопку видалення в кутку |
| `IngredientsList` | `ingredients` (`RecipeIngredient[]`), `onRemove`, `className` | список карток; для порожнього масиву нічого не рендерить   |

`RecipeIngredient` (`types/ingredient.ts`) відповідає елементу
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

Спільні заголовки сторінок і секцій та хлібні крихти над ними. Компоненти не
мають зовнішніх відступів — їх задає батьківський елемент (Figma: 16px між
заголовком і підзаголовком на mobile, 20px від 768px; 32 / 40px під хлібними
крихтами).

| Компонент   | Пропси                                                                            | Що рендерить                                                        |
| ----------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `MainTitle` | `children`, `as` (`h1` \| `h2` \| `h3`, за замовчуванням `h2`), `id`, `className` | заголовок 28/32 → 40/44, uppercase                                  |
| `Subtitle`  | `children`, `id`, `className`                                                     | `<p>` 14/20 → 16/24, `--color-text-secondary`                       |
| `PathInfo`  | `current`, `className`                                                            | `<nav aria-label="Breadcrumbs">`: посилання Home / поточна сторінка |

```tsx
import MainTitle from '../../components/MainTitle/MainTitle';
import Subtitle from '../../components/Subtitle/Subtitle';
import PathInfo from '../../components/PathInfo/PathInfo';

<PathInfo current='Add recipe' />
<MainTitle as='h1'>Add recipe</MainTitle>
<Subtitle>Reveal your culinary art, share your favorite recipe…</Subtitle>
```

### AuthorInfo

Автор рецепта: аватар та імʼя, для `RecipeCard` і `RecipeMainInfo`.
Авторизований користувач отримує посилання на `/user/:id`; гість — кнопку, яка
відкриває `SignInModal`, а після успішного входу відкривається профіль автора.
Якщо аватара немає (або посилання бите), показується перша літера імені.

| Проп        | Тип                                                    | Опис                                                                                         |
| ----------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `author`    | `{ id: string; name: string; avatar: string \| null }` | `owner` з API рецептів можна передати як є                                                   |
| `variant`   | `'card' \| 'details'`                                  | `card` (за замовчуванням): аватар 32/40px та імʼя; `details`: аватар 32/50px і «Created by:» |
| `className` | `string`                                               | додатковий клас для кореневого елемента                                                      |

```tsx
import AuthorInfo from '../AuthorInfo/AuthorInfo';

<AuthorInfo author={recipe.owner} />
<AuthorInfo author={recipe.owner} variant='details' />
```

### Avatar, ImageUpload

`Avatar` — кругле фото користувача. Якщо фото немає (або посилання бите),
показується зображення за замовчуванням. Розміри за макетом: `small` 32/40px
(автор у картці), `medium` 32/50px (хедер, сторінка рецепта), `large` 80/120px
(профіль).

| Проп        | Тип                              | Опис                                      |
| ----------- | -------------------------------- | ----------------------------------------- |
| `src`       | `string \| null`                 | URL фото; порожнє → зображення за замовч. |
| `size`      | `'small' \| 'medium' \| 'large'` | за замовчуванням `medium`                 |
| `alt`       | `string`                         | за замовчуванням порожній (декоративне)   |
| `className` | `string`                         | додатковий клас                           |

`ImageUpload` — вибір зображення з пристрою. Перевіряє тип (JPEG, PNG, WebP) і
розмір (до 5 MB, ліміти з `src/constants/recipe.ts`, як на бекенді), показує
превʼю вибраного файлу і звільняє тимчасовий URL після заміни або
розмонтування. Сам запитів до API не робить: файл передається в `onSelect`.

| Проп              | Тип                                         | Опис                                       |
| ----------------- | ------------------------------------------- | ------------------------------------------ |
| `onSelect`        | `(file: File) => void`                      | вибрано коректний файл                     |
| `onError`         | `(message: string) => void`                 | файл відхилено, з причиною                 |
| `buttonLabel`     | `string`                                    | доступна назва кнопки вибору               |
| `buttonContent`   | `ReactNode`                                 | вміст кнопки вибору                        |
| `buttonClassName` | `string`                                    | клас кнопки вибору                         |
| `disabled`        | `boolean`                                   | блокує вибір                               |
| `busy`            | `boolean`                                   | `aria-busy` на кнопці під час завантаження |
| `inputLabel`      | `string`                                    | доступна назва input файлу                 |
| `children`        | `(previewUrl: string \| null) => ReactNode` | рендерить превʼю вибраного файлу           |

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

Спільні стани інтерфейсу: завантаження, результат операції та «немає даних».

| Компонент      | Пропси                                                                                                      | Призначення                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Loader`       | `variant` (`block` \| `inline` \| `overlay`), `size` (`small` \| `medium` \| `large`), `label`, `className` | `block` — по центру секції, `inline` — у кнопці (бере колір тексту), `overlay` — поверх усієї сторінки |
| `Notification` | `type` (`success` \| `error` \| `info`), `message`, `isVisible`, `onClose`, `className`                     | картка сповіщення; показується як toast через `notify`                                                 |
| `EmptyState`   | `children`, `className`                                                                                     | текст по центру, коли у списку немає даних                                                             |

Показати сповіщення можна з будь-якого місця (`Toaster` уже підключений в
`App`). Однакове повідомлення не дублюється:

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

## Стилі та дизайн-токени

Усі дизайн-токени походять із Figma-дизайну Foodies й живуть як CSS-змінні
в [`src/styles/variables.css`](src/styles/variables.css), що імпортуються один
раз на початку [`src/index.css`](src/index.css). Використовуйте токени — ніколи
не хардкодьте кольори, розміри шрифтів чи відступи.

### Кольори

| Токен           | Значення  | Призначення                        |
| --------------- | --------- | ---------------------------------- |
| `--color-black` | `#050505` | основний текст, кнопки             |
| `--color-dark`  | `#1a1a1a` | текст інпутів, вторинний текст     |
| `--color-gray`  | `#bfbebe` | рамки, приглушений текст, disabled |
| `--color-white` | `#ffffff` | фон                                |

Семантичні аліаси: `--color-text`, `--color-text-secondary`,
`--color-text-muted`, `--color-border`, `--color-bg`.

```css
.card {
  color: var(--color-text);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
}
```

### Типографіка

Сімейство шрифтів: **Mulish**, через `--font-family`. Шрифт зберігається в
проєкті: файл лежить у `public/fonts/` (поруч має лишатися ліцензія
`Mulish-OFL.txt`), а підключений він у
[`src/styles/fonts.css`](src/styles/fonts.css).
Насиченості: `--fw-regular` (400), `--fw-medium` (500),
`--fw-bold` (700), `--fw-extrabold` (800). Дизайн використовує 500 / 700 / 800
всюди, окрім номерів сторінок пагінації, де 400. Міжлітерний інтервал `-0.02em`
на всьому тексті (`--letter-spacing`).

Шкала розмірів **адаптивна** — той самий токен змінює значення на tablet-брейкпоінті:

| Стиль | Пара токенів               | Mobile (<768px) | Tablet / Desktop (≥768px) | Вага |
| ----- | -------------------------- | --------------- | ------------------------- | ---- |
| H1    | `--fs-h1` / `--lh-h1`      | 40 / 40         | 90 / 90                   | 800  |
| H2    | `--fs-h2` / `--lh-h2`      | 28 / 32         | 40 / 44                   | 800  |
| H3    | `--fs-h3` / `--lh-h3`      | 24 / 28         | 24 / 28                   | 800  |
| H4    | `--fs-h4` / `--lh-h4`      | 20 / 24         | 20 / 24                   | 800  |
| body  | `--fs-body` / `--lh-body`  | 14 / 20         | 16 / 24                   | 500  |
| small | `--fs-small`/ `--lh-small` | 14 / 18         | 14 / 18                   | 500  |

Готові утилітарні класи (визначені в `index.css`):
`text-h1`, `text-h2`, `text-h3`, `text-h4`, `text-body`, `text-small`.

```tsx
<h1 className='text-h1'>Foodies</h1>
<p className='text-body'>Опис…</p>
```

Або використовуйте сирі токени в CSS-модулі:

```css
.title {
  font-size: var(--fs-h2);
  line-height: var(--lh-h2);
  font-weight: var(--fw-extrabold);
  letter-spacing: var(--letter-spacing);
}
```

### Брейкпоінти та контейнер

Дизайн-брейкпоінти (ширини фреймів): **mobile 375 / tablet 768 / desktop 1440**.
Стилізація mobile-first; збільшуйте на цих min-width:

| Брейкпоінт | Min-width | Відступ контейнера |
| ---------- | --------- | ------------------ |
| mobile     | —         | 16px               |
| tablet     | 768px     | 32px               |
| desktop    | 1440px    | 80px               |

Контент обмежує клас-хелпер `.container` (в `index.css`), центрований через
`margin: 0 auto`, з адаптивним відступом (`--container-padding`). Його max-width —
`calc(var(--container-max) + 2 * var(--container-padding))`, тож область контенту
не ширша за `--container-max` (1280px):

```tsx
<div className='container'>…</div>
```

> CSS media queries мають використовувати літеральні піксельні значення —
> змінні `--breakpoint-*` лише інформативні.

Для брейкпоінтів у **JavaScript/TypeScript** використовуйте
[`src/constants/breakpoints.ts`](src/constants/breakpoints.ts):

```ts
import { BREAKPOINTS, MEDIA } from '../constants/breakpoints';

const isTablet = window.matchMedia(MEDIA.TABLET_UP).matches;
BREAKPOINTS.DESKTOP; // 1440
```

## Змінні оточення

Усі секрети й конфігурація живуть у `.env` (ігнорується git).
`.env.template` перелічує кожну змінну, потрібну для запуску проєкту.
Змінні мають мати префікс `VITE_`, щоб бути доступними на клієнті.

## Робота з репозиторієм

`master` — захищена гілка за замовчуванням, **пушити в неї напряму не можна**.
Усі зміни йдуть через pull request.

### Процес роботи

1. **Створи гілку від `master`** для кожної задачі:

   ```bash
   git checkout master
   git pull
   git checkout -b feat/short-description   # або fix/..., chore/...
   ```

2. **Закоміть роботу.** Husky-хук `pre-commit` запускає `lint-staged`
   (ESLint `--fix` + Prettier) на застейджених файлах, а потім `type-check`,
   тож коміт проходить лише коли код лінтиться, форматується й проходить
   перевірку типів.

3. **Запуш гілку** і відкрий pull request у `master`:

   ```bash
   git push -u origin feat/short-description
   ```

4. **Пройди перевірки.** Перш ніж PR можна буде змерджити, він має:
   - мати **зелений прогін CI** — перевірка `Lint, type-check & build` має
     пройти (див. [`.github/workflows/ci.yml`](.github/workflows/ci.yml));
   - отримати **щонайменше одне схвальне рев'ю** від колеги (свій PR
     апрувити не можна);
   - бути **синхронізованим з `master`** (підтягни свіжий `master` через
     merge або rebase, якщо GitHub цього вимагає).

5. **Змердж**, коли CI зелений і PR схвалений, після чого видали гілку.

### Перед пушем — прожени ті самі перевірки, що й CI

```bash
npm run format:check   # Prettier
npm run lint           # ESLint
npm run type-check     # tsc
npm run build          # продакшн-збірка
```

Ці правила забезпечуються branch protection на GitHub, а не домовленістю —
прямі пуші та неперевірені або провалені мерджі відхиляються сервером.
