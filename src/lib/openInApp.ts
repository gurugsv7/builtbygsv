import type React from 'react';

/**
 * For a real <a href> that should navigate inside the single-page app on a plain
 * click. The href keeps the link crawlable and lets modified clicks (new tab,
 * new window, middle click) behave like any other link.
 */
export function openInApp(event: React.MouseEvent<HTMLAnchorElement>, navigate: () => void) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate();
}
