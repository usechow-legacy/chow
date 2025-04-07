import { Input, SettingsCard, SettingsCardContent, SettingsCardFooter, SettingsCardHeader } from "@chow/ui";

export default function PersonalInformation() {
  return (
    <div className="flex flex-col gap-8">
      <SettingsCard>
        <div className="pt-6 inline-flex w-full items-center justify-between">
          <SettingsCardHeader
            title="Avatar"
            description="Click on the avatar to upload from your files."
            className="pt-0 w-full"
          />

          <SettingsCardContent>
            <div className="size-12 bg-muted rounded-full"></div>
          </SettingsCardContent>
        </div>

        <SettingsCardFooter description="Please use a valid email address." />
      </SettingsCard>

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
