import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, PointerEvent } from 'react';
import clsx from 'clsx';
import { fetchTestimonials } from '../../services/testimonialsApi';
import { getErrorMessage } from '../../services/getErrorMessage';
import type { Testimonial } from '../../types/testimonial';
import Button from '../Button/Button';
import Loader from '../Loader/Loader';
import MainTitle from '../MainTitle/MainTitle';
import Subtitle from '../Subtitle/Subtitle';
import css from './Testimonials.module.css';

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 40;

type Status = 'loading' | 'success' | 'error';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const swipeStartX = useRef<number | null>(null);

  const count = testimonials.length;
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    const controller = new AbortController();

    fetchTestimonials(controller.signal)
      .then((items) => {
        setTestimonials(items);
        setActiveIndex(0);
        setStatus('success');
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          getErrorMessage(
            err,
            'Failed to load testimonials. Please try again.',
          ),
        );
        setStatus('error');
      });

    return () => controller.abort();
  }, [requestId]);

  useEffect(() => {
    if (count < 2 || isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timerId = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % count);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timerId);
  }, [activeIndex, count, isPaused]);

  const handleRetry = () => {
    setStatus('loading');
    setRequestId((id) => id + 1);
  };

  const showSlide = (index: number) => {
    setActiveIndex((index + count) % count);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = event.pointerType === 'mouse' ? null : event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null || count < 2) return;

    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(distance) < SWIPE_THRESHOLD) return;
    showSlide(activeIndex + (distance < 0 ? 1 : -1));
  };

  if (status === 'success' && count === 0) return null;

  return (
    <section className={css.testimonials} aria-labelledby='testimonials-title'>
      <div className='container'>
        <div className={css.inner}>
          <div className={css.heading}>
            <MainTitle id='testimonials-title'>Testimonials</MainTitle>
            <Subtitle>What our customer say</Subtitle>
          </div>

          {status === 'loading' && <Loader label='Loading testimonials' />}

          {status === 'error' && (
            <div className={css.error} role='alert'>
              <p>{error}</p>
              <Button variant='outline' size='md' onClick={handleRetry}>
                Try again
              </Button>
            </div>
          )}

          {status === 'success' && (
            <div
              className={css.slider}
              aria-roledescription='carousel'
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={() => setIsHovered(false)}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
            >
              <svg
                className={css.quote}
                viewBox='0 0 59 48'
                aria-hidden='true'
                focusable='false'
              >
                <path d='M0 48V31.94C0 25.94 1.06 20.41 3.17 15.35C5.28 10.29 8.86 5.18 13.91 0L23.07 7.24C20.14 10.18 17.91 12.94 16.38 15.53C14.85 18.12 13.85 20.76 13.39 23.47H24.66V48H0ZM34.34 48V31.94C34.34 25.94 35.4 20.41 37.51 15.35C39.63 10.29 43.21 5.18 48.26 0L57.41 7.24C54.48 10.18 52.25 12.94 50.72 15.53C49.2 18.12 48.2 20.76 47.73 23.47H59V48H34.34Z' />
              </svg>

              <div
                className={css.slides}
                aria-live={isPaused ? 'polite' : 'off'}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  swipeStartX.current = null;
                }}
              >
                {testimonials.map(({ id, name, testimonial }, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <figure
                      key={id}
                      className={clsx(css.slide, isActive && css.active)}
                      role='group'
                      aria-roledescription='slide'
                      aria-label={`${index + 1} of ${count}`}
                      aria-hidden={!isActive}
                    >
                      <blockquote className={css.text}>
                        <p>{testimonial}</p>
                      </blockquote>
                      <figcaption className={css.author}>{name}</figcaption>
                    </figure>
                  );
                })}
              </div>

              {count > 1 && (
                <div
                  className={css.dots}
                  role='group'
                  aria-label='Choose testimonial'
                >
                  {testimonials.map(({ id }, index) => (
                    <button
                      key={id}
                      type='button'
                      className={clsx(
                        css.dot,
                        index === activeIndex && css.dotActive,
                      )}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-current={index === activeIndex}
                      onClick={() => showSlide(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
