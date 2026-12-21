import type { CSSProperties } from 'react';

import preview from '../../../.storybook/preview';
import { CircleDashedIcon, SquareDashedIcon } from '../../icons';
import { SideNav, SideNavDivider, SideNavList } from './SideNav';
import { SideNavGroup } from './SideNavGroup';
import { SideNavItem } from './SideNavItem';

const frame: CSSProperties = { height: 640 };
const STATES = [
  { name: 'Rest' },
  { name: 'Hover', state: 'hover' },
  { name: 'Pressed', state: 'pressed' },
  { name: 'Focus', state: 'focus' },
  { name: 'Selected', selected: true },
  { name: 'Selected, hover', selected: true, state: 'hover' },
];

// An item lives in a SideNavList, at the top level or in a group. Its name and icon here are placeholders.
const meta = preview.meta({
  title: 'Components/SideNavItem',
  component: SideNavItem,
  parameters: { layout: 'fullscreen' },
  args: { children: 'Item 1', icon: CircleDashedIcon, selected: false },
  argTypes: {
    icon: { control: false },
  },
});

export const Playground = meta.story({
  render: (args) => (
    <div style={frame}>
      <SideNav label="Example">
        <SideNavList>
          <SideNavItem {...args} />
        </SideNavList>
      </SideNav>
    </div>
  ),
});

// Every state at both levels. Each item is named after its state.
// The hover, pressed and focus states are fixed with data-state, so they show without a pointer.
export const States = meta.story({
  render: () => (
    <div style={frame}>
      <SideNav label="Example">
        <SideNavList>
          {STATES.map(({ name, state, selected }) => (
            <SideNavItem key={name} icon={CircleDashedIcon} selected={selected} data-state={state}>
              {name}
            </SideNavItem>
          ))}
        </SideNavList>
        <SideNavDivider />
        <SideNavList>
          <SideNavGroup icon={SquareDashedIcon} label="Open group" defaultOpen>
            {STATES.map(({ name, state, selected }) => (
              <SideNavItem key={name} icon={CircleDashedIcon} selected={selected} data-state={state}>
                {name}
              </SideNavItem>
            ))}
          </SideNavGroup>
          <SideNavGroup icon={SquareDashedIcon} label="Closed group">
            <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
          </SideNavGroup>
        </SideNavList>
      </SideNav>
    </div>
  ),
});
