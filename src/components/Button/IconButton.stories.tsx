import type { CSSProperties } from 'react';

import preview from '../../../.storybook/preview';
import { PlusIcon, SettingsIcon, TrashIcon } from '../../icons';
import { IconButton } from './IconButton';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--fds-space-16)' };
const column: CSSProperties = { display: 'grid', gap: 'var(--fds-space-16)' };

// A button that shows only an icon. The label is required: it is what a screen reader says.
const meta = preview.meta({
  title: 'Components/IconButton',
  component: IconButton,
  args: { icon: PlusIcon, label: 'Add members', variant: 'solid', tone: 'neutral', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'text'] },
    tone: { control: 'inline-radio', options: ['neutral', 'accent'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    icon: { control: false },
  },
});

export const Playground = meta.story({});

export const Looks = meta.story({
  render: () => (
    <div style={column}>
      <div style={row}>
        <IconButton icon={PlusIcon} label="Add members" />
        <IconButton icon={PlusIcon} label="Add members" tone="accent" />
        <IconButton icon={SettingsIcon} label="Open settings" variant="outline" />
        <IconButton icon={TrashIcon} label="Delete item" variant="text" />
        <IconButton icon={PlusIcon} label="Add members" variant="text" tone="accent" />
      </div>
      <div style={row}>
        <IconButton size="sm" icon={PlusIcon} label="Add members" />
        <IconButton size="sm" icon={PlusIcon} label="Add members" tone="accent" />
        <IconButton size="sm" icon={SettingsIcon} label="Open settings" variant="outline" />
        <IconButton size="sm" icon={TrashIcon} label="Delete item" variant="text" />
        <IconButton size="sm" icon={PlusIcon} label="Add members" variant="text" tone="accent" />
      </div>
    </div>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <div style={row}>
      <IconButton disabled icon={PlusIcon} label="Add members" />
      <IconButton disabled icon={PlusIcon} label="Add members" tone="accent" />
      <IconButton disabled icon={SettingsIcon} label="Open settings" variant="outline" />
      <IconButton disabled icon={TrashIcon} label="Delete item" variant="text" />
    </div>
  ),
});
