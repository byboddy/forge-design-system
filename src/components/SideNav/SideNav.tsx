import type { ReactNode } from 'react';

import './SideNav.css';

export type SideNavProps = {
  /** Accessible name of the navigation, read by screen readers: "Main". */
  label: string;
  /** SideNavList and SideNavDivider. */
  children: ReactNode;
};

/** The navigation on the left. It is 256px wide and as high as its container. */
export function SideNav({ label, children }: SideNavProps) {
  return (
    <nav className="fds-SideNav" aria-label={label}>
      {children}
    </nav>
  );
}

export type SideNavListProps = {
  /** SideNavItem and SideNavGroup. */
  children: ReactNode;
};

/** A list of items and groups. Lists are separated by a SideNavDivider. */
export function SideNavList({ children }: SideNavListProps) {
  return <ul className="fds-SideNavList">{children}</ul>;
}

/** A line between two lists. */
export function SideNavDivider() {
  return <hr className="fds-SideNavDivider" />;
}
