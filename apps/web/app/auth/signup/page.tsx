import SignupForm from "@/components/auth/signup-form";

export default async function Signup(props: { searchParams: Promise<{ email: string; code: string }> }) {
  const searchParams = await props.searchParams;
  const { email, code } = searchParams;

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <SignupForm email={email} code={code} />
    </div>
  );
}
