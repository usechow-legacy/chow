import { ButtonWithLoader } from "@/components/ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SettingsCardProps = {
  children: React.ReactNode;
};

export function SettingsCard({ children }: SettingsCardProps) {
  return (
    <Card className="ui:py-0 ui:shadow-none ui:overflow-hidden">
      {children}
    </Card>
  );
}

type SettingsCardHeaderProps = {
  title: string;
  description: string;
  className?: string;
};

export function SettingsCardHeader({
  title,
  description,
  className = "",
}: SettingsCardHeaderProps) {
  return (
    <CardHeader className={cn("ui:pt-6", className)}>
      <CardTitle className="ui:font-medium">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
  );
}

type SettingsCardContentProps = {
  children: React.ReactNode;
  className?: string;
};

export function SettingsCardContent({
  children,
  className = "",
}: SettingsCardContentProps) {
  return <CardContent className={cn(className)}>{children}</CardContent>;
}

type SettingsCardFooterProps = {
  description: string;
  hasAction?: boolean;
  disabled?: boolean;
  isPending?: boolean;
};

export function SettingsCardFooter({
  description,
  hasAction = false,
  disabled = false,
  isPending = false,
}: SettingsCardFooterProps) {
  return (
    <CardFooter className="ui:bg-muted ui:dark:bg-transparent ui:inline-flex ui:items-center ui:justify-between ui:py-2 ui:border-t ui:border-border">
      <p className="ui:h-8 ui:inline-flex ui:items-center ui:text-xs ui:text-muted-foreground">
        {description}
      </p>

      {hasAction && (
        <ButtonWithLoader
          type="submit"
          size="sm"
          disabled={disabled}
          isPending={isPending}
        >
          Save
        </ButtonWithLoader>
      )}
    </CardFooter>
  );
}
