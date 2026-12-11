export type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

const MAX_VISIBLE = 7;

// Builds the list of buttons: all pages when there are few,
// otherwise first, last, current with neighbours and ellipses
export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= MAX_VISIBLE) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (page <= 3) {
    return [1, 2, 3, 4, 'ellipsis-end', totalPages];
  }

  if (page >= totalPages - 2) {
    return [
      1,
      'ellipsis-start',
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    'ellipsis-start',
    page - 1,
    page,
    page + 1,
    'ellipsis-end',
    totalPages,
  ];
}
