"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the overview page
    router.push("/user-dashboard/overview");
  }, [router]);

  return null; // Render nothing since we're redirecting
}