import { useId, useState } from 'react';
import type { ReactNode } from 'react';

import { ChevronDownIcon, ChevronRightIcon } from '../../icons';
import type { IconComponent } from '../../icons';
import type accentTokens from '../../tokens/color/accent.json';
import { SideNavLevelContext } from './SideNavLevel';

/** A module of the platform. The list comes from the accent tokens (src/tokens/color/accent.json). */
export type SideNavAccent = keyof typeof accentTokens.accent.modules;

export type SideNavGroupProps = {
  /** Icon before the label. */
  icon: IconComponent;
  /** The name of the group, usually a module. */
  label: string;
  /** The module whose accent the group takes. Without it the group takes the accent of the page. */
  accent?: SideNavAccent;
  /** Open at first. The person can then close and open the group. */
  defaultOpen?: boolean;
  /** SideNavSection and SideNavItem. */
  children: ReactNode;
};

/** A group that opens and closes. Its items are drawn as a tree. */
export function SideNavGroup({ icon: Icon, label, accent, defaultOpen = false, children }: SideNavGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  const listId = useId();
  const Chevron = open ? ChevronDownIcon : ChevronRightIcon;

  return (
    <li className="fds-SideNavGroup" data-accent={accent}>
      <button
        type="button"
        className="fds-SideNavGroup-trigger"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
      >
        <Icon size={18} className="fds-SideNavGroup-icon" />
        <span className="fds-SideNavGroup-label">{label}</span>
        <Chevron size={16} className="fds-SideNavGroup-chevron" />
      </button>
      <ul id={listId} className="fds-SideNavGroup-list" hidden={!open}>
        <SideNavLevelContext value="tree">{children}</SideNavLevelContext>
      </ul>
    </li>
  );
}
