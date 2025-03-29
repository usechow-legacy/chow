"use client";

import { acceptInvite } from "@/actions/invites.actions";
import { uri } from "@/lib/constants";
import { Cross2Icon } from "@radix-ui/react-icons";
import { LoaderCircle } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function JoinProject() {
  const [error, setError] = useState<string | undefined>(undefined);
  const searchParams = useSearchParams();
  const router = useRouter();

  const { execute } = useAction(acceptInvite, {
    onExecute: () => {
      setError(undefined);
    },
    onError: () => {
      setError("Invalid or corrupted invitation link. Please request a new invitation and try again.");
    },
    onSuccess: ({ data }) => {
      router.push(uri.project.index(data?.project));
    },
  });

  useEffect(() => {
    if (execute && searchParams) {
      execute({ token: searchParams.get("token") || "" });
    }
  }, [execute, searchParams]);

  if (error) {
    return (
      <div className="flex flex-col space-y-4 items-center justify-center w-full h-full">
        <div className="p-3 border border-tertiary rounded-lg">
          <Cross2Icon className="text-dark-gray size-8" />
        </div>

        <div className="flex flex-col items-center justify-center space-y-1">
          <h2 className="font-medium">An error occured</h2>
          <p className="text-sm text-center text-dark-gray max-w-80">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full h-full">
      <LoaderCircle className="animate-spin" size={16} strokeWidth={2} aria-hidden="true" />
    </div>
  );
}
