"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RedirectTo({ href }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);
  return null;
}
