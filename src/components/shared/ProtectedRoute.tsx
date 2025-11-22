"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "~/contexts/AuthContext";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(
        "/sign-in?redirect=" +
          encodeURIComponent(window.location.pathname + window.location.search)
      );
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div
        style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}
      >
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-solid border-neutral-600 border-r-transparent" />
      </div>
    );
  }

  // Redirect if not authenticated
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
