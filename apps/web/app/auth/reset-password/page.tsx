import ResetPasswordForm from "@/components/auth/reset-password-form";

export default async function ResetPassword({ searchParams }: { searchParams: Promise<{ code: string }> }) {
  const { code } = await searchParams;

  if (!code) {
    throw new Error("Invalid code");
  }

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <ResetPasswordForm code={code} />
    </div>
  );
}
