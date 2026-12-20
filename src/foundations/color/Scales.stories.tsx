import preview from '../../../.storybook/preview';

import alpha from '../../tokens/color/alpha.json';
import blue from '../../tokens/color/blue.json';
import neutral from '../../tokens/color/neutral.json';
import orange from '../../tokens/color/orange.json';
import pink from '../../tokens/color/pink.json';
import purple from '../../tokens/color/purple.json';
import { AlphaScale } from './AlphaScale';
import { ColorScale } from './ColorScale';

// The alpha steps are shown on the surface they are made for: "light" steps on white, "dark" steps on the darkest neutral.
const alphaSurfaces = {
  light: neutral.color.neutral['0'].$value,
  dark: neutral.color.neutral['1300'].$value,
};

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
      <ColorScale name="color.orange" steps={orange.color.orange} />
      <ColorScale name="color.pink" steps={pink.color.pink} />
      <AlphaScale name="color.alpha" steps={alpha.color.alpha} surfaces={alphaSurfaces} />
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

export const Orange = meta.story({
  args: { name: 'color.orange', steps: orange.color.orange },
});

export const Pink = meta.story({
  args: { name: 'color.pink', steps: pink.color.pink },
});

// Transparent colors for hover fills and borders. The swatch in each row lies on the surface the step is made for.
export const Alpha = meta.story({
  render: () => <AlphaScale name="color.alpha" steps={alpha.color.alpha} surfaces={alphaSurfaces} />,
});
