import heroImage from '../../assets/hero.svg';
import css from './HomePage.module.css';

export default function HomePage() {
  return (
    <section className={css.hero}>
      {/*
        Static images are imported through the bundler, so Vite fingerprints
        and optimizes them. Explicit width/height avoid layout shift and
        loading="eager" is used because the hero is above the fold.
      */}
      <img
        className={css.image}
        src={heroImage}
        width={1200}
        height={600}
        loading='eager'
        decoding='async'
        alt='Foodies'
      />
      <h1 className='text-h1'>Foodies</h1>
      <p className={`text-body ${css.text}`}>
        Project boilerplate is ready. Start building your pages in{' '}
        <code>src/pages</code> and shared UI in <code>src/components</code>.
      </p>
    </section>
  );
}
