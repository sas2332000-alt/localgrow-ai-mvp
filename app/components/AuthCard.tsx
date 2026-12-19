"use client";

import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

type AuthMode = "login" | "signup" | "forgot";

interface AuthCardProps {
  supabase: SupabaseClient;
  onSuccess?: () => void;
}

export default function AuthCard({ supabase, onSuccess }: AuthCardProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const cleanEmail = email.trim();

      if (mode === "forgot") {
        const redirectTo =
          typeof window !== "undefined"
            ? `${window.location.origin}/login`
            : "https://localgrowai.online/login";

        const { error: resetError } = await supabase.auth.resetPasswordForEmail(
          cleanEmail,
          { redirectTo }
        );
        if (resetError) throw resetError;

        setMessage(
          "Password reset link aapke email par bhej diya gaya hai. Inbox aur spam check karein."
        );
        return;
      }

      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
        });
        if (signUpError) throw signUpError;

        setMessage(
          "Account ban gaya! Email verify karke login karein (agar confirmation on hai)."
        );
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (signInError) throw signInError;

      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kuch galat hua");
    } finally {
      setLoading(false);
    }
  };

  const titleText =
    mode === "signup"
      ? "Naya account banayein"
      : mode === "forgot"
      ? "Password reset karein"
      : "Apne account mein login karein";

  const submitText = loading
    ? "Rukiye..."
    : mode === "signup"
    ? "Sign Up karein"
    : mode === "forgot"
    ? "Reset link bhejein"
    : "Login karein";

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex gap-2 rounded-lg bg-neutral-100 p-1 text-sm">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
            setMessage(null);
          }}
          className={`flex-1 rounded-md py-1.5 font-medium ${
            mode === "login" ? "bg-white text-neutral-900 shadow-xs" : "text-neutral-600"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError(null);
            setMessage(null);
          }}
          className={`flex-1 rounded-md py-1.5 font-medium ${
            mode === "signup" ? "bg-white text-neutral-900 shadow-xs" : "text-neutral-600"
          }`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-xl font-bold text-neutral-900">{titleText}</h1>
      <p className="mt-1 text-xs text-neutral-500">
        {mode === "signup"
          ? "Apni dukaan ke workspace ke liye naya account banayein."
          : mode === "forgot"
          ? "Registered email daalein, hum reset link bhej denge."
          : "Email aur password daal kar Studio kholein."}
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label htmlFor="auth-email" className="block text-xs font-medium text-neutral-700">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="shop@example.com"
            className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        {mode !== "forgot" && (
          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-medium text-neutral-700"
            >
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kam se kam 6 characters"
                className="w-full rounded-md border px-3 py-2 pr-16 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded px-2 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-100"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}
        {message && (
          <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {submitText}
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between text-xs text-neutral-600">
        {mode !== "forgot" ? (
          <button
            type="button"
            onClick={() => {
              setMode("forgot");
              setError(null);
              setMessage(null);
            }}
            className="underline hover:text-neutral-900"
          >
            Forgot password?
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
              setMessage(null);
            }}
            className="underline hover:text-neutral-900"
          >
            Login par wapas jao
          </button>
        )}
      </div>
    </div>
  );
}
