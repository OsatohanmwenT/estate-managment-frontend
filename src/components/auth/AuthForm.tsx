"use client";

import React, { useState } from "react";
import { ZodType } from "zod";
import {
  Controller,
  DefaultValues,
  FieldValues,
  Path,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import PasswordInput from "./PasswordInput";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { cn } from "~/lib/utils";
import { TokenStorage } from "~/lib/auth/tokenStorage";

interface AuthFormProps<T extends FieldValues> {
  type: "SIGN_IN" | "SIGN_UP";
  schema: ZodType<T, any>;
  onSubmit?: (data: T) => Promise<{
    success: boolean;
    message?: string;
    error?: string;
    user?: any;
    tokens?: { accessToken: string; refreshToken: string };
  }>;
  defaultValues: DefaultValues<T>;
}

const AuthForm = <T extends FieldValues>({
  type,
  schema,
  onSubmit,
  defaultValues,
}: AuthFormProps<T>) => {
  const [isLoading, setIsLoading] = useState(false);
  const isSignIn = type === "SIGN_IN";
  const router = useRouter();

  const form: UseFormReturn<T> = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  });

  const handleSubmit = async (data: T) => {
    if (!onSubmit) return;
    setIsLoading(true);
    try {
      const result = await onSubmit(data);

      if (result.success) {
        if (result.tokens) {
          TokenStorage.setTokens(
            result.tokens.accessToken,
            result.tokens.refreshToken
          );
        }
        if (result.user) {
          TokenStorage.setUser(result.user);
        }

        toast.success(
          isSignIn ? "Signed in successfully!" : "Account created successfully!"
        );

        router.push("/dashboard");
        router.refresh();
      } else {
        toast.error(result.error || "Authentication failed");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Error during form submission:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "font-outfit mx-auto flex w-full max-w-md flex-col",
        isSignIn ? "space-y-4" : "space-y-8"
      )}
    >
      <form id="auth-form" onSubmit={form.handleSubmit(handleSubmit)}>
        <FieldGroup className="gap-6">
          {!isSignIn && (
            <Controller
              name={"fullName" as Path<T>}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-neutral-800" htmlFor={field.name}>
                    Full name
                  </FieldLabel>
                  <Input
                    {...field}
                    className="h-auto w-full rounded-sm border-neutral-300 py-3"
                    id="auth-form-fullname"
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          )}
          <Controller
            name={"email" as Path<T>}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel className="text-neutral-800" htmlFor={field.name}>
                  Email
                </FieldLabel>
                <Input
                  {...field}
                  id="auth-form-email"
                  className="h-auto w-full rounded-sm border-neutral-300 py-3"
                  aria-invalid={fieldState.invalid}
                  placeholder="example@mail.com"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name={"password" as Path<T>}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel className="text-neutral-800" htmlFor={field.name}>
                  Password
                </FieldLabel>
                <PasswordInput field={field} fieldState={fieldState} />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </form>
      {isSignIn && (
        <p className="font-outfit text-right">
          <Link
            href="/forgot-password"
            className="text-neutral-800 hover:underline"
          >
            Forgot Password
          </Link>
        </p>
      )}
      <Field className="gap-6" orientation="vertical">
        <Button
          className="h-auto rounded-sm py-3 hover:bg-blue-800"
          type="submit"
          disabled={isLoading}
          form="auth-form"
        >
          {isLoading ? (
            <LoaderCircle className="size-5 animate-spin" />
          ) : isSignIn ? (
            "Sign In"
          ) : (
            "Sign Up"
          )}
        </Button>
        <p className="font-outfit mb-3 text-center text-neutral-500">
          {isSignIn ? "New to Devspace? " : "Already have an account? "}
          <Link
            className="font-medium text-neutral-800 hover:underline"
            href={isSignIn ? "/sign-up" : "/sign-in"}
          >
            {isSignIn ? "Create an account" : "Sign in"}
          </Link>
        </p>
      </Field>
    </div>
  );
};

export default AuthForm;
