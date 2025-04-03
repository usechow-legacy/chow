import type { Meta, StoryObj } from "@storybook/react";
import {
  navItems,
  SettingsDialog,
  SettingsDialogContent,
  SettingsDialogTrigger,
} from "./dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const meta: Meta = {
  title: "Components/Chow/Settings/Dialog",
  component: SettingsDialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => {
      const [active, setActive] = useState(navItems.user.at(0)!);

      return (
        <Story
          args={{
            children: (
              <div>
                <SettingsDialogTrigger>
                  <Button size="sm">Open Dialog</Button>
                </SettingsDialogTrigger>

                <SettingsDialogContent active={active} setActive={setActive}>
                  aaa
                </SettingsDialogContent>
              </div>
            ),
          }}
        />
      );
    },
  ],
  argTypes: {},
} satisfies Meta<typeof SettingsDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
