import preview from '../../../.storybook/preview';

import { spaceTokens } from './readSizes';
import { SizeScale } from './SizeScale';

// Spacing for padding and gaps. The name of a step is its value in pixels. Components use these steps directly.
const meta = preview.meta({
  title: 'Foundations/Space',
  component: SizeScale,
  parameters: {
    controls: { disable: true },
  },
});

export const Scale = meta.story({
  args: { tokens: spaceTokens, kind: 'space' },
});
