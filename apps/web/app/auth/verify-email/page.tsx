import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import VerifyEmailForm from "./components/verify-email-form";

export default async function VerifyEmail(props: { searchParams: Promise<{ email: string; code: string }> }) {
  const searchParams = await props.searchParams;

  const { email, code } = searchParams;

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Verify your account</CardTitle>
          <CardDescription className="w-4/5 font-normal">We sent a code to your email address.</CardDescription>
        </CardHeader>

        <VerifyEmailForm email={email} code={code} />
      </Card>
    </div>
  );
}
