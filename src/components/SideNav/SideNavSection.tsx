import { useId } from 'react';
import type { ReactNode } from 'react';

export type SideNavSectionProps = {
  /** The title of the section. */
  label: string;
  /** SideNavItem. */
  children: ReactNode;
};

/** A titled part of a group. Use it only inside SideNavGroup. */
export function SideNavSection({ label, children }: SideNavSectionProps) {
  const labelId = useId();

  return (
    <li className="fds-SideNavSection">
      <span id={labelId} className="fds-SideNavSection-label">
        {label}
      </span>
      <ul className="fds-SideNavSection-list" aria-labelledby={labelId}>
        {children}
      </ul>
    </li>
  );
}
