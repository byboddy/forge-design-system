// Builds src/icons/icons.generated.ts from the SVG files in src/icons/svg.
// The SVG files are the source of truth. The generated file is never edited by hand and is not committed.
// It also checks src/icons/usage.json, which says what an icon means in Forge, and copies that meaning into the code.
// An icon may have no entry there yet.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svgDir = join(root, 'src', 'icons', 'svg');
const outFile = join(root, 'src', 'icons', 'icons.generated.ts');
const usageFile = join(root, 'src', 'icons', 'usage.json');

// One contract for every icon, so Lucide icons and our own icons look and behave the same.
const ROOT_REQUIRED = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '2',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};
const ROOT_OPTIONAL = { xmlns: 'http://www.w3.org/2000/svg', width: '24', height: '24' };
const ROOT_IGNORED = ['class'];
const SHAPES = ['path', 'circle', 'rect', 'line', 'ellipse', 'polyline', 'polygon'];
const GEOMETRY = ['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height', 'x1', 'y1', 'x2', 'y2', 'points'];
const FILL_VALUES = ['currentColor', 'none'];
const FILE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*\.svg$/;

// 'key="value"' pairs of one tag. Returns null when anything else is left over.
function readAttributes(source) {
  const attributes = {};
  const rest = source.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (_, key, value) => {
    attributes[key] = value;
    return '';
  });
  return rest.trim() === '' ? attributes : null;
}

// 'trash-2' -> 'Trash2Icon'
function exportName(name) {
  return name.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('') + 'Icon';
}

function readIcon(file, errors) {
  const fail = (message) => errors.push(`${file}: ${message}`);
  if (!FILE_NAME.test(file)) {
    fail('the file name must be lowercase letters, digits and hyphens, for example "trash-2.svg"');
    return null;
  }
  const text = readFileSync(join(svgDir, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const svg = text.match(/^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);
  if (!svg) {
    fail('the file must hold one <svg> element and nothing else');
    return null;
  }

  const rootAttributes = readAttributes(svg[1]);
  if (!rootAttributes) {
    fail('cannot read the attributes of <svg>; use key="value" with double quotes');
    return null;
  }
  for (const [key, value] of Object.entries(ROOT_REQUIRED)) {
    if (rootAttributes[key] !== value) fail(`<svg> must have ${key}="${value}"`);
  }
  for (const [key, value] of Object.entries(rootAttributes)) {
    if (key in ROOT_REQUIRED || ROOT_IGNORED.includes(key)) continue;
    if (!(key in ROOT_OPTIONAL)) fail(`<svg> must not have the attribute "${key}"`);
    else if (ROOT_OPTIONAL[key] !== value) fail(`<svg> ${key} must be "${ROOT_OPTIONAL[key]}"`);
  }

  const nodes = [];
  const rest = svg[2].replace(/<([a-zA-Z]+)\b([^<>]*?)\/>/g, (_, tag, source) => {
    const attributes = readAttributes(source);
    if (!SHAPES.includes(tag)) fail(`<${tag}> is not allowed; use only ${SHAPES.join(', ')}`);
    else if (!attributes) fail(`cannot read the attributes of <${tag}>; use key="value" with double quotes`);
    else {
      for (const [key, value] of Object.entries(attributes)) {
        if (key === 'fill') {
          if (!FILL_VALUES.includes(value)) fail(`<${tag}> fill must be "currentColor" or "none", not "${value}"`);
        } else if (!GEOMETRY.includes(key)) {
          fail(`<${tag}> must not have the attribute "${key}"; color and line come from <svg>`);
        }
      }
      nodes.push([tag, attributes]);
    }
    return '';
  });
  if (rest.trim() !== '') fail('only flat shapes are allowed inside <svg>: no groups, masks, clip paths, styles or text');
  if (nodes.length === 0) fail('the icon has no shapes');
  return nodes;
}

const files = readdirSync(svgDir).filter((file) => file.toLowerCase().endsWith('.svg')).sort();
const errors = [];
const seen = new Map();
const icons = [];

for (const file of files) {
  const nodes = readIcon(file, errors);
  if (!nodes) continue;
  const name = file.slice(0, -4);
  const exported = exportName(name);
  if (seen.has(exported)) errors.push(`${file}: gives the same name ${exported} as ${seen.get(exported)}`);
  seen.set(exported, file);
  icons.push({ name, exported, nodes });
}

if (files.length === 0) errors.push('no SVG files found in src/icons/svg');

const names = files.map((file) => file.slice(0, -4));

// usage.json lists only the icons Forge has given a meaning. Every entry must be complete and point to real things.
const usage = JSON.parse(readFileSync(usageFile, 'utf8'));
const filled = (value) => typeof value === 'string' && value.trim() !== '';
for (const [id, group] of Object.entries(usage.groups)) {
  if (!filled(group.title) || !filled(group.description)) errors.push(`usage.json: the group "${id}" needs a title and a description`);
}
for (const [name, entry] of Object.entries(usage.icons)) {
  if (!names.includes(name)) errors.push(`usage.json: "${name}" has no SVG file in src/icons/svg`);
  if (!(entry.group in usage.groups)) errors.push(`usage.json: "${name}" uses the group "${entry.group}", which is not defined`);
  if (entry.purpose !== 'single' && entry.purpose !== 'multi') errors.push(`usage.json: "${name}" purpose must be "single" or "multi"`);
  if (!filled(entry.use)) errors.push(`usage.json: "${name}" needs a "use" sentence`);
  if (typeof entry.notFor !== 'string') errors.push(`usage.json: "${name}" needs "notFor"; leave it empty ("") when there is nothing to say`);
}

// The meaning goes into the code as a comment, so it is visible where an icon is imported and used.
const comment = (name) => {
  const entry = usage.icons[name];
  if (!entry) return 'Not in the Forge set yet. Give it a meaning in src/icons/usage.json before using it.';
  const text = filled(entry.notFor) ? `${entry.use.trim()} Not for: ${entry.notFor.trim()}` : entry.use.trim();
  return `Forge: ${text}`.replace(/\*\//g, '* /');
};
const lines = icons.map(
  ({ name, exported, nodes }) =>
    `/** ${comment(name)} */\nexport const ${exported} = /*#__PURE__*/ createIcon(${JSON.stringify(name)}, ${JSON.stringify(nodes)});`,
);

if (errors.length > 0) {
  console.error(`Icons: ${errors.length} problem(s), nothing was written.\n` + errors.map((error) => `  ${error}`).join('\n'));
  process.exit(1);
}

const output = [
  '// Generated by scripts/build-icons.mjs from src/icons/svg. Do not edit and do not commit.',
  "import { createIcon } from './createIcon';",
  '',
  ...lines,
  '',
].join('\n');

if (!existsSync(outFile) || readFileSync(outFile, 'utf8') !== output) writeFileSync(outFile, output);
console.log(`Icons: ${lines.length} built, sha256 ${createHash('sha256').update(output).digest('hex')}`);
