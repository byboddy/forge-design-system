import preview from '../../../.storybook/preview';

import { TextStyles } from './TextStyles';
import { textStyles } from './readTextStyles';

const styles = textStyles();
const group = (name: string) => styles.filter((style) => style.name.startsWith(name));

// Text styles. Components use these complete styles and never set a font size, line height or weight of their own.
const meta = preview.meta({
  title: 'Foundations/Typography/Text styles',
  component: TextStyles,
  args: { sample: 'Bathroom remodeling proposal · $12,480.00' },
  argTypes: { styles: { control: false } },
});

export const AllStyles = meta.story({
  args: { styles },
});

export const Body = meta.story({
  args: { styles: group('text.body') },
});

export const Heading = meta.story({
  args: { styles: group('text.heading') },
});
