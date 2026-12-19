import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — Local Grow AI",
  description: "Refund and cancellation policy for Local Grow AI Pro Plan.",
};

export default function RefundPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-neutral-900">
      <Link href="/" className="text-sm font-medium text-emerald-700 underline">
        ← Home par wapas jao
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Refund &amp; Cancellation Policy</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-6 text-neutral-700">
        <section>
          <h2 className="text-base font-semibold text-neutral-900">1. Duplicate ya failed activation</h2>
          <p className="mt-1">
            Agar payment kat gaya ho aur Pro unlock na hua ho, ya galti se double payment ho jaye, toh 48 ghante ke andar payment proof ke saath WhatsApp <strong>7219471213</strong> par message karein.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">2. Partial month usage</h2>
          <p className="mt-1">
            Active billing cycle mein use ho chuke digital AI generations ke liye automatic pro-rata refund nahi diya jaata.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">3. Cancellation</h2>
          <p className="mt-1">
            Agle mahine ka renewal rokna ho toh support par request bhej sakte hain.
          </p>
        </section>
      </div>
    </main>
  );
}
