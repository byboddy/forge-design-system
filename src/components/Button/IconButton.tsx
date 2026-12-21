import type { ButtonHTMLAttributes, Ref } from 'react';

import type { IconComponent } from '../../icons';
import type { ButtonLook, ButtonSize } from './Button';
import { buttonIconSize } from './iconSize';
import './Button.css';

type NativeProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'style' | 'children' | 'aria-label' | 'aria-labelledby'
>;

export type IconButtonProps = NativeProps &
  ButtonLook & {
    size?: ButtonSize;
    icon: IconComponent;
    /** What the button does, for screen readers: "Add members". Required because the button shows no text. */
    label: string;
    ref?: Ref<HTMLButtonElement>;
  };

/** A square button that shows only an icon. Takes the same variant, tone and size as Button. */
export function IconButton({
  variant = 'solid',
  tone = 'neutral',
  size = 'md',
  icon: Icon,
  label,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-label={label}
      className="fds-Button"
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-icon-only=""
    >
      <Icon size={buttonIconSize(variant, size)} className="fds-Button-icon" />
    </button>
  );
}
