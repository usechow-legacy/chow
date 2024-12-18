import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ResetPasswordForm from "./components/reset-password-form";

export default async function ResetPassword(props: { searchParams: Promise<{ code: string }> }) {
  const searchParams = await props.searchParams;

  const { code } = searchParams;

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Reset password</CardTitle>
          <CardDescription className="w-4/5 font-normal">Reset your account password.</CardDescription>
        </CardHeader>
        <ResetPasswordForm code={code} />
      </Card>
    </div>
  );
}
