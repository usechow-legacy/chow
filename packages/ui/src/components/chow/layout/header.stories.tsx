import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Archive } from "lucide-react";
import { Header } from "./header";

const meta: Meta = {
  title: "Components/Chow/Layout/Header",
  component: Header,
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Header",
  },
};

export const WithHelper: Story = {
  args: {
    title: "Header",
    helper: "#helper",
  },
};

export const WithActions: Story = {
  args: {
    title: "Header",
    children: (
      <div className="ui-flex ui-flex-row ui-space-x-2">
        <Button size="sm" variant="secondary">
          <Archive
            className="-ui-ms-1 ui-me-1 ui-opacity-60"
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
          Click Me!
        </Button>

        <Button size="sm">
          <Archive
            className="-ui-ms-1 ui-me-1 ui-opacity-60"
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
          Click Me!
        </Button>
      </div>
    ),
  },
};

export const WithHelperAndActions: Story = {
  args: {
    title: "Header",
    helper: "#helper",
    children: (
      <div className="ui-flex ui-flex-row ui-space-x-2">
        <Button size="sm" variant="secondary">
          <Archive
            className="-ui-ms-1 ui-me-1 ui-opacity-60"
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
          Click Me!
        </Button>

        <Button size="sm">
          <Archive
            className="-ui-ms-1 ui-me-1 ui-opacity-60"
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
          Click Me!
        </Button>
      </div>
    ),
  },
};
