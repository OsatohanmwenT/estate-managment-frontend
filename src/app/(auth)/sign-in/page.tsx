"use client";
import React from "react";
import AuthForm from "~/components/auth/AuthForm";
import { loginUser } from "~/lib/actions/auth";
import { LoginSchema } from "~/schemas/auth";

const page = () => {
  return (
    <main className="font-outfit flex h-screen w-full items-center justify-center overflow-hidden">
      <div className="flex flex-col items-center justify-center gap-10 p-4 sm:p-6 lg:w-1/2 lg:p-14 xl:p-20">
        <div>
          <h1 className="mb-4 text-center text-4xl font-semibold">
            Welcome Back
          </h1>
          <p className="text-center text-wrap text-neutral-600">
            Enter your email and password to access your account.
          </p>
        </div>
        <AuthForm
          type="SIGN_IN"
          schema={LoginSchema}
          defaultValues={{ email: "", password: "" }}
          onSubmit={loginUser}
        />
      </div>
      <div className="h-full w-1/2 bg-black max-lg:hidden"></div>
    </main>
  );
};

export default page;
