"use client";

import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  LuLock,
  LuLogIn,
  LuMail,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";

import { Button, Input } from "@/components/Reusable";
import { useLoginUserMutation } from "@/redux/service/auth/auth-api";
import { setAccessToken } from "@/utils/auth-storage";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { CreateUpdateError } from "@/components/Common/CreateUpdateError";
import { ILoginPayload } from "@/redux/service/auth/auth-types";

interface LoginFormValues {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState("");

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      identifier: "admin@gmail.com",
      password: "123456",
      rememberMe: false,
    },
    mode: "onTouched",
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      setErrorMessage("");
      const result = await loginUser({
        identifier: data.identifier.trim(),
        password: data.password,
      }).unwrap();

      if (!result?.success || !result?.data?.accessToken) {
        setErrorMessage("Invalid login response. Please try again.");
        return;
      }
      // Save access token
      setAccessToken(result.data.accessToken);
      // Redirect after successful login
      router.replace("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-brand-accent/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-[440px]">
        {/* Login Card */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/[0.03] sm:p-8">
          <div className="mb-7">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 text-xs font-semibold text-brand-accent">
              <LuSparkles className="h-3.5 w-3.5" />
              Welcome back
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-text-primary">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-text-muted">
              Enter your credentials to access your business dashboard.
            </p>
          </div>

          {errorMessage && (
            <CreateUpdateError
              errorMessage={errorMessage}
              setErrorMessage={setErrorMessage}
              title="Unable to sign in"
            />
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            <Input<ILoginPayload>
              label="Email or phone number"
              type="text"
              placeholder="Email or phone"
              leftIcon={<LuMail className="h-4 w-4" />}
              name="identifier"
              register={register}
              error={errors.identifier}
              rules={{
                required: "Email or phone number is required",
              }}
            />

            <Input<ILoginPayload>
              label="Password"
              type="password"
              placeholder="Enter your password"
              leftIcon={<LuLock className="h-4 w-4" />}
              name="password"
              register={register}
              error={errors.password}
              rules={{
                required: "password is required",
                min: "Password must at least 6 characters",
              }}
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
                <input
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer rounded border-border accent-brand-accent"
                  {...register("rememberMe")}
                />
                Remember me
              </label>

              <a
                href="/forgot-password"
                className="text-sm font-semibold text-brand-accent transition-colors hover:opacity-75"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="accent"
              size="lg"
              fullWidth
              isLoading={isLoading}
              loadingText="Signing in..."
              leftIcon={<LuLogIn className="h-4 w-4" />}
              className="mt-2"
            >
              Sign in to KiteBee
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-xs text-text-muted">
            <span>© {new Date().getFullYear()} KiteBee</span>

            <span className="flex items-center gap-1.5">
              <LuShieldCheck className="h-3.5 w-3.5" />
              Secure authentication
            </span>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          Built for businesses that want to grow.
        </p>
      </div>
    </main>
  );
}
