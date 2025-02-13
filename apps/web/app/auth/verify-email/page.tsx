"use client";

import { verifyEmail } from "@/actions/auth.actions";
import messages from "@/lib/constants/messages";
import { ErrorSonner, toast } from "@chow/ui";
import { LoaderCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

export default function Page() {
  return (
    <Suspense>
      <VerifyEmail />
    </Suspense>
  );
}

function VerifyEmail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const email = searchParams.get("email") || "";

  useEffect(() => {
    console.log("entrato");
    verifyEmail({ code, email })
      .then(() => {
        router.push("/auth/login");
      })
      .catch(() => {
        toast.custom((t) => <ErrorSonner t={t} message={messages.core.errors.generic} />);
      });
  }, []);

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <LoaderCircle className="animate-spin" size={16} strokeWidth={2} aria-hidden="true" />
    </div>
  );
}
