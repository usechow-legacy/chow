import { Meta, StoryObj } from "@storybook/react";
import {
  AuthCard,
  AuthCardFooter,
  AuthCardContent,
  AuthCardFooterLink,
} from "./auth-card";

const meta: Meta = {
  title: "Components/Chow/Auth/AuthCard",
  component: AuthCard,
  parameters: {
    layout: "centered",
  },
  decorators: [(Story) => <Story />],
  tags: ["autodocs"],
} satisfies Meta<typeof AuthCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Card",
    description: "Card description",
    children: (
      <div>
        <AuthCardContent>
          <div className="ui:w-96">form</div>
        </AuthCardContent>

        <AuthCardFooter label="Action">
          <AuthCardFooterLink label="Action label">Action</AuthCardFooterLink>
        </AuthCardFooter>
      </div>
    ),
  },
};
