// Checks the styles of components (src/components). A component takes its colors from role tokens only.
const scaleMessage = 'Use a role token such as --fds-text-primary. Color scales and accent steps are not for components.';

export default {
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color', 'color-mix'],
    'declaration-property-value-disallowed-list': [
      { '/.*/': ['/--fds-color-/', '/--fds-accent-/'] },
      { message: scaleMessage },
    ],
  },
};
