"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="ui-toaster ui:group"
      toastOptions={{
        classNames: {
          toast:
            "ui:group ui-toast ui:group-[.toaster]:bg-background ui:group-[.toaster]:text-foreground ui:group-[.toaster]:border-border ui:group-[.toaster]:shadow-lg",
          description: "ui:group-[.toast]:text-muted-foreground",
          actionButton:
            "ui:group-[.toast]:bg-primary ui:group-[.toast]:text-primary-foreground",
          cancelButton:
            "ui:group-[.toast]:bg-muted ui:group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
