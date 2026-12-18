import Link from "next/link";
import { Users } from "lucide-react";
import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Log in — ClubSphere",
};

export default function LoginPage() {
  return (
    <AuthCard>
      <div className="flex flex-col items-center text-center">
        <Link
          href="/"
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-float"
          aria-label="ClubSphere home"
        >
          <Users className="h-6 w-6" />
        </Link>
        <h1 className="mt-4 text-[26px] font-extrabold tracking-tight text-ink dark:text-white">
          Welcome back
        </h1>
        <p className="mt-1.5 text-[12px] text-muted dark:text-white/60">
          Log in to continue to ClubSphere
        </p>
      </div>

      <div className="mt-6">
        <LoginForm />
      </div>
    </AuthCard>
  );
}