import type { Preview } from "@storybook/react-vite";

// Load the design system's tokens, fonts and component classes so every
// story renders with the real Apex Detailing styling.
import "../src/styles.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "clinic",
      values: [
        { name: "clinic", value: "#f7f8fa" },
        { name: "white", value: "#ffffff" },
        { name: "carbon", value: "#0a0e16" },
      ],
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
