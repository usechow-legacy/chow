import { Meta, StoryObj } from "@storybook/react";
import { UserMenu, UserMenuContent, UserMenuTrigger } from "./user-menu";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";

const meta: Meta = {
  title: "Components/Chow/Core/UserMenu",
  component: UserMenu,
  parameters: {
    layout: "centered",
  },
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <UserMenuTrigger
          image="https://i.pinimg.com/736x/ed/6d/c6/ed6dc6f20eb762cba0d3379b990fda9b.jpg"
          label="BH"
        />
        <UserMenuContent>
          <DropdownMenuItem>
            <LogOut
              size={16}
              strokeWidth={2}
              className="ui-opacity-60"
              aria-hidden="true"
            />
            <span>Logout</span>
          </DropdownMenuItem>
        </UserMenuContent>
      </>
    ),
  },
};
