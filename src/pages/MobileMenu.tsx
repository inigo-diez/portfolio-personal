import { useRef } from 'react';
import { href } from '../app/routes';
import { openSections, ui } from '../content/site';

/**
 * Phones and narrow windows (≤ 860 px, Iñigo, 2026-11-27): one «Menú» button in the header instead of the row of
 * small links; it opens every section full screen, with rows large enough for a finger. A native <details>, so it
 * works before the JavaScript has started (and without it). Esc or a chosen link closes it. Hidden on desktop,
 * where the top nav stays (CSS).
 */
export function MobileMenu({ current }: { current?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = (focus: boolean) => {
    const d = ref.current;
    if (!d?.open) return;
    d.open = false;
    if (focus) d.querySelector('summary')?.focus();
  };
  const items = [{ id: 'inicio', label: ui.menu.home, path: '' }, ...openSections()];
  return (
    <details className="mmenu" ref={ref} onKeyDown={(e) => e.key === 'Escape' && close(true)}>
      <summary>
        <span className="mmenu__label-open">{ui.menu.open}</span>
        <span className="mmenu__label-close">{ui.menu.close}</span>
      </summary>
      <nav className="mmenu__panel" aria-label={ui.primaryNav} onClick={() => close(false)}>
        <ul>
          {items.map((s) => (
            <li key={s.id}>
              <a href={href(s.path)} aria-current={s.path === current ? 'page' : undefined}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
