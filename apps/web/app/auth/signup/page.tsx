import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SignupForm from "./components/signup-form";

export default async function Signup(props: { searchParams: Promise<{ email: string; code: string }> }) {
  const searchParams = await props.searchParams;

  const { email, code } = searchParams;

  return (
    <div className="flex flex-row items-center justify-center w-full h-screen gap-x-2">
      <Card className="w-full max-w-md p-2">
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Sign Up</CardTitle>
          <CardDescription className="w-4/5 font-normal">Hello! Please create an account to continue.</CardDescription>
        </CardHeader>

        <SignupForm email={email} code={code} />
      </Card>
    </div>
  );
}
