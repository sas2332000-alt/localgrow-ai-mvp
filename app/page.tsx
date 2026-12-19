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
    badge: "REELS & SCRIPTS",
    title: "AI Content Studio",
    desc: "Aapki dukaan ke hisaab se roz ka hook, spoken script aur caption — Marathi/Hindi mein ready.",
    sample: "“Gargoti mein best shirts? 3 sec hook + shot list ready.”",
  },
  {
    badge: "FESTIVAL & SALE",
    title: "Poster Studio",
    desc: "Designer ke bina minutes mein offer, naya stock aur festive posters taiyar karo.",
    sample: "Flat 20% Off • S S Men’s Collection • WhatsApp Ready",
  },
  {
    badge: "REVIEWS & CHAT",
    title: "WhatsApp & Google Hub",
    desc: "Customers se Google review maangne ke templates aur instant reply lines.",
    sample: "“Dhanyava! 1 tap mein Google review share karein.”",
  },
  {
    badge: "CALENDAR",
    title: "Marketing Planner",
    desc: "Poore mahine ka content plan, offer dates aur saved drafts ek hi jagah.",
    sample: "Mon: Reel • Wed: Offer Poster • Sat: Review Push",
  },
];

const faqs = [
  {
    q: "Mujhe English nahi aati, chalega?",
    a: "Haan. Sab kuch Marathi/Hindi mein milega, aur support bhi seedha WhatsApp par.",
  },
  {
    q: "Mere paas computer nahi hai?",
    a: "Bilkul zaroorat nahi. Mobile se hi sab aasani se chalega.",
  },
  {
    q: "Pehle paisa dena padega?",
    a: "Nahi. Pehla demo bilkul free hai. Pasand aaye tabhi ₹299/month wala plan lo.",
  },
  {
    q: "Meri dukaan chhoti hai, kaam karega?",
    a: "Haan — kapde, kirana, salon, hotel, mobile shop sabhi local dukaanon ke liye.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-400 selection:text-slate-950">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-sm font-black text-slate-950">
              LG
            </span>
            <div>
              <span className="block text-base font-bold tracking-tight text-white">
                Local Grow AI
              </span>
              <span className="block text-[11px] text-emerald-300/90">
                Gargoti • Kolhapur
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/login"
              className="rounded-lg border border-white/15 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
            >
              Login
            </Link>
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
            >
              FREE DEMO
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <span>●</span> Local Dukaan Badhane Wala Dost
              </div>

              <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Aapki dukaan ke liye roz{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                  reel, offer poster
                </span>{" "}
                aur Google review — bina jhanjhat.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Aap sirf dukaan sambhalo. Kya post karna hai, poster kaisa
                dikhega, review kaise badhega — ye sab Local Grow AI aapko
                ready karke dega, Marathi/Hindi mein.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 sm:text-base"
                >
                  WhatsApp par FREE DEMO lo
                </a>
                <a
                  href="#features"
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Features dekho ↓
                </a>
              </div>

              <p className="mt-3.5 text-xs text-slate-400">
                Pehla demo bilkul free · Koi card nahi chahiye · ₹299/month
                Pro Plan · Marathi/Hindi support
              </p>
            </div>

            {/* Live Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-slate-900 to-slate-900/70 p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Live Sample Output
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-slate-300">
                    Marathi / Hinglish
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5">
                    <p className="text-[11px] font-semibold text-emerald-300">
                      REEL HOOK (0–3 SEC)
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      “Gargoti madhe best shirts? Ha video skip karu naka!”
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-slate-950/80 p-3.5">
                    <p className="text-[11px] font-semibold text-amber-300">
                      OFFER POSTER IDEA
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      New Festive Arrival • Flat 15% Off • Visit Today
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-300">
                    <span>Google Review Boost</span>
                    <span className="font-semibold text-emerald-400">
                      Ready to Send
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ye dikkat aapki bhi hai?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Roz ki dukaan-daari mein ye 3 cheezein sabse zyada atak ti hain.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "“Reel banane ka time nahi hai”",
                desc: "Dukaan mein din nikal jata hai, post karna reh jata hai.",
              },
              {
                title: "“Poster banwana mehenga padta hai”",
                desc: "Har offer ke liye designer ko paisa aur time dena padta hai.",
              },
              {
                title: "“Google par review hi nahi hai”",
                desc: "Customer pehle Google dekhta hai, wahan aap dikhte hi nahi.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition hover:border-emerald-400/40"
              >
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-y border-white/10 bg-slate-900/40 py-14"
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Local Grow AI kya karta hai
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                4 practical tools jo roz ki marketing ko 2 minute ka kaam bana
                dete hain.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-slate-950/90 p-6"
                >
                  <span className="inline-block rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-300">
                    {item.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                  <div className="mt-4 rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-300">
                    {item.sample}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <div className="rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-950/70 via-slate-900 to-slate-950 p-7 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Asli Proof
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              “Main khud ek dukaan-daar hoon.”
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
              Main Sahil,{" "}
              <strong className="text-white">
                S S Men’s Collection, Gargoti
              </strong>
              . Maine apni dukaan ka Instagram{" "}
              <strong className="text-emerald-300">21,000+ followers</strong>{" "}
              tak pahunchaya — roz reel, sahi offer aur customer ki bhasha mein
              baat karke. Local Grow AI wahi system hai, ab aapki dukaan ke
              liye.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="https://instagram.com/ss_mens_collection12"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                @ss_mens_collection12 dekho →
              </a>
              <a
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-emerald-300 underline"
              >
                Apni dukaan ka demo lo
              </a>
            </div>
          </div>
        </section>

        {/* 3 Steps */}
        <section className="border-t border-white/10 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
              Kaise kaam karta hai — 3 simple steps
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  step: "01",
                  text: "WhatsApp par “FREE DEMO” bhejo — 2 minute lagega.",
                },
                {
                  step: "02",
                  text: "Apni dukaan ka naam, category aur sheher batao.",
                },
                {
                  step: "03",
                  text: "Pehla poster/reel idea free mein pao — pasand aaye tabhi aage badho.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
                >
                  <span className="text-3xl font-black text-emerald-400">
                    {item.step}
                  </span>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t border-white/10 bg-slate-900/40 py-14">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
              Simple Pricing
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-slate-950 p-7">
                <h3 className="text-lg font-bold text-white">Free Demo</h3>
                <p className="mt-2 text-4xl font-black text-white">₹0</p>
                <p className="mt-2 text-sm text-slate-300">
                  Pehle try karne ke liye — ek sample poster/reel idea.
                </p>
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-xl border border-emerald-400/50 py-3 text-center text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/10"
                >
                  Free Demo Lo
                </a>
              </div>

              <div className="relative rounded-2xl border-2 border-emerald-400 bg-slate-950 p-7 shadow-xl shadow-emerald-500/10">
                <span className="absolute -top-3 right-5 rounded-full bg-emerald-400 px-3 py-0.5 text-[11px] font-extrabold text-slate-950">
                  MOST POPULAR
                </span>
                <h3 className="text-lg font-bold text-white">Pro Plan</h3>
                <p className="mt-2 text-4xl font-black text-white">
                  ₹299
                  <span className="text-sm font-normal text-slate-400">
                    /month
                  </span>
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  AI Content Studio, Poster Studio, WhatsApp & Google Hub aur
                  Marketing Planner — full access + Marathi/Hindi support.
                </p>
                <Link
                  href="/login"
                  className="mt-6 block rounded-xl bg-emerald-500 py-3 text-center text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  Shuru Karo
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
            Sawaal-Jawaab
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-5"
              >
                <h3 className="font-bold text-white">{item.q}</h3>
                <p className="mt-1.5 text-sm text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-white/10 bg-gradient-to-r from-emerald-500 to-teal-500 py-12 text-center text-slate-950">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-2xl font-black sm:text-4xl">
              Aaj hi apni dukaan ka pehla free demo lo.
            </h2>
            <p className="mt-2 text-sm font-semibold sm:text-base">
              WhatsApp par sirf “FREE DEMO” likh kar bhejo.
            </p>
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-xl bg-slate-950 px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-slate-800"
            >
              WhatsApp par FREE DEMO lo
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <p>WhatsApp: 7219471213 · Gargoti, Kolhapur · @local_grow_ai</p>
        <div className="mt-3 flex justify-center gap-5">
          <Link href="/privacy-policy" className="hover:text-white hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white hover:underline">
            Terms
          </Link>
          <Link href="/refund-policy" className="hover:text-white hover:underline">
            Refund Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}
