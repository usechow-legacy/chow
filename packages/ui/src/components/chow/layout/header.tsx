import { Button } from "@/components/ui/button";
import { Pencil, PlusIcon } from "lucide-react";

type Props = {
  title: string;
  helper?: string;
  children?: React.ReactNode;
};

export function Header({ title, helper, children }: Props) {
  return (
    <header className="ui-flex ui-flex-row ui-items-center ui-justify-between ui-border-b ui-p-2">
      <div className="ui-flex ui-flex-row ui-space-x-2 ui-items-baseline">
        <p className="ui-font-medium">{title}</p>
        {helper && (
          <span className="ui-text-sm ui-text-muted-foreground">{helper}</span>
        )}
      </div>

      {children}
    </header>
  );
}
