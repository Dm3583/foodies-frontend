// Breakpoints taken from the Foodies Figma design (frame widths):
// mobile 375 / tablet 768 / desktop 1440.
export const BREAKPOINTS = {
  MOBILE: 375,
  TABLET: 768,
  DESKTOP: 1440,
} as const;

// Ready-to-use media query strings, e.g. window.matchMedia(MEDIA.TABLET_UP).
export const MEDIA = {
  TABLET_UP: `(min-width: ${BREAKPOINTS.TABLET}px)`,
  DESKTOP_UP: `(min-width: ${BREAKPOINTS.DESKTOP}px)`,
} as const;

export const CONTAINER_MAX_WIDTH = 1280;
