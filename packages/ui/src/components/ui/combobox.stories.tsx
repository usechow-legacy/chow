import type { Meta, StoryObj } from "@storybook/react";
import { Combobox } from "./combobox";
import { useState } from "react";

const items = [
  {
    value: "0",
    label: "Next.js",
  },
  {
    value: "1",
    label: "SvelteKit",
  },
  {
    value: "2",
    label: "Nuxt.js",
  },
  {
    value: "3",
    label: "Remix",
  },
  {
    value: "4",
    label: "Astro",
  },
];

const meta: Meta = {
  title: "Components/Chow/Core/Combobox",
  component: Combobox,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      const [value, setValue] = useState("");

      return (
        <Story
          args={{
            items,
            value,
            onChange: (value: string) => {
              setValue(value);
            },
          }}
        />
      );
    },
  ],
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
