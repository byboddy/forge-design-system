import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/fonts/inter/inter.css';
import '../src/tokens/tokens.generated.css';
import accent from '../src/tokens/color/accent.json';
import { ThemeScope } from './ThemeScope';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
  // Toolbar switches for the theme and the module. They act on the pages under Components.
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
    accent: {
      description: 'Module',
      toolbar: { title: 'Module', icon: 'paintbrush', items: Object.keys(accent.accent.modules), dynamicTitle: true },
    },
  },
  initialGlobals: {
    theme: 'light',
    accent: accent.accent.default,
  },
  decorators: [
    (Story, context) =>
      context.title.startsWith('Components/') ? (
        <ThemeScope theme={context.globals.theme} accent={context.globals.accent}>
          <Story />
        </ThemeScope>
      ) : (
        <Story />
      ),
  ],
});
