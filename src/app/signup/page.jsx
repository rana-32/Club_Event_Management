import AuthCard from "@/components/AuthCard";
import SignupForm from "@/components/SignupForm";

export const metadata = {
  title: "Join ClubSphere",
};

export default function SignupPage() {
  return (
    <AuthCard>
      <div className="text-center">
        <h1 className="text-[26px] font-extrabold tracking-tight text-ink dark:text-white">
          Join ClubSphere
        </h1>
        <p className="mt-1.5 text-[12px] text-muted dark:text-white/60">
          Create your account to find and join clubs
        </p>
      </div>

      <div className="mt-5">
        <SignupForm />
      </div>
    </AuthCard>
  );
}