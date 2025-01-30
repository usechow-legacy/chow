import { Button } from "@/components/ui/button";
import { CircleCheck, X } from "lucide-react";
import { toast } from "sonner";

type Props = {
  t: string | number;
  message: string;
};

export function SuccessSonner({ t, message }: Props) {
  return (
    <div className="ui-w-[var(--width)] ui-z-[100] ui-max-w-[400px] ui-rounded-lg ui-border ui-border-border ui-bg-background ui-px-4 ui-py-3 ui-shadow-lg ui-shadow-black/5">
      <div className="ui-flex ui-gap-2">
        <p className="ui-grow ui-text-sm">
          <CircleCheck
            className="-ui-mt-0.5 ui-me-3 ui-inline-flex ui-text-emerald-500"
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
          {message}
        </p>
        <Button
          variant="ghost"
          className="group -ui-my-1.5 -ui-me-2 ui-size-8 ui-shrink-0 ui-p-0 hover:ui-bg-transparent"
          onClick={() => toast.dismiss(t)}
          aria-label="Close notification"
        >
          <X
            size={16}
            strokeWidth={2}
            className="ui-opacity-60 ui-transition-opacity group-hover:ui-opacity-100"
            aria-hidden="true"
          />
        </Button>
      </div>
    </div>
  );
}
