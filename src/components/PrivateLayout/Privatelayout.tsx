"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/Layout";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = true;

    if (!token) {
      router.replace("/");
      return;
    }

    setIsAuthenticated(true);
    setIsChecking(false);
  }, [router]);

  if (isChecking || !isAuthenticated) return null;

  return <DashboardLayout>{children}</DashboardLayout>;
}

export { PrivateLayout as Privatelayout };
