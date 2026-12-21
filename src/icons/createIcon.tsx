import { createElement } from 'react';
import type { ReactElement } from 'react';

export type IconSize = 16 | 18 | 20 | 24;

export type IconProps = {
  /** Width and height in px. The line scales with the icon: 2px at 24, 1.67px at 20, 1.5px at 18, 1.33px at 16. */
  size?: IconSize;
  /** Accessible name. Without it the icon is decorative and hidden from screen readers. */
  label?: string;
  className?: string;
};

export type IconNode = readonly (readonly [tag: string, attributes: Readonly<Record<string, string>>])[];

export type IconComponent = {
  (props: IconProps): ReactElement;
  displayName?: string;
};

// Used only by the generated file. Every icon is drawn on a 24px grid with a 2-unit line in the text color.
export function createIcon(name: string, nodes: IconNode): IconComponent {
  const Icon: IconComponent = ({ size = 20, label, className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      data-icon={name}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {nodes.map(([tag, attributes], index) => createElement(tag, { key: index, ...attributes }))}
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}
