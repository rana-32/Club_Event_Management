import Link from "next/link";

export default function AuthCard({ children, className = "" }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#E9E6FB] px-4 py-10 dark:bg-[#141226]">
      <div
        className={`w-full max-w-[430px] rounded-[26px] bg-white px-6 py-8 shadow-[0_30px_80px_-50px_rgba(80,51,216,0.45)] dark:bg-[#1c1930] dark:ring-1 dark:ring-white/10 sm:px-8 sm:py-9 ${className}`}
      >
        {children}
      </div>
      <Link
        href="/"
        className="mt-6 text-[11px] font-medium text-muted transition hover:text-primary dark:text-white/50 dark:hover:text-[#a493ff]"
      >
        ← Back to ClubSphere
      </Link>
    </div>
  );
}