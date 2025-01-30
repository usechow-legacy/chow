import { Meta, StoryObj } from "@storybook/react";
import { ContentDataTable } from "./data-table";
import { columns, Item } from "./columns";

const items: Array<Item> = [
  {
    id: 1,
    text_field: "Text field",
    second_text: null,
    created_at: "2025-01-28T22:03:12.264Z",
    updated_at: "2025-01-28T22:03:12.264Z",
  },
  {
    id: 2,
    text_field: "Simple text",
    second_text: "Second text",
    created_at: "2025-01-28T22:06:01.189Z",
    updated_at: "2025-01-28T22:06:01.189Z",
  },
];

const meta: Meta = {
  title: "Components/Chow/Entities/Table",
  component: ContentDataTable,
  decorators: [
    (Story) => (
      <div className="ui-border-border ui-border">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta<typeof ContentDataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    columns,
    data: items,
  },
};
