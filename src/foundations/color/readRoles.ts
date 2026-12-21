import accent from '../../tokens/color/accent.json';
import roles from '../../tokens/color/roles.json';

export type Role = {
  /** Token path with dots, for example "text.secondary-hover". */
  name: string;
  /** First part of the path: "text", "icon", "surface", "background" or "border". */
  group: string;
  /** The CSS custom property components use, for example "--fds-text-secondary-hover". */
  property: string;
  /** What the role points to in each theme, for example "color.neutral.1000" or "accent.700". */
  light: string;
  dark: string;
  description: string;
  /** True when the role follows the accent of the current module. */
  usesAccent: boolean;
};

type Leaf = { $value: { light: string; dark: string }; $description: string };

function isLeaf(node: unknown): node is Leaf {
  return typeof node === 'object' && node !== null && '$value' in node;
}

const strip = (reference: string) => reference.replace(/^\{|\}$/g, '');

function collect(node: unknown, path: string[], out: Role[]): Role[] {
  if (isLeaf(node)) {
    out.push({
      name: path.join('.'),
      group: path[0],
      property: `--fds-${path.join('-')}`,
      light: strip(node.$value.light),
      dark: strip(node.$value.dark),
      description: node.$description,
      usesAccent: node.$value.light.startsWith('{accent.') || node.$value.dark.startsWith('{accent.'),
    });
    return out;
  }
  if (typeof node !== 'object' || node === null) return out;
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith('$')) collect(child, [...path, key], out);
  }
  return out;
}

/** Every color role in the order of the token file. */
export const allRoles: Role[] = collect(roles, [], []);

/** The groups in the order of the token file. */
export const roleGroups: string[] = [...new Set(allRoles.map((role) => role.group))];

export const accentRoles: Role[] = allRoles.filter((role) => role.usesAccent);

/** Module name and the color scale its accent points to. */
export const accentModules: [string, string][] = Object.entries(accent.accent.modules);

export const defaultAccent: string = accent.accent.default;
