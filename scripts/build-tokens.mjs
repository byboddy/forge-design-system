// Builds src/tokens/tokens.generated.css from the JSON files in src/tokens/color, src/tokens/size and src/tokens/typography.
// Run with "npm run tokens". The script stops with a message if a token file breaks a rule.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const colorDir = join(root, 'src/tokens/color');
const sizeDir = join(root, 'src/tokens/size');
const typographyDir = join(root, 'src/tokens/typography');
const outFile = join(root, 'src/tokens/tokens.generated.css');

const PREFIX = 'fds';
const THEMES = ['light', 'dark'];
const ACCENT_FILE = 'accent.json';
const ROLES_FILE = 'roles.json';

function fail(message) {
  console.error(`Tokens: ${message}`);
  process.exit(1);
}

function readJson(name, dir = colorDir) {
  try {
    return JSON.parse(readFileSync(join(dir, name), 'utf8'));
  } catch (error) {
    fail(`cannot read ${name}: ${error.message}`);
  }
}

// 1. Color scales: every other file in the folder holds one scale under "color".
const scales = {};
const scaleFiles = readdirSync(colorDir)
  .filter((name) => name.endsWith('.json') && name !== ACCENT_FILE && name !== ROLES_FILE)
  .sort();

for (const file of scaleFiles) {
  const groups = readJson(file).color ?? fail(`${file} has no "color" group`);
  for (const [scale, steps] of Object.entries(groups)) {
    scales[scale] = {};
    for (const [step, token] of Object.entries(steps)) {
      if (step.startsWith('$')) continue;
      const path = `color.${scale}.${step}`;
      if (!/^#[0-9A-F]{6}$/.test(token.$value ?? '')) fail(`${path} must be a color like #1A2B3C in capital letters`);
      if ('alpha' in token && !(typeof token.alpha === 'number' && token.alpha > 0 && token.alpha < 1)) {
        fail(`${path} has an alpha that is not a number between 0 and 1`);
      }
      scales[scale][step] = token;
    }
  }
}

function cssColor(token) {
  if (!('alpha' in token)) return token.$value;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(token.$value.slice(i, i + 2), 16));
  return `rgb(${r} ${g} ${b} / ${token.alpha})`;
}

// 2. Accent: one color scale for each module.
const accent = readJson(ACCENT_FILE).accent ?? fail(`${ACCENT_FILE} has no "accent" group`);
const modules = Object.entries(accent.modules ?? {});
if (modules.length === 0) fail(`${ACCENT_FILE} lists no modules`);
if (!(accent.default in accent.modules)) fail(`the default accent "${accent.default}" is not one of the modules`);
for (const [module, scale] of modules) {
  if (!/^[a-z][a-z0-9-]*$/.test(module)) fail(`the module name "${module}" must use small letters, digits and hyphens`);
  if (!scales[scale]) fail(`the module "${module}" points to the unknown scale "${scale}"`);
}
const accentSteps = Object.keys(scales[accent.modules[accent.default]]);
for (const [module, scale] of modules) {
  const steps = Object.keys(scales[scale]);
  if (steps.length !== accentSteps.length || steps.some((step, i) => step !== accentSteps[i])) {
    fail(`the scale "${scale}" of the module "${module}" does not have the same steps as the default accent scale`);
  }
}

// 3. Roles: what components use. Each role points to a scale step or an accent step in both themes.
function variable(reference, owner) {
  const match = /^\{(.+)\}$/.exec(reference ?? '');
  if (!match) fail(`${owner} must be a reference like {color.neutral.100}, not a raw value`);
  const parts = match[1].split('.');
  const known =
    (parts.length === 3 && parts[0] === 'color' && scales[parts[1]]?.[parts[2]]) ||
    (parts.length === 2 && parts[0] === 'accent' && accentSteps.includes(parts[1]));
  if (!known) fail(`Unknown token reference ${reference} in ${owner}`);
  return `var(--${PREFIX}-${parts.join('-')})`;
}

const roles = [];
function collect(node, path) {
  if (node && typeof node === 'object' && '$value' in node) {
    const name = path.join('.');
    if (typeof node.$description !== 'string' || node.$description.trim() === '') fail(`Missing $description for ${name}`);
    const value = node.$value;
    const themes = value && typeof value === 'object' ? Object.keys(value) : [];
    if (themes.length !== THEMES.length || THEMES.some((theme) => !themes.includes(theme))) {
      fail(`${name} must have exactly these values: ${THEMES.join(', ')}`);
    }
    const values = Object.fromEntries(THEMES.map((theme) => [theme, variable(value[theme], `${name} (${theme})`)]));
    const usesAccent = THEMES.some((theme) => value[theme].startsWith('{accent.'));
    roles.push({ name, property: `--${PREFIX}-${path.join('-')}`, description: node.$description, values, usesAccent });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (!child || typeof child !== 'object') fail(`${[...path, key].join('.')} is not a token or a group`);
    collect(child, [...path, key]);
  }
}
collect(readJson(ROLES_FILE), []);
if (roles.length === 0) fail(`${ROLES_FILE} holds no roles`);
const accentRoles = roles.filter((role) => role.usesAccent);

// 4. Sizes: spacing, radius and border width. They are the same in every theme and module.
const sizes = [];
function collectSizes(node, path) {
  if (node && typeof node === 'object' && '$value' in node) {
    const name = path.join('.');
    const match = /^(\d+)px$/.exec(node.$value);
    if (!match) fail(`${name} must be a whole number of pixels like 8px`);
    if (path[0] === 'space') {
      if (path[1] !== match[1]) fail(`${name} must be named after its value: space.${match[1]} for ${node.$value}`);
    } else if (typeof node.$description !== 'string' || node.$description.trim() === '') {
      fail(`Missing $description for ${name}`);
    }
    sizes.push({ name, property: `--${PREFIX}-${path.join('-')}`, value: node.$value, description: node.$description });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (!child || typeof child !== 'object') fail(`${[...path, key].join('.')} is not a token or a group`);
    collectSizes(child, [...path, key]);
  }
}
for (const file of readdirSync(sizeDir).filter((name) => name.endsWith('.json')).sort()) {
  collectSizes(readJson(file, sizeDir), []);
}
if (sizes.length === 0) fail('src/tokens/size holds no tokens');
for (const size of sizes) {
  if (roles.some((role) => role.property === size.property)) fail(`${size.name} has the same name as a color role`);
}

// 5. Typography: font values and the text styles built from them.
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const font = readJson('font.json', typographyDir).font ?? fail('font.json has no "font" group');
const fontValues = [];
for (const [group, tokens] of Object.entries(font)) {
  for (const [key, token] of Object.entries(tokens)) {
    if (key.startsWith('$')) continue;
    const value = Array.isArray(token.$value) ? token.$value.join(', ') : token.$value;
    if (value === undefined || value === '') fail(`font.${group}.${key} has no value`);
    fontValues.push({ path: `font.${group}.${key}`, property: `--${PREFIX}-font-${kebab(group)}-${key}`, value });
  }
}
function fontVariable(reference, owner) {
  const match = /^\{(.+)\}$/.exec(reference ?? '');
  const found = match && fontValues.find((entry) => entry.path === match[1]);
  if (!found) fail(`Unknown token reference ${reference} in ${owner}`);
  return `var(${found.property})`;
}
const textStyles = [];
function collectText(node, path) {
  if (node && typeof node === 'object' && '$value' in node) {
    const name = path.join('.');
    if (typeof node.$description !== 'string' || node.$description.trim() === '') fail(`Missing $description for ${name}`);
    const part = (key) => fontVariable(node.$value[key], `${name} (${key})`);
    textStyles.push({
      name,
      property: `--${PREFIX}-font-${path.slice(1).join('-')}`,
      description: node.$description,
      value: `${part('fontWeight')} ${part('fontSize')}/${part('lineHeight')} ${part('fontFamily')}`,
    });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    collectText(child, [...path, key]);
  }
}
collectText(readJson('text.json', typographyDir), []);
if (textStyles.length === 0) fail('text.json holds no text styles');
for (const style of textStyles) {
  if (fontValues.some((entry) => entry.property === style.property)) fail(`${style.name} has the same name as a font value`);
}

// 6. Write the stylesheet.
const lines = [];
const block = (selectors, declarations) => {
  lines.push(`${selectors.join(',\n')} {`, ...declarations.map((line) => `  ${line}`), '}', '');
};
const roleLines = (list, theme, withDescriptions) =>
  list.flatMap((role) => [
    ...(withDescriptions ? [`/* ${role.description} */`] : []),
    `${role.property}: ${role.values[theme]};`,
  ]);

lines.push('/* Generated by scripts/build-tokens.mjs from src/tokens. Do not edit: change the JSON and run "npm run tokens". */', '');

lines.push('/* Color scales. Components do not use these; they use the roles below. */');
block(
  [':root'],
  Object.entries(scales).flatMap(([scale, steps]) =>
    Object.entries(steps).map(([step, token]) => `--${PREFIX}-color-${scale}-${step}: ${cssColor(token)};`),
  ),
);

lines.push(`/* Accent scale of the current module, set with data-accent. Without it the "${accent.default}" scale applies. */`);
for (const [module, scale] of modules) {
  block(
    [...(module === accent.default ? [':root'] : []), `[data-accent="${module}"]`],
    accentSteps.map((step) => `--${PREFIX}-accent-${step}: var(--${PREFIX}-color-${scale}-${step});`),
  );
}

lines.push('/* Roles in the light theme, which is the default. */');
block([':root', '[data-theme="light"]'], ['color-scheme: light;', ...roleLines(roles, 'light', true)]);

lines.push('/* Roles in the dark theme, set with data-theme="dark". */');
block(['[data-theme="dark"]'], ['color-scheme: dark;', ...roleLines(roles, 'dark', false)]);

lines.push(
  '/* A custom property keeps the value it had where it was declared. The roles that point to the accent scale',
  '   are therefore declared again wherever data-accent changes the scale, once for each theme around it.',
  '   This covers a theme set on the page and one area of the other theme inside it, not deeper theme nesting. */',
);
block(['[data-accent]'], roleLines(accentRoles, 'light', false));
block(['[data-theme="dark"] [data-accent]', '[data-theme="dark"][data-accent]'], roleLines(accentRoles, 'dark', false));
block(['[data-theme="light"] [data-accent]', '[data-theme="light"][data-accent]'], roleLines(accentRoles, 'light', false));

lines.push('/* Sizes: spacing, radius and border width. */');
block(
  [':root'],
  sizes.flatMap((size) => [...(size.description ? [`/* ${size.description} */`] : []), `${size.property}: ${size.value};`]),
);

lines.push('/* Typography: font values, then text styles for the "font" property, for example font: var(--fds-font-body-md-strong). */');
block(
  [':root'],
  [
    ...fontValues.map((entry) => `${entry.property}: ${entry.value};`),
    ...textStyles.flatMap((style) => [`/* ${style.description} */`, `${style.property}: ${style.value};`]),
  ],
);

const css = `${lines.join('\n').trimEnd()}\n`;
writeFileSync(outFile, css);

const stepCount = Object.values(scales).reduce((sum, steps) => sum + Object.keys(steps).length, 0);
const hash = createHash('sha256').update(css).digest('hex');
console.log(
  `Tokens: ${stepCount} scale steps, ${modules.length} accent modules, ${roles.length} roles, ${sizes.length} sizes, ${textStyles.length} text styles, sha256 ${hash}`,
);
