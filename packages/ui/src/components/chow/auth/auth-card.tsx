import {
  ButtonWithLoader,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import React from "react";

type AuthCardProps = {
  title: string;
  description: string;
} & React.ComponentProps<typeof Card>;

export function AuthCard({
  title,
  description,
  children,
  className,
}: AuthCardProps) {
  return (
    <Card className={cn("ui:w-full", className)}>
      <CardHeader>
        <CardTitle className="ui:text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      {children}
    </Card>
  );
}

type AuthCardContentProps = {} & React.ComponentProps<typeof CardContent>;

export function AuthCardContent({ children }: AuthCardContentProps) {
  return (
    <CardContent className="ui:flex ui:flex-col ui:gap-4">
      {children}
    </CardContent>
  );
}

type AuthCardFooterProps = {
  label: string;
  isPending?: boolean;
} & React.ComponentProps<typeof CardFooter>;

export function AuthCardFooter({
  children,
  label,
  isPending = false,
}: AuthCardFooterProps) {
  return (
    <CardFooter className="ui:flex ui:flex-col ui:gap-4">
      <ButtonWithLoader className="ui:w-full" isPending={isPending}>
        {label}
      </ButtonWithLoader>

      {children}
    </CardFooter>
  );
}

type AuthCardFooterLinkProps = {
  label?: string;
} & React.ComponentProps<"div">;

export function AuthCardFooterLink({
  children,
  label,
}: AuthCardFooterLinkProps) {
  return (
    <div className="ui:inline-flex ui:items-center ui:gap-2 ui:text-sm ui:text-muted-foreground">
      {label}
      <p className="ui:underline-offset-4 ui:hover:underline">{children}</p>
    </div>
  );
}
