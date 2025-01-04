import "@repo/ui/dist/index.css";
import type { Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        Light: "ui-light",
        Dark: "ui-dark",
      },
      defaultTheme: "Dark",
    }),
  ],
};

export default preview;
