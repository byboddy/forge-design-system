import type { CSSProperties } from 'react';

import preview from '../../../.storybook/preview';
import { CircleDashedIcon, SquareDashedIcon } from '../../icons';
import accent from '../../tokens/color/accent.json';
import { SideNav, SideNavDivider, SideNavList } from './SideNav';
import { SideNavGroup } from './SideNavGroup';
import type { SideNavAccent } from './SideNavGroup';
import { SideNavItem } from './SideNavItem';
import { SideNavSection } from './SideNavSection';

// The navigation is as high as its container. In a product the container is the whole window.
const frame: CSSProperties = { height: 640 };
const MODULES = Object.keys(accent.accent.modules) as SideNavAccent[];

// Every name and icon on these pages is a placeholder. A product gives the items their own names, icons and links.
const meta = preview.meta({
  title: 'Components/SideNav',
  component: SideNav,
  parameters: { layout: 'fullscreen' },
});

// Items at the top, a divider, then groups. Group 1 is open: two sections and the selected item.
export const Default = meta.story({
  render: () => (
    <div style={frame}>
      <SideNav label="Main">
        <SideNavList>
          <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
          <SideNavItem icon={CircleDashedIcon}>Item 2</SideNavItem>
          <SideNavItem icon={CircleDashedIcon}>Item 3</SideNavItem>
        </SideNavList>
        <SideNavDivider />
        <SideNavList>
          <SideNavGroup icon={SquareDashedIcon} label="Group 1" defaultOpen>
            <SideNavSection label="Section 1">
              <SideNavItem icon={CircleDashedIcon} selected>
                Item 1
              </SideNavItem>
              <SideNavItem icon={CircleDashedIcon}>Item 2</SideNavItem>
              <SideNavItem icon={CircleDashedIcon}>Item 3</SideNavItem>
            </SideNavSection>
            <SideNavSection label="Section 2">
              <SideNavItem icon={CircleDashedIcon}>Item 4</SideNavItem>
              <SideNavItem icon={CircleDashedIcon}>Item 5</SideNavItem>
            </SideNavSection>
          </SideNavGroup>
          <SideNavGroup icon={SquareDashedIcon} label="Group 2">
            <SideNavSection label="Section 1">
              <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
              <SideNavItem icon={CircleDashedIcon}>Item 2</SideNavItem>
            </SideNavSection>
          </SideNavGroup>
          <SideNavGroup icon={SquareDashedIcon} label="Group 3">
            <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
            <SideNavItem icon={CircleDashedIcon}>Item 2</SideNavItem>
          </SideNavGroup>
        </SideNavList>
      </SideNav>
    </div>
  ),
});

// A group can take the accent of its own module, whatever the module of the page.
// Several items are selected here only to show the colors: a product has one selected item.
export const ModuleAccents = meta.story({
  render: () => (
    <div style={frame}>
      <SideNav label="Main">
        <SideNavList>
          {MODULES.map((module) => (
            <SideNavGroup key={module} icon={SquareDashedIcon} label={`Group with the ${module} accent`} accent={module} defaultOpen>
              <SideNavItem icon={CircleDashedIcon} selected>
                Item 1
              </SideNavItem>
              <SideNavItem icon={CircleDashedIcon}>Item 2</SideNavItem>
            </SideNavGroup>
          ))}
        </SideNavList>
      </SideNav>
    </div>
  ),
});

// A group without sections: its items hang on the tree line directly.
export const WithoutSections = meta.story({
  render: () => (
    <div style={frame}>
      <SideNav label="Main">
        <SideNavList>
          <SideNavGroup icon={SquareDashedIcon} label="Group 1" defaultOpen>
            <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
            <SideNavItem icon={CircleDashedIcon} selected>
              Item 2
            </SideNavItem>
            <SideNavItem icon={CircleDashedIcon}>Item 3</SideNavItem>
          </SideNavGroup>
          <SideNavGroup icon={SquareDashedIcon} label="Group 2">
            <SideNavItem icon={CircleDashedIcon}>Item 1</SideNavItem>
          </SideNavGroup>
        </SideNavList>
      </SideNav>
    </div>
  ),
});

// A name never wraps. When there is no room it is cut with an ellipsis and the height stays the same.
export const LongLabels = meta.story({
  render: () => (
    <div style={frame}>
      <SideNav label="Main">
        <SideNavList>
          <SideNavItem icon={CircleDashedIcon}>Item with a name that is too long to fit</SideNavItem>
          <SideNavGroup icon={SquareDashedIcon} label="Group with a name that is too long to fit" defaultOpen>
            <SideNavSection label="Section with a name that is too long to fit">
              <SideNavItem icon={CircleDashedIcon}>Item with a name that is too long to fit</SideNavItem>
            </SideNavSection>
          </SideNavGroup>
        </SideNavList>
      </SideNav>
    </div>
  ),
});
