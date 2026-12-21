import preview from '../../../.storybook/preview';

import { ColorRoles } from './ColorRoles';
import { allRoles, roleGroups } from './readRoles';

const group = (name: string) => allRoles.filter((role) => role.group === name);

// Color roles: the only colors components use. Each row shows the CSS custom property, when to use it,
// and what it points to in the light and the dark theme. Accent roles are shown with the default accent.
const meta = preview.meta({
  title: 'Foundations/Color/Roles',
  component: ColorRoles,
  parameters: {
    controls: { disable: true },
  },
});

export const AllRoles = meta.story({
  render: () => (
    <div>
      {roleGroups.map((name) => (
        <div key={name} className="ColorRoles-group">
          <h3 className="ColorRoles-heading sb-unstyled">{name}</h3>
          <ColorRoles roles={group(name)} />
        </div>
      ))}
    </div>
  ),
});

export const Text = meta.story({
  args: { roles: group('text') },
});

export const Icon = meta.story({
  args: { roles: group('icon') },
});

export const Surface = meta.story({
  args: { roles: group('surface') },
});

export const Background = meta.story({
  args: { roles: group('background') },
});

export const Border = meta.story({
  args: { roles: group('border') },
});
