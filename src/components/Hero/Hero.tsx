import { useState, type ReactNode } from 'react';
import clsx from 'clsx';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import ResponsiveImage from '../ResponsiveImage/ResponsiveImage';
import AuthModals from '../AuthModals/AuthModals';
import dishLarge from '../../assets/hero/hero-dish-large.png';
import dishLarge2x from '../../assets/hero/hero-dish-large@2x.png';
import dishSmall from '../../assets/hero/hero-dish-small.png';
import dishSmall2x from '../../assets/hero/hero-dish-small@2x.png';
import line from '../../assets/hero/hero-line.svg';
import lineEdge from '../../assets/hero/hero-line-edge.svg';
import lineMobile from '../../assets/hero/hero-line-mobile.svg';
import { fetchRandomRecipe } from '../../services/recipesApi';
import { notify } from '../Notification/notify';
import css from './Hero.module.css';

interface HeroProps {
  // Slot for the dark Header that sits inside the hero on the home page
  header?: ReactNode;
}

export default function Hero({ header }: HeroProps) {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const [isPicking, setIsPicking] = useState(false);

  // "What to cook today?": opens a random recipe from the whole catalog
  const handleRandomRecipe = async () => {
    setIsPicking(true);
    try {
      const { id } = await fetchRandomRecipe();
      const openRecipe = () => navigate(`/recipe/${id}`);
      // BrowserRouter ignores { viewTransition }, so the View Transitions API
      // is called directly. Browsers without it just switch the page.
      if ('startViewTransition' in document) {
        document.startViewTransition(() => flushSync(openRecipe));
      } else {
        openRecipe();
      }
    } catch {
      notify.error('Could not pick a recipe. Please try again.');
      setIsPicking(false);
    }
  };

  // Guests get the sign-in modal, logged-in users go to the add recipe page
  const handleAddRecipe = () => {
    if (isLoggedIn) {
      navigate('/recipe/add');
    } else {
      setIsSignInOpen(true);
    }
  };

  return (
    <section className={css.hero}>
      {header && <div className={css.header}>{header}</div>}

      {/* Decorative vertical lines */}
      <img
        className={clsx(css.line, css.lineMobile)}
        src={lineMobile}
        alt=''
        aria-hidden='true'
      />
      <img
        className={clsx(css.line, css.line1)}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={clsx(css.line, css.line2)}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={clsx(css.line, css.line3)}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={clsx(css.line, css.line4)}
        src={lineEdge}
        alt=''
        aria-hidden='true'
      />

      <div className={css.content}>
        <h1 className={css.title}>Improve Your Culinary Talents</h1>
        <p className={css.text}>
          Amazing recipes for beginners in the world of cooking, enveloping you
          in the aromas and tastes of various cuisines.
        </p>
        <div className={css.actions}>
          <button
            type='button'
            className={css.button}
            onClick={handleAddRecipe}
          >
            Add recipe
          </button>
          <button
            type='button'
            className={css.button}
            onClick={() => void handleRandomRecipe()}
            disabled={isPicking}
            aria-busy={isPicking}
          >
            What to cook?
          </button>

          {/* Above the fold, so both images load with high priority */}
        </div>
        <div className={css.dishes}>
          <ResponsiveImage
            className={css.dishLarge}
            sources={{ src: dishLarge, src2x: dishLarge2x }}
            width={352}
            height={330}
            alt='Beef Wellington on a wooden board'
            priority
          />
          <ResponsiveImage
            className={css.dishSmall}
            sources={{ src: dishSmall, src2x: dishSmall2x }}
            width={148}
            height={138}
            alt='Plated dessert'
            priority
          />
        </div>
      </div>

      {isSignInOpen && <AuthModals onClose={() => setIsSignInOpen(false)} />}
    </section>
  );
}
