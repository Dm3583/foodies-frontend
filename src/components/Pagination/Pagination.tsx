import clsx from 'clsx';
import { getPageItems } from './getPageItems';
import css from './Pagination.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// Presentational component: no API calls, the parent owns the page state
export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  const handleClick = (nextPage: number) => {
    if (nextPage !== page) {
      onPageChange(nextPage);
    }
  };

  return (
    <nav className={css.pagination} aria-label='Pagination'>
      <ul className={css.list}>
        {items.map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type='button'
                className={clsx(css.button, item === page && css.active)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => handleClick(item)}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className={css.ellipsis} aria-hidden='true'>
              ...
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
