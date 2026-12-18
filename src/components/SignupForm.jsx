"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Lock, Mail, Plus, User } from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";

function strengthOf(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

const barTones = [
  "bg-[#E7E3F2]",
  "bg-rose-400",
  "bg-amber-400",
  "bg-lime-500",
  "bg-emerald-500",
];

export default function SignupForm() {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [photo, setPhoto] = useState(null);
  const fileRef = useRef(null);
  const score = strengthOf(password);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      noValidate
    >
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="relative flex h-[86px] w-[86px] items-center justify-center rounded-full border-2 border-dashed border-primary/60 text-primary transition hover:bg-primary-pale dark:text-[#b9a8ff] dark:hover:bg-primary/20"
          aria-label="Add a profile photo"
        >
          {photo ? (
            <img
              src={photo}
              alt="Selected profile"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <User className="h-8 w-8" strokeWidth={1.6} />
          )}
          <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white ring-2 ring-white dark:ring-[#1c1930]">
            <Plus className="h-3.5 w-3.5" />
          </span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setPhoto(URL.createObjectURL(file));
          }}
        />
        <p className="mt-2.5 text-[10px] text-muted dark:text-white/50">
          Add a photo (optional)
        </p>
      </div>

      <div className="mt-5 space-y-3.5">
        <div>
          <label
            htmlFor="fullname"
            className="text-[11px] font-semibold text-ink dark:text-white/80"
          >
            Full name
          </label>
          <div className="relative mt-1.5">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              id="fullname"
              name="fullname"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className="field pl-10"
            />
          </div>
        </div>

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
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`h-1 rounded-full ${
                  score >= level ? barTones[level] : barTones[0]
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 h-11 w-full rounded-xl bg-primary text-[13px] font-semibold text-white transition hover:bg-primary-hover"
      >
        Create account
      </button>

      {submitted && (
        <p className="mt-3 rounded-lg bg-primary-pale px-3 py-2 text-center text-[11px] font-medium text-primary">
          Demo mode — accounts will be connected in Phase 2.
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline dark:text-[#b9a8ff]"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}