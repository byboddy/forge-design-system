import type { CSSProperties } from 'react';

import preview from '../../../.storybook/preview';
import { ChevronDownIcon, PlusIcon } from '../../icons';
import { Button } from './Button';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--fds-space-16)' };
const column: CSSProperties = { display: 'grid', gap: 'var(--fds-space-16)' };
const states: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, max-content)',
  alignItems: 'center',
  justifyItems: 'start',
  gap: 'var(--fds-space-16) var(--fds-space-24)',
};
// On a narrow screen the table of states scrolls sideways. The padding keeps the focus ring inside the scroll area.
const scroll: CSSProperties = { overflowX: 'auto', padding: 'var(--fds-space-4)' };
const heading: CSSProperties = { font: 'var(--fds-font-body-sm-regular)', color: 'var(--fds-text-tertiary)' };
const narrow: CSSProperties = { display: 'grid', justifyItems: 'start', gap: 'var(--fds-space-16)', width: 200 };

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

const LOOKS = [
  { variant: 'solid', tone: 'neutral' },
  { variant: 'solid', tone: 'accent' },
  { variant: 'outline', tone: 'neutral' },
  { variant: 'text', tone: 'neutral' },
  { variant: 'text', tone: 'accent' },
] as const;

// Every look in every state. The hover, pressed and focus columns are fixed with data-state, so they show without a pointer.
export const States = meta.story({
  render: () => (
    <div style={scroll}>
      <div style={states}>
        {['Rest', 'Hover', 'Pressed', 'Focus', 'Disabled'].map((name) => (
          <span key={name} style={heading}>
            {name}
          </span>
        ))}
        {LOOKS.map((look) =>
          [undefined, 'hover', 'pressed', 'focus', 'disabled'].map((state) => (
            <Button
              key={`${look.variant}-${look.tone}-${state}`}
              {...look}
              iconStart={PlusIcon}
              disabled={state === 'disabled'}
              data-state={state === 'disabled' ? undefined : state}
            >
              Add members
            </Button>
          )),
        )}
      </div>
    </div>
  ),
});

// A button never wraps its label. When there is no room, the label is cut with an ellipsis and the height stays the same.
export const LongLabel = meta.story({
  render: () => (
    <div style={narrow}>
      <Button tone="accent" iconStart={PlusIcon}>
        Add members to the Sales workspace
      </Button>
      <Button variant="outline">Add members to the Sales workspace</Button>
      <Button variant="text" tone="accent" iconStart={PlusIcon}>
        Add members to the Sales workspace
      </Button>
    </div>
  ),
});
