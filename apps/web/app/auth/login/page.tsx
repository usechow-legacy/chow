import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import LoginForm from "./components/login-form";

export const metadata: Metadata = {
  title: "Login | Chow",
};

export default function Login() {
  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Log In</CardTitle>
          <CardDescription>Hello! Welcome back! Please log in to continue.</CardDescription>
        </CardHeader>

        <LoginForm />
      </Card>
    </div>
  );
}
