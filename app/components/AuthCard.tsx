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
    <div className="auth-card">
      <div className="auth-logo-row">
        <span className="auth-logo-badge">LG</span>
        <div>
          <b>Local Grow AI</b>
          <small>Gargoti • Kolhapur</small>
        </div>
      </div>

      <div className="auth-tabs">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
            setMessage(null);
          }}
          className={`auth-tab ${mode === "login" ? "active" : ""}`}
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
          className={`auth-tab ${mode === "signup" ? "active" : ""}`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="auth-title">{titleText}</h1>
      <p className="auth-subtitle">
        {mode === "signup"
          ? "Apni dukaan ke workspace ke liye naya account banayein."
          : mode === "forgot"
          ? "Registered email daalein, hum reset link bhej denge."
          : "Email aur password daal kar Studio kholein."}
      </p>

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="shop@example.com"
            className="auth-input"
          />
        </div>

        {mode !== "forgot" && (
          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <div className="auth-password-wrap">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kam se kam 6 characters"
                className="auth-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="auth-toggle-btn"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
        )}

        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}

        <button type="submit" disabled={loading} className="auth-submit">
          {submitText}
        </button>
      </form>

      <div className="auth-footer-links">
        {mode !== "forgot" ? (
          <button
            type="button"
            onClick={() => {
              setMode("forgot");
              setError(null);
              setMessage(null);
            }}
            className="auth-link-btn"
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
            className="auth-link-btn"
          >
            Login par wapas jao
          </button>
        )}
      </div>
    </div>
  );
}
