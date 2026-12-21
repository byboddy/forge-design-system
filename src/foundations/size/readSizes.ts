import borderWidth from '../../tokens/size/border-width.json';
import radius from '../../tokens/size/radius.json';
import space from '../../tokens/size/space.json';

export type SizeToken = {
  /** Token path with dots, for example "radius.md". */
  name: string;
  /** The CSS custom property components use, for example "--fds-radius-md". */
  property: string;
  /** The value with its unit, for example "6px". */
  value: string;
  /** When to use the token. Spacing steps have none: their name is their value. */
  description?: string;
};

type Leaf = { $value: string; $description?: string };

function isLeaf(node: unknown): node is Leaf {
  return typeof node === 'object' && node !== null && '$value' in node;
}

function collect(node: unknown, path: string[], out: SizeToken[]): SizeToken[] {
  if (isLeaf(node)) {
    out.push({
      name: path.join('.'),
      property: `--fds-${path.join('-')}`,
      value: node.$value,
      description: node.$description,
    });
    return out;
  }
  if (typeof node !== 'object' || node === null) return out;
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith('$')) collect(child, [...path, key], out);
  }
  return out;
}

export const spaceTokens: SizeToken[] = collect(space, [], []);
export const radiusTokens: SizeToken[] = collect(radius, [], []);
export const borderWidthTokens: SizeToken[] = collect(borderWidth, [], []);
