import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions — Local Grow AI",
  description: "Terms of use for Local Grow AI monthly Pro subscription.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-neutral-900">
      <Link href="/" className="text-sm font-medium text-emerald-700 underline">
        ← Home par wapas jao
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-6 text-neutral-700">
        <section>
          <h2 className="text-base font-semibold text-neutral-900">1. Service scope</h2>
          <p className="mt-1">
            Local Grow AI AI Content Studio, Poster Studio, WhatsApp &amp; Google Hub, aur Marketing Planner ke liye tools deta hai. Final post publish karne se pehle shop owner content verify kare.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">2. Subscription aur billing</h2>
          <p className="mt-1">
            Pro Plan ₹299/month hai. Aapke account mein Pro access payment verification aur validity period ke hisaab se active rehta hai.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-neutral-900">3. Misuse</h2>
          <p className="mt-1">
            Spam, unlawful ads, ya kisi doosre ke trademark/content ke galat istemal par access suspend kiya ja sakta hai.
          </p>
        </section>
      </div>
    </main>
  );
}
