"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { checkAuth } from "@/utils/auth-storage";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const remainingTime = checkAuth();

    if (remainingTime !== null) {
      router.replace("/dashboard");
      return;
    }

    setIsChecking(false);
  }, [router]);

  if (isChecking) return null;

  return <>{children}</>;
}
