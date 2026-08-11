import type { Preview, Decorator } from "@storybook/nextjs-vite";
import React from "react";
import "../app/globals.css";

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme || "dark";
  return (
    <div
      className={theme === "dark" ? "dark" : ""}
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
        minHeight: "100vh",
        padding: "2rem",
        fontFamily:
          "var(--font-sans), Geist, ui-sans-serif, system-ui, -apple-system, sans-serif",
      }}
    >
      <Story />
    </div>
  );
};

const preview: Preview = {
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
    backgrounds: { disable: true },
  },
  globalTypes: {
    theme: {
      description: "Aegis color scheme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "dark",
  },
  decorators: [withTheme],
};

export default preview;
