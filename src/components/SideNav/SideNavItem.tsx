import { useContext } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import type { IconComponent } from '../../icons';
import { SideNavLevelContext } from './SideNavLevel';

type Common = {
  /** Icon before the label. Every item has one. */
  icon: IconComponent;
  /** The page the person is on. Only one item in the navigation is selected. */
  selected?: boolean;
  /** The label: the name of the page. */
  children: ReactNode;
};

type LinkProps = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'style' | 'children' | 'href'> & {
    /** Where the item leads. With href the item is a link, without it a button. */
    href: string;
  };

type ButtonProps = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'children' | 'type'> & {
    href?: undefined;
  };

export type SideNavItemProps = LinkProps | ButtonProps;

/** One destination in the navigation. At the top level it is 36px high; in the tree of a group it is 32px high with a smaller icon and label. */
export function SideNavItem({ icon: Icon, selected = false, children, ...rest }: SideNavItemProps) {
  const level = useContext(SideNavLevelContext);
  const current = selected ? 'page' : undefined;
  const content = (
    <>
      <Icon size={level === 'tree' ? 16 : 18} className="fds-SideNavItem-icon" />
      <span className="fds-SideNavItem-label">{children}</span>
    </>
  );

  return (
    <li className="fds-SideNavItem">
      {rest.href !== undefined ? (
        <a {...rest} className="fds-SideNavItem-control" aria-current={current}>
          {content}
        </a>
      ) : (
        <button {...rest} type="button" className="fds-SideNavItem-control" aria-current={current}>
          {content}
        </button>
      )}
    </li>
  );
}
