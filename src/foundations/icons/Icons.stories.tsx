import preview from '../../../.storybook/preview';

import * as icons from '../../icons';
import { IconGallery } from './IconGallery';
import { IconSizes } from './IconSizes';

// Icons. Components take an icon as a prop and draw it in one of three sizes; the color comes from the text.
const meta = preview.meta({
  title: 'Foundations/Icons',
  component: IconGallery,
  argTypes: { icons: { control: false } },
});

export const AllIcons = meta.story({
  args: { icons: Object.entries(icons) },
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
