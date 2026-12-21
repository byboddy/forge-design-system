import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import type { IconComponent } from '../../icons';
import { buttonIconSize } from './iconSize';
import './Button.css';

/** How the button is drawn. */
export type ButtonVariant = 'solid' | 'outline' | 'text';

/** Neutral is black in the light theme. Accent takes the color of the current module. */
export type ButtonTone = 'neutral' | 'accent';

/** md is 36px high, sm is 32px high. A text button is as high as its line of text: 20px for md, 16px for sm. */
export type ButtonSize = 'md' | 'sm';

/** The outline button exists only in the neutral tone. */
export type ButtonLook =
  | { variant?: 'solid' | 'text'; tone?: ButtonTone }
  | { variant: 'outline'; tone?: 'neutral' };

type NativeProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'children'>;

export type ButtonProps = NativeProps &
  ButtonLook & {
    size?: ButtonSize;
    /** Icon before the label. */
    iconStart?: IconComponent;
    /** Icon after the label. */
    iconEnd?: IconComponent;
    /** The label. Write it as a verb with its object: "Add members". */
    children: ReactNode;
    ref?: Ref<HTMLButtonElement>;
  };

export function Button({
  variant = 'solid',
  tone = 'neutral',
  size = 'md',
  iconStart: IconStart,
  iconEnd: IconEnd,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const iconSize = buttonIconSize(variant, size);

  return (
    <button {...rest} type={type} className="fds-Button" data-variant={variant} data-tone={tone} data-size={size}>
      {IconStart ? <IconStart size={iconSize} className="fds-Button-icon" /> : null}
      <span className="fds-Button-label">{children}</span>
      {IconEnd ? <IconEnd size={iconSize} className="fds-Button-icon" /> : null}
    </button>
  );
}
