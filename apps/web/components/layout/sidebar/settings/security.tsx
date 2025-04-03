import { Input, SettingsCard, SettingsCardContent, SettingsCardFooter, SettingsCardHeader } from "@chow/ui";

export default function Security() {
  return (
    <div className="flex flex-col gap-8">
      <SettingsCard>
        <SettingsCardHeader title="Name" description="Please enter your full name, or a display name." />

        <SettingsCardContent>
          <Input placeholder="Bojack Horseman" />
        </SettingsCardContent>

        <SettingsCardFooter description="Please use 32 characters at maximum." hasAction />
      </SettingsCard>

      <SettingsCard>
        <SettingsCardHeader title="Email" description="Enter the email address you want to use to log in." />

        <SettingsCardContent>
          <Input placeholder="bojack@horseman.com" />
        </SettingsCardContent>

        <SettingsCardFooter description="Please use a valid email address." hasAction />
      </SettingsCard>
    </div>
  );
}
