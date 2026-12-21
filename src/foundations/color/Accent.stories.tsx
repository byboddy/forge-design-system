import preview from '../../../.storybook/preview';

import { AccentModules } from './AccentModules';
import { accentModules, accentRoles, defaultAccent } from './readRoles';

// The accent of a module. A page sets data-accent once; every accent role inside then takes that module's color.
const meta = preview.meta({
  title: 'Foundations/Color/Accent',
  component: AccentModules,
  parameters: {
    controls: { disable: true },
  },
});

export const Modules = meta.story({
  args: { modules: accentModules, roles: accentRoles, defaultModule: defaultAccent },
});
