import {
  DropdownMenuItem,
  NAV_ITEMS,
  navItems,
  SettingsDialog,
  SettingsDialogContent,
  SettingsDialogTrigger,
} from "@chow/ui";
import { SettingsIcon } from "lucide-react";
import { useState } from "react";
import PersonalInformation from "./personal-information";
import UpdatePassword from "./update-password";

export default function Settings() {
  const [active, setActive] = useState(navItems.user.at(0)!);

  return (
    <SettingsDialog>
      <DropdownMenuItem
        onClick={(event) => {
          event.preventDefault();
        }}
      >
        <SettingsDialogTrigger>
          <div className="inline-flex w-full items-center gap-2">
            <SettingsIcon className="size-4 opacity-60" aria-hidden="true" />
            <span>Settings</span>
          </div>
        </SettingsDialogTrigger>
      </DropdownMenuItem>

      <SettingsDialogContent active={active} setActive={setActive}>
        {renderActivePanel(active)}
      </SettingsDialogContent>
    </SettingsDialog>
  );
}

const renderActivePanel = (item: { id: string; name: string }) => {
  switch (item.id) {
    case NAV_ITEMS.PERSONAL_INFORMATION:
      return <PersonalInformation />;
    case NAV_ITEMS.SECURITY:
      return <UpdatePassword />;
    case NAV_ITEMS.PREFERENCES:
      return item.name;
    case NAV_ITEMS.NOTIFICATIONS:
      return item.name;
    case NAV_ITEMS.GENERAL:
      return item.name;
    case NAV_ITEMS.TEAM:
      return item.name;
    case NAV_ITEMS.BILLING:
      return item.name;
    case NAV_ITEMS.INTEGRATIONS:
      return item.name;
    case NAV_ITEMS.ANALYTICS:
      return item.name;
    default:
      throw new Error(`Item not found: ${item.id}`);
  }
};
