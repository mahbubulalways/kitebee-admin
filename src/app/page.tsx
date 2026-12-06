"use client";

import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  LuCircleCheck,
  LuLock,
  LuLogIn,
  LuMail,
  LuShieldCheck,
} from "react-icons/lu";

import { Button, Input } from "@/components/Reusable";

interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onTouched",
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setSubmittedEmail(null);

    await new Promise((resolve) => setTimeout(resolve, 600));

    setSubmittedEmail(data.email);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-6">
      <div className="w-full max-w-[420px]">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          {/* Brand & Heading */}
          <div className="mb-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-white">
                <LuShieldCheck className="h-5 w-5" />
              </div>

              <div>
                <h1 className="text-lg font-bold tracking-tight text-text-primary">
                  KiteBee
                </h1>
                <p className="text-xs text-text-muted">
                  Business Management Platform
                </p>
              </div>
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-text-primary">
              Welcome back
            </h2>

            <p className="mt-1 text-sm text-text-muted">
              Sign in to continue to your account.
            </p>
          </div>

          {/* Success Message */}
          {submittedEmail && (
            <div
              role="status"
              className="mb-4 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-2.5 text-sm font-medium text-success"
            >
              <LuCircleCheck className="h-4 w-4 shrink-0" />
              <span className="truncate">Signed in as {submittedEmail}</span>
            </div>
          )}

          {/* Login Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            <Input
              label="Email address"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
              leftIcon={<LuMail className="h-4 w-4" />}
              name="email"
              register={register}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              leftIcon={<LuLock className="h-4 w-4" />}
              error={errors.password}
              name="password"
              register={register}
            />

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer rounded border-border accent-brand-accent"
                  {...register("rememberMe")}
                />
                Remember me
              </label>

              <a
                href="#forgot-password"
                className="text-sm font-medium text-brand-accent transition-colors hover:opacity-80"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="accent"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              loadingText="Signing in..."
              leftIcon={<LuLogIn className="h-4 w-4" />}
              className="mt-1"
            >
              Sign in
            </Button>
          </form>

          {/* Card Footer */}
          <div className="mt-5 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-2 text-xs text-text-muted">
              <span>© {new Date().getFullYear()} KiteBee</span>

              <span className="flex items-center gap-1.5">
                <LuShieldCheck className="h-3.5 w-3.5" />
                Secure authentication
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
