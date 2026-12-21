import preview from '../../../.storybook/preview';

import { radiusTokens } from './readSizes';
import { SizeScale } from './SizeScale';

// Corner radius by the size of the element it rounds.
const meta = preview.meta({
  title: 'Foundations/Radius',
  component: SizeScale,
  parameters: {
    controls: { disable: true },
  },
});

export const Scale = meta.story({
  args: { tokens: radiusTokens, kind: 'radius' },
});
