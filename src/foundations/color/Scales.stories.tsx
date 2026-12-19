import preview from '../../../.storybook/preview';

import blue from '../../tokens/color/blue.json';
import neutral from '../../tokens/color/neutral.json';
import purple from '../../tokens/color/purple.json';
import { ColorScale } from './ColorScale';

// Raw color scales. Components do not use these steps directly; they will use roles that point to a step.
const meta = preview.meta({
  title: 'Foundations/Color/Scales',
  component: ColorScale,
  parameters: {
    controls: { disable: true },
  },
});

export const AllScales = meta.story({
  render: () => (
    <div className="ColorScale-grid">
      <ColorScale name="color.neutral" steps={neutral.color.neutral} />
      <ColorScale name="color.purple" steps={purple.color.purple} />
      <ColorScale name="color.blue" steps={blue.color.blue} />
    </div>
  ),
});

export const Neutral = meta.story({
  args: { name: 'color.neutral', steps: neutral.color.neutral },
});

export const Purple = meta.story({
  args: { name: 'color.purple', steps: purple.color.purple },
});

export const Blue = meta.story({
  args: { name: 'color.blue', steps: blue.color.blue },
});
