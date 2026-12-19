"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import AuthCard from "../components/AuthCard";
import StudioClient from "../StudioClient";

export default function LoginPage() {
  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    return createClient(url, anonKey);
  }, []);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setIsAuthenticated(Boolean(data.session?.user));
      setCheckingAuth(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setIsAuthenticated(Boolean(session?.user));
      setCheckingAuth(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 p-4 text-sm text-neutral-600">
        Loading...
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-neutral-50 px-4 py-10">
        <div className="mx-auto mb-6 flex max-w-md items-center justify-between text-sm">
          <Link href="/" className="font-medium text-emerald-700 underline">
            ← Home
          </Link>
          <span className="text-neutral-500">Local Grow AI</span>
        </div>
        <AuthCard
          supabase={supabase}
          onSuccess={() => setIsAuthenticated(true)}
        />
      </main>
    );
  }

  return <StudioClient />;
}
