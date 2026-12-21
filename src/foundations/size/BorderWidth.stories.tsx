import preview from '../../../.storybook/preview';

import { borderWidthTokens } from './readSizes';
import { SizeScale } from './SizeScale';

// The thickness of outlines, dividers and focus rings. The color of a border comes from the border color roles.
const meta = preview.meta({
  title: 'Foundations/Border width',
  component: SizeScale,
  parameters: {
    controls: { disable: true },
  },
});

export const Scale = meta.story({
  args: { tokens: borderWidthTokens, kind: 'border-width' },
});
