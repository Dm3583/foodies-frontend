import type { ReactNode } from 'react';
import clsx from 'clsx';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
// Reuse the real hero's layout so the skeleton keeps the exact same
// box size, header slot, content position and dish placement across all
// breakpoints.
import heroCss from '../Hero.module.css';
import css from './HeroSkeleton.module.css';

interface HeroSkeletonProps {
  // Slot for the dark Header, same as the real Hero
  header?: ReactNode;
}

export default function HeroSkeleton({ header }: HeroSkeletonProps) {
  return (
    <section className={heroCss.hero} role='status'>
      <span className='visually-hidden'>Loading</span>
      {header && <div className={heroCss.header}>{header}</div>}

      {/* Light bars on the dark hero surface */}
      <SkeletonTheme
        baseColor='rgba(255, 255, 255, 0.12)'
        highlightColor='rgba(255, 255, 255, 0.24)'
      >
        <div className={heroCss.content}>
          <Skeleton containerClassName={clsx(css.bar, css.title1)} />
          <Skeleton containerClassName={clsx(css.bar, css.title2)} />
          <Skeleton containerClassName={clsx(css.bar, css.text1)} />
          <Skeleton containerClassName={clsx(css.bar, css.text2)} />
          <div className={css['button-wrapper']}>
            <Skeleton containerClassName={clsx(css.bar, css.button)} />
            <Skeleton containerClassName={clsx(css.bar, css.button)} />
          </div>
        </div>

        <Skeleton containerClassName={clsx(heroCss.dishLarge, css.dish)} />
        <Skeleton containerClassName={clsx(heroCss.dishSmall, css.dish)} />
      </SkeletonTheme>
    </section>
  );
}
