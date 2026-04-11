import { JSX } from "react/jsx-runtime";
import "../app/globals.css";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      test: "todo",
    },

    backgrounds: {
      default: "dark",
      values: [
        { name: "dark", value: "#05070A" },
        { name: "surface", value: "#121826" },
      ],
    },
  },

  decorators: [
    (Story: any) => (
      <div
        className="p-8 min-h-screen bg-[#05070A] text-white font-sans antialiased"
        style={{ background: "#05070A" }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;