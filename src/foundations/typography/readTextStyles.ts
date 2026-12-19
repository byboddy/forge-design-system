import font from '../../tokens/typography/font.json';
import text from '../../tokens/typography/text.json';

// Reads the text style tokens and resolves their {references} to raw font tokens, for display in the docs only.
export type TextStyle = {
  name: string;
  description: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
};

type Group = { [key: string]: unknown };

// "{font.size.14}" -> the $value of font.size.14 in font.json. An unknown reference stops the page.
function resolve(reference: string): unknown {
  let node: unknown = font;
  for (const key of reference.slice(1, -1).split('.')) {
    node = (node as Group | undefined)?.[key];
  }
  const value = (node as Group | undefined)?.$value;
  if (value === undefined) {
    throw new Error(`Unknown token reference ${reference}`);
  }
  return value;
}

export function textStyles(): TextStyle[] {
  const styles: TextStyle[] = [];
  const walk = (group: Group, path: string[]) => {
    if (typeof group.$value === 'object' && group.$value !== null) {
      const value = group.$value as Record<string, string>;
      const name = path.join('.');
      // Every text style says where it is used. A style without a description stops the page.
      if (typeof group.$description !== 'string' || group.$description === '') {
        throw new Error(`Missing $description for ${name}`);
      }
      styles.push({
        name,
        description: group.$description,
        fontFamily: (resolve(value.fontFamily) as string[]).join(', '),
        fontSize: resolve(value.fontSize) as string,
        lineHeight: resolve(value.lineHeight) as string,
        fontWeight: resolve(value.fontWeight) as number,
      });
      return;
    }
    for (const [key, child] of Object.entries(group)) {
      if (!key.startsWith('$') && typeof child === 'object' && child !== null) {
        walk(child as Group, [...path, key]);
      }
    }
  };
  walk(text as Group, []);
  return styles;
}
