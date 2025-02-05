import { Meta, StoryObj } from "@storybook/react";
import { MediaCard } from "./media-card";

const meta: Meta = {
  title: "Components/Chow/Media/Card",
  component: MediaCard,
  parameters: {
    layout: "centered",
  },
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof MediaCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    media: {
      id: 1,
      name: "Placeholder",
      description: "Description",
      size: "1024",
      url: "https://placehold.co/600x400",
    },
  },
};
