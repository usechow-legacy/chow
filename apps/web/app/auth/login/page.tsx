import LoginForm from "@/components/auth/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Chow",
};

export default function Login() {
  return (
    <div className="flex flex-row items-center justify-center w-full h-screen">
      <LoginForm />
    </div>
  );
}
