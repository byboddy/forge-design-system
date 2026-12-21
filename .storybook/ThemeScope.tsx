import { useEffect } from 'react';
import type { ReactNode } from 'react';

type Props = {
  theme: string;
  accent: string;
  children: ReactNode;
};

/** Puts the theme and the module on the page the way a product does: as attributes on the html element. */
export function ThemeScope({ theme, accent, children }: Props) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.accent = accent;
    document.body.style.backgroundColor = 'var(--fds-surface-default)';
    return () => {
      delete root.dataset.theme;
      delete root.dataset.accent;
      document.body.style.backgroundColor = '';
    };
  }, [theme, accent]);

  return children;
}
