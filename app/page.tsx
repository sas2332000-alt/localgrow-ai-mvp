import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
  description:
    "Local dukaan ke liye roz ka reel idea, offer poster, WhatsApp & Google Hub aur Marketing Planner. Launch Offer: Sirf ₹149/month (pehle ₹299). Pehla demo free.",
  openGraph: {
    title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
    description:
      "AI Content Studio, Poster Studio, WhatsApp & Google Hub aur Marketing Planner — Launch Offer ₹149/month (pehle ₹299).",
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
    sample: "“Gargoti madhe best shirts? 3 sec hook + shot list ready.”",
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
    sample: "“Dhanyavad! 1 tap mein Google review share karein.”",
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
    a: "Nahi. Pehla demo bilkul free hai. Pasand aaye tabhi Launch Offer mein ₹149/month wala plan lo.",
  },
  {
    q: "Meri dukaan chhoti hai, kaam karega?",
    a: "Haan — kapde, kirana, salon, hotel, mobile shop sabhi local dukaanon ke liye.",
  },
];

export default function HomePage() {
  return (
    <div className="lp-page">
      <header className="lp-header">
        <div className="lp-container lp-header-inner">
          <Link href="/" className="lp-brand">
            <span className="lp-logo">LG</span>
            <span className="lp-brand-text">
              <b>Local Grow AI</b>
              <small>Gargoti • Kolhapur</small>
            </span>
          </Link>

          <div className="lp-nav-actions">
            <Link href="/login" className="lp-btn-ghost">
              Login
            </Link>
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn-primary"
            >
              FREE DEMO
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="lp-hero">
          <div className="lp-container lp-hero-grid">
            <div>
              <span className="lp-badge">Local Dukaan Badhane Wala Dost</span>
              <h1>
                Aapki dukaan ke liye roz{" "}
                <span className="lp-highlight">reel, offer poster</span> aur
                Google review — bina jhanjhat.
              </h1>
              <p>
                Aap sirf dukaan sambhalo. Kya post karna hai, poster kaisa
                dikhega, review kaise badhega — ye sab Local Grow AI aapko
                ready karke dega, Marathi/Hindi mein.
              </p>

              <div className="lp-cta-row">
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-btn-primary"
                >
                  WhatsApp par FREE DEMO lo
                </a>
                <a href="#features" className="lp-btn-secondary">
                  Features dekho ↓
                </a>
              </div>

              <div className="lp-trust">
                Pehla demo bilkul free · Launch Offer: ₹149/month (Regular ₹299)
                · Marathi/Hindi support
              </div>
            </div>

            <div className="lp-preview-card">
              <div className="lp-preview-head">
                <span>LIVE SAMPLE OUTPUT</span>
                <span>Marathi / Hinglish</span>
              </div>

              <div className="lp-preview-box emerald">
                <small>REEL HOOK (0–3 SEC)</small>
                <p>“Gargoti madhe best shirts? Ha video skip karu naka!”</p>
              </div>

              <div className="lp-preview-box">
                <small>OFFER POSTER IDEA</small>
                <p>New Festive Arrival • Flat 15% Off • Visit Today</p>
              </div>

              <div className="lp-preview-box">
                <small>GOOGLE REVIEW BOOST</small>
                <p>1-tap WhatsApp review link + ready reply line</p>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-container">
            <h2 className="lp-section-title">Ye dikkat aapki bhi hai?</h2>
            <p className="lp-section-sub">
              Roz ki dukaan-daari mein ye 3 cheezein sabse zyada atak ti hain.
            </p>
            <div className="lp-grid-3">
              <div className="lp-card">
                <h3>“Reel banane ka time nahi hai”</h3>
                <p>Dukaan mein din nikal jata hai, post karna reh jata hai.</p>
              </div>
              <div className="lp-card">
                <h3>“Poster banwana mehenga padta hai”</h3>
                <p>
                  Har offer ke liye designer ko paisa aur time dena padta hai.
                </p>
              </div>
              <div className="lp-card">
                <h3>“Google par review hi nahi hai”</h3>
                <p>
                  Customer pehle Google dekhta hai, wahan aap dikhte hi nahi.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="lp-section lp-section-alt">
          <div className="lp-container">
            <h2 className="lp-section-title">Local Grow AI kya karta hai</h2>
            <p className="lp-section-sub">
              4 practical tools jo roz ki marketing ko 2 minute ka kaam bana
              dete hain.
            </p>
            <div className="lp-grid-2">
              {features.map((item) => (
                <div key={item.title} className="lp-card">
                  <span className="lp-tag">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="lp-sample-pill">{item.sample}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-container">
            <div className="lp-proof-box">
              <span className="lp-tag">ASLI PROOF</span>
              <h2>“Main khud ek dukaan-daar hoon.”</h2>
              <p>
                Main Sahil, <strong>S S Men’s Collection, Gargoti</strong>.
                Maine apni dukaan ka Instagram <strong>21,000+ followers</strong>{" "}
                tak pahunchaya — roz reel, sahi offer aur customer ki bhasha
                mein baat karke. Local Grow AI wahi system hai, ab aapki dukaan
                ke liye.
              </p>
              <div className="lp-cta-row">
                <a
                  href="https://instagram.com/ss_mens_collection12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-btn-secondary"
                >
                  @ss_mens_collection12 dekho →
                </a>
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-btn-primary"
                >
                  Apni dukaan ka demo lo
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-alt">
          <div className="lp-container">
            <h2 className="lp-section-title">Simple Pricing</h2>
            <p className="lp-section-sub">
              Koi chhupa hua charge nahi. Pehle free demo dekho, phir decide
              karo.
            </p>
            <div className="lp-grid-2">
              <div className="lp-price-card">
                <h3>Free Demo</h3>
                <div className="lp-price">₹0</div>
                <p>Pehle try karne ke liye — ek sample poster/reel idea.</p>
                <div className="lp-cta-row">
                  <a
                    href={demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lp-btn-secondary"
                  >
                    Free Demo Lo
                  </a>
                </div>
              </div>

              <div className="lp-price-card featured">
                <span className="lp-tag">
                  LAUNCH OFFER • PEHLE 50 DUKAANON KE LIYE
                </span>
                <h3>Pro Plan</h3>
                <div className="lp-price">
                  <span
                    style={{
                      textDecoration: "line-through",
                      fontSize: "20px",
                      marginRight: "8px",
                      color: "#94a3b8",
                    }}
                  >
                    ₹299
                  </span>
                  ₹149<span>/month</span>
                </div>
                <p>
                  AI Content Studio, Poster Studio, WhatsApp &amp; Google Hub aur
                  Marketing Planner — full access + Marathi/Hindi support.
                </p>
                <div className="lp-cta-row">
                  <Link href="/login" className="lp-btn-primary">
                    Shuru Karo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-container">
            <h2 className="lp-section-title">Sawaal-Jawaab</h2>
            <div className="lp-faq">
              {faqs.map((item) => (
                <div key={item.q} className="lp-card">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-final-cta">
          <div className="lp-container">
            <h2>Aaj hi apni dukaan ka pehla free demo lo.</h2>
            <p>WhatsApp par sirf “FREE DEMO” likh kar bhejo.</p>
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn-dark"
            >
              WhatsApp par FREE DEMO lo
            </a>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div>WhatsApp: 7219471213 · Gargoti, Kolhapur · @local_grow_ai</div>
        <div className="lp-footer-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/refund-policy">Refund Policy</Link>
        </div>
      </footer>
    </div>
  );
}
