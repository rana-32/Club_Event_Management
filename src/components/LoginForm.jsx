"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Mail } from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      noValidate
    >
      <div className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="text-[11px] font-semibold text-ink dark:text-white/80"
          >
            Email
          </label>
          <div className="relative mt-1.5">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="field pl-10"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="text-[11px] font-semibold text-ink dark:text-white/80"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="field px-10"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-primary dark:text-[#b9a8ff]"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
          <div className="mt-2 text-right">
            <button
              type="button"
              className="text-[11px] font-semibold text-primary hover:underline dark:text-[#b9a8ff]"
            >
              Forgot password?
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 h-11 w-full rounded-xl bg-primary text-[13px] font-semibold text-white transition hover:bg-primary-hover"
      >
        Log in
      </button>

      {submitted && (
        <p className="mt-3 rounded-lg bg-primary-pale px-3 py-2 text-center text-[11px] font-medium text-primary">
          Demo mode — authentication will be connected in Phase 2.
        </p>
      )}

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#EFECF7] dark:bg-white/10" />
        <span className="text-[11px] text-muted dark:text-white/50">or</span>
        <span className="h-px flex-1 bg-[#EFECF7] dark:bg-white/10" />
      </div>

      <button
        type="button"
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[#E7E3F2] bg-white text-[13px] font-semibold text-ink transition hover:bg-surface dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/10"
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <p className="mt-6 text-center text-[11px] text-muted dark:text-white/60">
        New to club?{" "}
        <Link href="/signup" className="font-semibold text-primary hover:underline dark:text-[#b9a8ff]">
          Register
        </Link>
      </p>
    </form>
  );
}