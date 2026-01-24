"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UserDashboardMessages() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the chat page
    router.push("/chat");
  }, [router]);

  return null; // Render nothing since we're redirecting
}