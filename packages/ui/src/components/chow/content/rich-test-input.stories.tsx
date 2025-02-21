import { Meta, StoryObj } from "@storybook/react";
import { RichTextInput } from "./rich-text-input";

const meta: Meta = {
  title: "Components/Chow/Content/Fields/RichText",
  component: RichTextInput,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => {
      return (
        <div className="ui-w-96">
          <Story />
        </div>
      );
    },
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof RichTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
