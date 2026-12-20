import preview from '../../../.storybook/preview';

import * as icons from '../../icons';
import usage from '../../icons/usage.json';
import { IconGallery } from './IconGallery';
import { IconSizes } from './IconSizes';
import { IconUsage } from './IconUsage';

// Icons. Components take an icon as a prop and draw it in one of three sizes; the color comes from the text.
const meta = preview.meta({
  title: 'Foundations/Icons',
  component: IconGallery,
  argTypes: { icons: { control: false } },
});

// The accessibility check is off on this page only: scanning 2,199 icons freezes Storybook for several seconds.
export const AllIcons = meta.story({
  args: { icons: Object.entries(icons) },
  parameters: { a11y: { test: 'off' } },
});

// Icons that already have a meaning in Forge. Use these first.
export const Usage = meta.story({
  render: () => <IconUsage icons={Object.entries(icons)} usage={usage} />,
});

export const Sizes = meta.story({
  render: () => (
    <IconSizes
      icons={[
        icons.SearchIcon,
        icons.PlusIcon,
        icons.CheckIcon,
        icons.XIcon,
        icons.ChevronDownIcon,
        icons.TrashIcon,
        icons.SettingsIcon,
        icons.CalendarIcon,
      ]}
    />
  ),
});
