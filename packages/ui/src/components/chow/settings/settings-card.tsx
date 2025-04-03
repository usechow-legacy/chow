import { ButtonWithLoader } from "@/components/ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SettingsCardProps = {
  children: React.ReactNode;
};

export function SettingsCard({ children }: SettingsCardProps) {
  return (
    <Card className="ui:py-0  ui:shadow-none ui:overflow-hidden">
      {children}
    </Card>
  );
}

type SettingsCardHeaderProps = {
  title: string;
  description: string;
};

export function SettingsCardHeader({
  title,
  description,
}: SettingsCardHeaderProps) {
  return (
    <CardHeader className="ui:pt-4">
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
  );
}

type SettingsCardContentProps = {
  children: React.ReactNode;
};

export function SettingsCardContent({ children }: SettingsCardContentProps) {
  return <CardContent>{children}</CardContent>;
}

type SettingsCardFooterProps = {
  description: string;
  disabled?: boolean;
};

export function SettingsCardFooter({
  description,
  disabled = false,
}: SettingsCardFooterProps) {
  return (
    <CardFooter className="ui:bg-muted ui:dark:bg-transparent ui:inline-flex ui:items-center ui:justify-between ui:py-2 ui:border-t ui:border-border">
      <p className="ui:text-xs ui:text-muted-foreground">{description}</p>

      <ButtonWithLoader size="sm" disabled={disabled}>
        Save
      </ButtonWithLoader>
    </CardFooter>
  );
}
