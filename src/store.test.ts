import { describe, expect, it, beforeEach } from 'vitest';
import { applyTheme, ACCENTS } from './store';
import { NAV } from './nav';

beforeEach(() => {
  document.documentElement.className = '';
  document.documentElement.removeAttribute('data-accent');
});

describe('applyTheme', () => {
  it('adds the dark class in dark mode and removes it in light', () => {
    applyTheme('dark', 'navy');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    applyTheme('light', 'navy');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
  it('sets data-accent for non-navy accents', () => {
    applyTheme('dark', 'sky');
    expect(document.documentElement.getAttribute('data-accent')).toBe('sky');
  });
  it('removes data-accent for navy (the default)', () => {
    applyTheme('dark', 'violet');
    applyTheme('dark', 'navy');
    expect(document.documentElement.hasAttribute('data-accent')).toBe(false);
  });
});

describe('design-system metadata', () => {
  it('exposes six accents including navy', () => {
    expect(ACCENTS).toHaveLength(6);
    expect(ACCENTS.map((a) => a.id)).toContain('navy');
    expect(ACCENTS.every((a) => a.swatch.startsWith('#'))).toBe(true);
  });
  it('navigation has intro, foundations and components sections', () => {
    const titles = NAV.map((s) => s.title);
    expect(titles).toContain('Componentes');
    const allRoutes = NAV.flatMap((s) => s.items.map((i) => i.to));
    expect(allRoutes).toContain('/');
    expect(allRoutes).toContain('/componentes/buttons');
  });
});
