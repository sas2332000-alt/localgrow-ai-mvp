import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
  description:
    "Local dukaan ke liye roz ka reel idea, offer poster, WhatsApp & Google Hub aur Marketing Planner. Sirf ₹299/month. Pehla demo free.",
  openGraph: {
    title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
    description:
      "AI Content Studio, Poster Studio, WhatsApp & Google Hub aur Marketing Planner — Marathi/Hindi mein.",
    url: "https://localgrowai.online",
    siteName: "Local Grow AI",
    type: "website",
  },
};

const WHATSAPP_NUMBER = "917219471213";
const demoLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "FREE DEMO"
)}`;

const features = [
  {
    title: "AI Content Studio",
    desc: "Aapki dukaan ke hisaab se roz ka reel idea, hook, script aur caption — Marathi/Hindi mein bolne ke liye ready.",
  },
  {
    title: "Poster Studio",
    desc: "Festival, sale ya naya stock — bina designer ke minutes mein offer poster ready karo.",
  },
  {
    title: "WhatsApp & Google Hub",
    desc: "Customers se review maangne ka asaan tareeka aur WhatsApp/Google ke liye ready messages aur replies.",
  },
  {
    title: "Marketing Planner",
    desc: "Poore mahine kya post karna hai, kab offer dalna hai — sab ek hi jagah planned aur saved.",
  },
];

const faqs = [
  {
    q: "Mujhe English nahi aati, chalega?",
    a: "Haan. Sab kuch Marathi/Hindi mein milega, aur support bhi seedha WhatsApp par.",
  },
  {
    q: "Mere paas computer nahi hai?",
    a: "Koi tension nahi. Poora system mobile se hi aasani se chalta hai.",
  },
  {
    q: "Pehle paisa dena padega?",
    a: "Nahi. Pehla demo bilkul free hai. Pasand aaye tabhi ₹299/month wala plan lo.",
  },
  {
    q: "Meri dukaan chhoti hai, kaam karega?",
    a: "Ye khaas chhoti local dukaan ke liye hi bana hai — kapde, kirana, salon, hotel, mobile shop sabke liye.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white/95 px-4 py-3 backdrop-blur">
        <span className="text-lg font-bold tracking-tight">Local Grow AI</span>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-neutral-700 hover:underline"
          >
            Login
          </Link>
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            FREE DEMO
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-20">
          <p className="mb-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Local Dukaan Badhane Wala Dost
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Aapki dukaan ke liye roz reel, offer poster aur Google review — bina
            jhanjhat.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600 sm:text-lg">
            Aap sirf dukaan sambhalo. Kya post karna hai, poster kaisa dikhega,
            review kaise badhega — ye sab Local Grow AI aapko ready karke dega,
            Marathi/Hindi mein.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white hover:bg-emerald-700"
            >
              WhatsApp par FREE DEMO lo
            </a>
            <a
              href="#features"
              className="rounded-md border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-neutral-50"
            >
              Features dekho ↓
            </a>
          </div>
          <p className="mt-3 text-xs text-neutral-500">
            Pehla demo bilkul free · Koi card nahi chahiye · Marathi/Hindi support
          </p>
        </section>

        {/* Problem */}
        <section className="border-t bg-neutral-50 py-12">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-center text-2xl font-bold">
              Ye dikkat aapki bhi hai?
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border bg-white p-5">
                <h3 className="font-semibold">“Reel banane ka time nahi hai”</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Dukaan mein din nikal jata hai, post karna reh jata hai.
                </p>
              </div>
              <div className="rounded-lg border bg-white p-5">
                <h3 className="font-semibold">“Poster banwana mehenga padta hai”</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Har offer ke liye designer ko paisa aur time dena padta hai.
                </p>
              </div>
              <div className="rounded-lg border bg-white p-5">
                <h3 className="font-semibold">“Google par review hi nahi hai”</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Customer pehle Google dekhta hai, wahan aap dikhte hi nahi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-12">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-center text-2xl font-bold">
              Local Grow AI kya karta hai
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {features.map((item) => (
                <div key={item.title} className="rounded-lg border p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="border-t bg-emerald-50/60 py-12">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-bold">“Main khud ek dukaan-daar hoon.”</h2>
            <p className="mt-4 text-neutral-700">
              Main Sahil, <strong>S S Men’s Collection, Gargoti</strong>. Maine
              apni dukaan ka Instagram <strong>21,000+ followers</strong> tak
              pahunchaya — roz reel, sahi offer aur customer ki bhasha mein baat
              karke. Local Grow AI wahi system hai, ab aapki dukaan ke liye.
            </p>
            <a
              href="https://instagram.com/ss_mens_collection12"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-emerald-700 underline"
            >
              @ss_mens_collection12 dekho →
            </a>
          </div>
        </section>

        {/* 3 Steps */}
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-center text-2xl font-bold">
              Kaise kaam karta hai — 3 simple steps
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border p-5 text-center">
                <span className="text-xl font-bold text-emerald-600">1</span>
                <p className="mt-2 text-sm font-medium">
                  WhatsApp par “FREE DEMO” bhejo — 2 minute lagega.
                </p>
              </div>
              <div className="rounded-lg border p-5 text-center">
                <span className="text-xl font-bold text-emerald-600">2</span>
                <p className="mt-2 text-sm font-medium">
                  Apni dukaan ka naam, category aur sheher batao.
                </p>
              </div>
              <div className="rounded-lg border p-5 text-center">
                <span className="text-xl font-bold text-emerald-600">3</span>
                <p className="mt-2 text-sm font-medium">
                  Pehla poster/reel idea free mein pao — pasand aaye tabhi aage
                  badho.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t bg-neutral-50 py-12">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-center text-2xl font-bold">Simple Pricing</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-white p-6">
                <h3 className="text-lg font-bold">Free Demo</h3>
                <p className="mt-1 text-3xl font-extrabold">₹0</p>
                <p className="mt-2 text-sm text-neutral-600">
                  Pehle try karne ke liye — ek sample poster/reel idea.
                </p>
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full rounded-md border border-emerald-600 py-2.5 text-center text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                >
                  Free Demo Lo
                </a>
              </div>
              <div className="rounded-lg border-2 border-emerald-600 bg-white p-6">
                <h3 className="text-lg font-bold">Pro Plan</h3>
                <p className="mt-1 text-3xl font-extrabold">
                  ₹299<span className="text-sm font-normal text-neutral-500">/month</span>
                </p>
                <p className="mt-2 text-sm text-neutral-600">
                  AI Content Studio, Poster Studio, WhatsApp & Google Hub aur
                  Marketing Planner — full access + Marathi/Hindi support.
                </p>
                <Link
                  href="/login"
                  className="mt-4 block w-full rounded-md bg-emerald-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Shuru Karo
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-center text-2xl font-bold">Sawaal-Jawaab</h2>
            <div className="mt-6 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-lg border p-4">
                  <h3 className="font-semibold">{item.q}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t bg-emerald-600 py-12 text-center text-white">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Aaj hi apni dukaan ka pehla free demo lo.
            </h2>
            <p className="mt-2 text-emerald-50">
              WhatsApp par sirf “FREE DEMO” likh kar bhejo.
            </p>
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-md bg-white px-6 py-3 font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              WhatsApp par FREE DEMO lo
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-xs text-neutral-500">
        <p>WhatsApp: 7219471213 · Gargoti, Kolhapur · @local_grow_ai</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/refund-policy" className="hover:underline">
            Refund Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}
