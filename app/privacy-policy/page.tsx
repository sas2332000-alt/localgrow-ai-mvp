import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Local Grow AI",
  description: "Local Grow AI privacy policy for business profiles, saved content, and payments.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-neutral-900">
      <Link href="/" className="text-sm font-medium text-emerald-700 underline">
        ← Home par wapas jao
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-6 text-neutral-700">
        <section>
          <h2 className="text-base font-semibold text-neutral-900">1. Kaun si jaankari hum lete hain</h2>
          <p className="mt-1">
            Jab aap Local Grow AI par account banate hain, toh aapka email, shop details (naam, category, city, goal), aur generated reels/posters/history save ki jaati hai.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">2. Payments aur security</h2>
          <p className="mt-1">
            Payments Razorpay ke through process hote hain. Hum aapke card ya UPI PIN ka poora data apne servers par store nahi karte; sirf payment status aur reference ID save hoti hai.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">3. Data deletion aur support</h2>
          <p className="mt-1">
            Apna account ya saved data hatane ke liye WhatsApp <strong>7219471213</strong> par sampark karein (Gargoti, Kolhapur).
          </p>
        </section>
      </div>
    </main>
  );
}
