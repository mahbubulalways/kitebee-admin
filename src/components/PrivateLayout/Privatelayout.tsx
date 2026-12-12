"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { DashboardLayout } from "@/components/Layout";
import { checkAuth, logout } from "@/utils/auth-storage";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const remainingTime = checkAuth();
    // No token or expired token
    if (remainingTime === null) {
      logout();
      router.replace("/");
      return;
    }

    setIsAuthenticated(true);
    setIsChecking(false);

    // Auto logout when token expires
    const timeout = window.setTimeout(() => {
      logout();
      setIsAuthenticated(false);
      router.replace("/");
    }, remainingTime);

    return () => window.clearTimeout(timeout);
  }, [router]);

  if (isChecking || !isAuthenticated) return null;

  return <DashboardLayout>{children}</DashboardLayout>;
}

export { PrivateLayout as Privatelayout };
