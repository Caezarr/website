import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Light / dark theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      // WonkaChat kit and product stories draw their own production surface (light only).
      if (context.title.startsWith('WonkaChat/')) return <Story />;
      const theme = context.globals.theme ?? 'light';
      document.documentElement.classList.toggle('dark', theme === 'dark');
      return (
        <div className={theme === 'dark' ? 'dark' : ''} style={{ padding: '1.5rem' }}>
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    options: {
      storySort: {
        // The kit is canonical. Legacy holds the pre-kit replicas, kept for reference only.
        order: [
          'WonkaChat',
          ['Kit', ['Foundations', 'Controls', 'Feedback', 'Patterns', 'Rules'], 'Product'],
          'Legacy',
        ],
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;