import type { CSSProperties } from 'react';

import preview from '../../../.storybook/preview';
import { ChevronDownIcon, PlusIcon } from '../../icons';
import { Button } from './Button';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--fds-space-16)' };
const column: CSSProperties = { display: 'grid', gap: 'var(--fds-space-16)' };

// Use the toolbar to switch the theme and the module: accent buttons take the color of the module.
const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  args: { children: 'Add members', variant: 'solid', tone: 'neutral', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'text'] },
    tone: { control: 'inline-radio', options: ['neutral', 'accent'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    iconStart: { control: false },
    iconEnd: { control: false },
  },
});

export const Playground = meta.story({
  args: { iconStart: PlusIcon },
});

// The five looks: solid and text in both tones, outline in the neutral tone only.
export const Looks = meta.story({
  render: () => (
    <div style={row}>
      <Button iconStart={PlusIcon}>Add members</Button>
      <Button tone="accent" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button variant="outline" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button variant="text" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button variant="text" tone="accent" iconStart={PlusIcon}>
        Add members
      </Button>
    </div>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <div style={column}>
      <div style={row}>
        <Button size="md" tone="accent" iconStart={PlusIcon}>
          Add members
        </Button>
        <Button size="md" variant="outline" iconEnd={ChevronDownIcon}>
          Options
        </Button>
        <Button size="md">Save changes</Button>
        <Button size="md" variant="text" tone="accent" iconStart={PlusIcon}>
          Add members
        </Button>
      </div>
      <div style={row}>
        <Button size="sm" tone="accent" iconStart={PlusIcon}>
          Add members
        </Button>
        <Button size="sm" variant="outline" iconEnd={ChevronDownIcon}>
          Options
        </Button>
        <Button size="sm">Save changes</Button>
        <Button size="sm" variant="text" tone="accent" iconStart={PlusIcon}>
          Add members
        </Button>
      </div>
    </div>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <div style={row}>
      <Button disabled iconStart={PlusIcon}>
        Add members
      </Button>
      <Button disabled tone="accent" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button disabled variant="outline" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button disabled variant="text" iconStart={PlusIcon}>
        Add members
      </Button>
      <Button disabled variant="text" tone="accent" iconStart={PlusIcon}>
        Add members
      </Button>
    </div>
  ),
});
