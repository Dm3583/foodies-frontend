import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import SignInModal from '../SignInModal/SignInModal';
import dishLarge from '../../assets/hero/hero-dish-large.png';
import dishLarge2x from '../../assets/hero/hero-dish-large@2x.png';
import dishSmall from '../../assets/hero/hero-dish-small.png';
import dishSmall2x from '../../assets/hero/hero-dish-small@2x.png';
import line from '../../assets/hero/hero-line.svg';
import lineEdge from '../../assets/hero/hero-line-edge.svg';
import lineMobile from '../../assets/hero/hero-line-mobile.svg';
import css from './Hero.module.css';

interface HeroProps {
  // Slot for the dark Header that sits inside the hero on the home page
  header?: ReactNode;
}

export default function Hero({ header }: HeroProps) {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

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
        className={`${css.line} ${css.lineMobile}`}
        src={lineMobile}
        alt=''
        aria-hidden='true'
      />
      <img
        className={`${css.line} ${css.line1}`}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={`${css.line} ${css.line2}`}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={`${css.line} ${css.line3}`}
        src={line}
        alt=''
        aria-hidden='true'
      />
      <img
        className={`${css.line} ${css.line4}`}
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
        <button type='button' className={css.button} onClick={handleAddRecipe}>
          Add recipe
        </button>
      </div>

      <img
        className={css.dishLarge}
        src={dishLarge}
        srcSet={`${dishLarge} 1x, ${dishLarge2x} 2x`}
        alt='Beef Wellington on a wooden board'
      />
      <img
        className={css.dishSmall}
        src={dishSmall}
        srcSet={`${dishSmall} 1x, ${dishSmall2x} 2x`}
        alt='Plated dessert'
      />

      {isSignInOpen && <SignInModal onClose={() => setIsSignInOpen(false)} />}
    </section>
  );
}
