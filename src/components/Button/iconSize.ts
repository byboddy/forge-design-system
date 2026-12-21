import type { IconSize } from '../../icons';
import type { ButtonSize, ButtonVariant } from './Button';

const CONTROL: Record<ButtonSize, IconSize> = { md: 20, sm: 18 };
const TEXT: Record<ButtonSize, IconSize> = { md: 18, sm: 16 };

/** The icon size that belongs to a button. A text button is only as high as its line of text, so its icon is one step smaller. */
export function buttonIconSize(variant: ButtonVariant, size: ButtonSize): IconSize {
  return variant === 'text' ? TEXT[size] : CONTROL[size];
}
