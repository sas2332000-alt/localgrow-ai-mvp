"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";
import {
  BarChart3,
  CalendarDays,
  Copy,
  Download,
  FileImage,
  History,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Plus,
  Sparkles,
  Store,
  Trash2,
  WandSparkles,
} from "lucide-react";

type SavedGeneration = {
  id: string;
  content_type: string;
  language: string;
  prompt_summary: string;
  result: Record<string, unknown>;
  created_at: string;
};

const businessTypes = [
  "Clothing & Fashion",
  "Restaurant / Cafe",
  "Salon / Beauty",
  "Mobile Shop",
  "Gym / Fitness",
  "Real Estate",
  "Other",
];

const posterThemes = [
  { name: "Royal Blue", bg1: "#1e3a8a", bg2: "#2563eb", accent: "#facc15", text: "#ffffff" },
  { name: "Festive Orange", bg1: "#9a3412", bg2: "#ea580c", accent: "#fef08a", text: "#ffffff" },
  { name: "Luxury Dark", bg1: "#09090b", bg2: "#27272a", accent: "#f59e0b", text: "#ffffff" },
  { name: "Fresh Emerald", bg1: "#064e3b", bg2: "#059669", accent: "#fde047", text: "#ffffff" },
];

export default function StudioClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [businessId, setBusinessId] = useState<string | undefined>(undefined);
  const [business, setBusiness] = useState("My Business");
  const [category, setCategory] = useState("Clothing & Fashion");
  const [city, setCity] = useState("Kolhapur");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [goal, setGoal] = useState("Bring more customers to my shop");
  const [savingProfile, setSavingProfile] = useState(false);

  const [topic, setTopic] = useState("New arrivals for this weekend");
  const [tone, setTone] = useState("Friendly");
  const [language, setLanguage] = useState("Marathi");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [output, setOutput] = useState<{
    hook: string;
    script: string;
    caption: string;
    hashtags: string;
  } | null>(null);

  const [posterOffer, setPosterOffer] = useState("Flat 20% Off on New Collection");
  const [posterTheme, setPosterTheme] = useState(posterThemes[0]);
  const [posterData, setPosterData] = useState({
    badge: "SPECIAL OFFER",
    headline: "FLAT 20% OFF!",
    subtext: "Fresh collection now available in store.",
    cta: "Visit Store Today",
  });
  const [posterLoading, setPosterLoading] = useState(false);

  const [planLoading, setPlanLoading] = useState(false);
  const [marketingPlan, setMarketingPlan] = useState("");

  const [savedItems, setSavedItems] = useState<SavedGeneration[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        loadUserData(currentUser.id);
      } else {
        setAuthChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        loadUserData(currentUser.id);
      } else {
        setAuthChecking(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function fetchSavedHistory(bizId: string) {
    try {
      const { data, error } = await supabase
        .from("content_generations")
        .select("*")
        .eq("business_id", bizId)
        .order("created_at", { ascending: false })
        .limit(50);

      if (!error && Array.isArray(data)) {
        setSavedItems(data as SavedGeneration[]);
      }
    } catch {
      // Ignore error
    }
  }

  async function loadUserData(userId: string) {
    try {
      const { data: biz } = await supabase
        .from("businesses")
        .select("*")
        .eq("owner_id", userId)
        .limit(1)
        .maybeSingle();

      if (biz) {
        setBusinessId(biz.id);
        setBusiness(biz.name || "My Business");
        setCategory(biz.category || "Clothing & Fashion");
        setCity(biz.city || "Kolhapur");
        if (biz.goal) setGoal(biz.goal);
        await fetchSavedHistory(biz.id);
      }
    } catch {
      // Ignore
    } finally {
      setAuthChecking(false);
    }
  }

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthMessage("");
    try {
      if (authMode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) throw error;
        setAuthMessage("Account created. Please check your inbox if verification is enabled.");
      }
    } catch (err: unknown) {
      setAuthMessage(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setBusinessId(undefined);
    setSavedItems([]);
    setOutput(null);
  }

  async function ensureBusinessExists(): Promise<string> {
    if (!user) return "";
    if (businessId) return businessId;

    const { data, error } = await supabase
      .from("businesses")
      .insert({
        owner_id: user.id,
        name: business,
        category,
        city,
        goal,
      })
      .select()
      .single();

    if (error || !data) return "";
    setBusinessId(data.id);
    return data.id;
  }

  async function handleSaveProfile() {
    if (!user) return;
    setSavingProfile(true);
    try {
      if (businessId) {
        const { error } = await supabase
          .from("businesses")
          .update({ name: business, category, city, goal })
          .eq("id", businessId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("businesses")
          .insert({ owner_id: user.id, name: business, category, city, goal })
          .select()
          .single();
        if (error) throw error;
        if (data) setBusinessId(data.id);
      }
      alert("Business profile saved.");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSavingProfile(false);
    }
  }

  async function saveGenerationToDB(type: string, promptSummary: string, resultJson: unknown) {
    const bizId = await ensureBusinessExists();
    if (!bizId) return;
    await supabase.from("content_generations").insert({
      business_id: bizId,
      content_type: type,
      language,
      prompt_summary: promptSummary,
      result: resultJson,
    });
    await fetchSavedHistory(bizId);
  }

  async function handleDeleteHistory(id: string) {
    try {
      await supabase.from("content_generations").delete().eq("id", id);
      setSavedItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      alert("Could not delete item.");
    }
  }

  function buildFallbackContent(itemTopic: string) {
    const cleanTag = business.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, "");
    const cityTag = city.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, "");

    if (language === "Marathi") {
      return {
        hook: `${city} मधील ग्राहकांसाठी खास अपडेट: "${itemTopic}" — ${business} येथे नक्की पाहा!`,
        script: `1. Hook (0–3 sec): "${city} मध्ये असाल तर हा व्हिडिओ शेवटपर्यंत पाहा!"\n2. Main (3–15 sec): "${business} मध्ये '${itemTopic}' उत्तम दर्जा आणि ${tone.toLowerCase()} सेवेसह उपलब्ध आहे."\n3. CTA (15–20 sec): "आजच ${business}, ${city} येथे भेट द्या!"`,
        caption: `${itemTopic} — ${business} (${city}). आजच भेट द्या!`,
        hashtags: `#${cleanTag} #${cityTag} #मराठीरील #स्थानिकव्यवसाय #ऑफर`,
      };
    }

    if (language === "Hindi") {
      return {
        hook: `${city} वालों के लिए खास अपडेट: "${itemTopic}" — ${business} ज़रूर देखें!`,
        script: `1. Hook (0–3 sec): "${city} में हैं तो यह रील मिस न करें!"\n2. Main (3–15 sec): "${business} में '${itemTopic}' शानदार क्वालिटी और ${tone.toLowerCase()} अंदाज़ में उपलब्ध है."\n3. CTA (15–20 sec): "आज ही ${business}, ${city} आएं!"`,
        caption: `${itemTopic} — ${business}, ${city}. आज ही विज़िट करें।`,
        hashtags: `#${cleanTag} #${cityTag} #हिंदीरील्स #लोकलशॉप #ऑफर`,
      };
    }

    return {
      hook: `In ${city} looking for "${itemTopic}"? Check out ${business}!`,
      script: `1. Hook (0–3 sec): "In ${city} and looking for '${itemTopic}'? Watch this!"\n2. Main (3–15 sec): "At ${business} in ${city}, we offer '${itemTopic}' with a ${tone.toLowerCase()} local touch."\n3. CTA (15–20 sec): "Visit ${business} in ${city} today!"`,
      caption: `${itemTopic} at ${business}, ${city}. Visit us today!`,
      hashtags: `#${cleanTag} #${cityTag} #Reels #LocalBusiness #Offer`,
    };
  }

  async function handleGenerateContent() {
    setLoading(true);
    setErrorMsg("");
    const itemTopic = topic.trim() || "New arrivals";

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "content",
          business,
          category,
          topic: itemTopic,
          city,
          language,
          tone,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate content");

      const r = data.result || data || {};
      const fallback = buildFallbackContent(itemTopic);
      const pack = {
        hook: String(r.hook || fallback.hook),
        script: String(r.script || fallback.script),
        caption: String(r.caption || fallback.caption),
        hashtags: String(r.hashtags || fallback.hashtags),
      };

      setOutput(pack);
      await saveGenerationToDB("reel_and_caption", itemTopic, pack);
    } catch {
      const pack = buildFallbackContent(itemTopic);
      setOutput(pack);
      await saveGenerationToDB("reel_and_caption", itemTopic, pack);
    } finally {
      setLoading(false);
    }
  }

  async function handleGeneratePoster() {
    setPosterLoading(true);
    const offerText = posterOffer.trim() || "Special Store Offer";

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "poster",
          offer: offerText,
          businessName: business,
          category,
          city,
          language,
        }),
      });
      const data = await res.json();
      const r = data.result || {};
      const nextPoster = {
        badge: String(r.badge || "SPECIAL OFFER"),
        headline: String(r.headline || offerText.toUpperCase()),
        subtext: String(r.subtext || `${business} • ${category}, ${city}`),
        cta: String(r.cta || "Visit Store Today"),
      };
      setPosterData(nextPoster);
      await saveGenerationToDB("offer_poster", offerText, nextPoster);
    } catch {
      const fallbackPoster = {
        badge: "SPECIAL OFFER",
        headline: offerText.toUpperCase(),
        subtext: `${business} • ${category}, ${city}`,
        cta: "Visit Store Today",
      };
      setPosterData(fallbackPoster);
      await saveGenerationToDB("offer_poster", offerText, fallbackPoster);
    } finally {
      setPosterLoading(false);
    }
  }

  function downloadPosterPNG() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, posterTheme.bg1);
    grad.addColorStop(1, posterTheme.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    ctx.strokeStyle = posterTheme.accent;
    ctx.lineWidth = 12;
    ctx.strokeRect(48, 48, 984, 984);

    ctx.textAlign = "center";
    ctx.fillStyle = posterTheme.text;
    ctx.font = "bold 42px sans-serif";
    ctx.fillText(business.toUpperCase(), 540, 170);

    ctx.font = "28px sans-serif";
    ctx.fillText(`${category} • ${city}`, 540, 220);

    ctx.fillStyle = posterTheme.accent;
    ctx.fillRect(290, 270, 500, 56);
    ctx.fillStyle = "#111827";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(posterData.badge, 540, 307);

    ctx.fillStyle = posterTheme.accent;
    ctx.font = "bold 62px sans-serif";
    ctx.fillText(posterData.headline, 540, 470);

    ctx.fillStyle = posterTheme.text;
    ctx.font = "34px sans-serif";
    ctx.fillText(posterData.subtext, 540, 580);

    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(160, 780, 760, 150);
    ctx.fillStyle = posterTheme.accent;
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(posterData.cta, 540, 845);
    ctx.fillStyle = posterTheme.text;
    ctx.font = "28px sans-serif";
    ctx.fillText(`${city} • ${phone}`, 540, 895);

    const link = document.createElement("a");
    link.download = `${business.replace(/\s+/g, "_")}_Poster.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function handleGeneratePlan() {
    setPlanLoading(true);
    const planText = [
      `30-Day Marketing Plan for ${business} (${city})`,
      `Goal: ${goal}`,
      `Week 1: Introduce shop, highlight best-sellers, and share local updates.`,
      `Week 2: Run an offer poster and short reel on ${language}.`,
      `Week 3: Share customer highlights and weekend promotions.`,
      `Week 4: Follow up with regular visitors and plan next month's offers.`,
    ].join("\n\n");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "planner",
          business,
          category,
          city,
          language,
          goal,
        }),
      });
      const data = await res.json();
      const generated =
        data.plan ||
        data.result?.plan ||
        (typeof data.result === "string" ? data.result : "") ||
        planText;
      setMarketingPlan(String(generated));
      await saveGenerationToDB("30_day_plan", goal, { plan: String(generated) });
    } catch {
      setMarketingPlan(planText);
      await saveGenerationToDB("30_day_plan", goal, { plan: planText });
    } finally {
      setPlanLoading(false);
    }
  }

  function formatItemText(item: SavedGeneration): string {
    const r = item.result || {};
    if (item.content_type === "reel_and_caption") {
      return [r.hook, r.script, r.caption, r.hashtags]
        .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
        .join("\n\n");
    }
    if (item.content_type === "offer_poster") {
      return [r.badge, r.headline, r.subtext, r.cta]
        .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
        .join("\n\n");
    }
    if (item.content_type === "30_day_plan" && typeof r.plan === "string") {
      return r.plan;
    }
    return JSON.stringify(r, null, 2);
  }

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin" size={28} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleAuthSubmit}
          className="w-full max-w-sm bg-white p-6 rounded-xl shadow space-y-3"
        >
          <h2 className="text-xl font-bold">
            LocalGrow AI — {authMode === "login" ? "Login" : "Sign Up"}
          </h2>
          <input
            type="email"
            required
            placeholder="Email address"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          <input
            type="password"
            required
            placeholder="Password (min 6 chars)"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          />
          {authMessage && (
            <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{authMessage}</p>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold"
          >
            {authLoading ? "Please wait..." : authMode === "login" ? "Login" : "Sign Up"}
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === "login" ? "signup" : "login");
              setAuthMessage("");
            }}
            className="w-full text-sm text-blue-600"
          >
            {authMode === "login"
              ? "Need an account? Sign Up"
              : "Already have an account? Login"}
          </button>
        </form>
      </div>
    );
  }

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "AI Content Studio", icon: WandSparkles },
    { name: "Poster Studio", icon: FileImage },
    { name: "Marketing Planner", icon: CalendarDays },
    { name: "Saved History", icon: History },
    { name: "My Business", icon: Store },
    { name: "Growth Insights", icon: BarChart3 },
  ];

  const contentCount = savedItems.length;
  const growthScore =
    contentCount > 0 ? `${Math.min(60 + contentCount * 5, 98)}/100` : "—";

  return (
    <main className="shell">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={20} />
          </div>
          <div>
            <b>LocalGrow</b>
            <span> AI</span>
          </div>
        </div>

        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                type="button"
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setMobileOpen(false);
                  if (businessId) {
                    fetchSavedHistory(businessId);
                  }
                }}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button type="button" className="nav-item" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="scrim" onClick={() => setMobileOpen(false)} />
      )}

      <section className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="hamburger"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <b>{active}</b>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">LOCALGROW AI WORKSPACE</div>
              <h1>{active === "Overview" ? `Welcome, ${business}` : active}</h1>
              <p className="subhead">
                Grow your local business in {city}.
              </p>
            </div>
            <button
              type="button"
              className="primary-btn"
              onClick={() => setActive("AI Content Studio")}
            >
              <Plus size={17} /> Create with AI
            </button>
          </div>

          {active === "Overview" && (
            <>
              <div className="stats-grid">
                <Stat
                  title="Content created"
                  value={String(contentCount)}
                  note="Saved in cloud"
                  icon={<WandSparkles size={18} />}
                />
                <Stat
                  title="Campaigns"
                  value={contentCount > 0 ? "Active" : "0"}
                  note="Ready to share"
                  icon={<Sparkles size={18} />}
                />
                <Stat
                  title="Business profile"
                  value={businessId ? "Saved" : "Draft"}
                  note={`${business} · ${city}`}
                  icon={<Store size={18} />}
                />
                <Stat
                  title="Growth score"
                  value={growthScore}
                  note="Updates as you create"
                  icon={<BarChart3 size={18} />}
                />
              </div>

              <div className="section-heading">
                <div>
                  <h2>Quick actions</h2>
                  <p>Get your next marketing task done in minutes.</p>
                </div>
              </div>

              <div className="actions-grid">
                <Action
                  icon={<WandSparkles size={18} />}
                  title="Write a reel script"
                  desc="Create a short video hook & caption"
                  tag="POPULAR"
                  onClick={() => setActive("AI Content Studio")}
                />
                <Action
                  icon={<FileImage size={18} />}
                  title="Make an offer poster"
                  desc="Create and download a PNG poster"
                  tag="NEW"
                  onClick={() => setActive("Poster Studio")}
                />
                <Action
                  icon={<History size={18} />}
                  title="Open saved history"
                  desc="View and copy past generations"
                  onClick={() => setActive("Saved History")}
                />
              </div>
            </>
          )}

          {active === "AI Content Studio" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <h2>Create Reels, Hooks & Captions</h2>
                <label className="field">
                  <span>Business Name</span>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Category</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {businessTypes.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Topic / Offer</span>
                  <textarea
                    rows={3}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </label>
                <div className="two-col">
                  <label className="field">
                    <span>Language</span>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      <option>Marathi</option>
                      <option>Hindi</option>
                      <option>English</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Tone</span>
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                    >
                      <option>Friendly</option>
                      <option>Professional</option>
                      <option>Bold</option>
                      <option>Festive</option>
                    </select>
                  </label>
                </div>
                {errorMsg && <div className="error-box">{errorMsg}</div>}
                <button
                  type="button"
                  className="primary-btn"
                  onClick={handleGenerateContent}
                  disabled={loading}
                >
                  {loading ? "Generating..." : "Generate with AI"}
                </button>
              </div>

              <div className="panel output-panel">
                <h2>Your AI Content</h2>
                {output ? (
                  <div className="generated">
                    <div className="content-piece">
                      <small>REEL HOOK</small>
                      <h3>{output.hook}</h3>
                    </div>
                    <div className="content-piece">
                      <small>SHORT REEL SCRIPT</small>
                      <p style={{ whiteSpace: "pre-line" }}>{output.script}</p>
                    </div>
                    <div className="content-piece">
                      <small>CAPTION</small>
                      <p style={{ whiteSpace: "pre-line" }}>{output.caption}</p>
                    </div>
                    <div className="content-piece">
                      <small>HASHTAGS</small>
                      <p>{output.hashtags}</p>
                    </div>
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() =>
                        navigator.clipboard?.writeText(
                          `${output.hook}\n\n${output.script}\n\n${output.caption}\n\n${output.hashtags}`
                        )
                      }
                    >
                      Copy content
                    </button>
                  </div>
                ) : (
                  <div className="empty-state">
                    Enter your topic and click Generate with AI.
                  </div>
                )}
              </div>
            </div>
          )}

          {active === "Poster Studio" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <h2>Offer Poster Studio</h2>
                <label className="field">
                  <span>Offer / Occasion</span>
                  <textarea
                    rows={2}
                    value={posterOffer}
                    onChange={(e) => setPosterOffer(e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Language</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option>Marathi</option>
                    <option>Hindi</option>
                    <option>English</option>
                  </select>
                </label>
                <label className="field">
                  <span>Color Theme</span>
                  <div className="flex gap-2 flex-wrap">
                    {posterThemes.map((t) => (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => setPosterTheme(t)}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "8px",
                          background: t.bg1,
                          color: "#fff",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </label>
                <button
                  type="button"
                  className="primary-btn full"
                  onClick={handleGeneratePoster}
                  disabled={posterLoading}
                >
                  {posterLoading ? "Generating..." : "Generate Poster Text"}
                </button>
              </div>

              <div className="panel output-panel">
                <div
                  style={{
                    background: `linear-gradient(135deg, ${posterTheme.bg1}, ${posterTheme.bg2})`,
                    border: `4px solid ${posterTheme.accent}`,
                    borderRadius: "16px",
                    padding: "24px",
                    textAlign: "center",
                    color: posterTheme.text,
                    marginBottom: "14px",
                  }}
                >
                  <div className="font-bold text-lg">{business.toUpperCase()}</div>
                  <div className="text-xs opacity-85 mb-3">
                    {category} • {city}
                  </div>
                  <span
                    style={{
                      background: posterTheme.accent,
                      color: "#111827",
                      fontWeight: 800,
                      fontSize: "12px",
                      padding: "4px 12px",
                      borderRadius: "999px",
                      display: "inline-block",
                    }}
                  >
                    {posterData.badge}
                  </span>
                  <h3
                    style={{
                      color: posterTheme.accent,
                      fontSize: "26px",
                      fontWeight: 900,
                      margin: "12px 0",
                    }}
                  >
                    {posterData.headline}
                  </h3>
                  <p className="text-sm mb-4">{posterData.subtext}</p>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div style={{ color: posterTheme.accent, fontWeight: 700 }}>
                      {posterData.cta}
                    </div>
                    <div className="text-xs mt-1">
                      {city} • {phone}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="primary-btn full"
                  onClick={downloadPosterPNG}
                >
                  <Download size={17} /> Download Poster (PNG)
                </button>
              </div>
            </div>
          )}

          {active === "Marketing Planner" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <h2>30-Day Marketing Planner</h2>
                <label className="field">
                  <span>Main Goal</span>
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="primary-btn full"
                  onClick={handleGeneratePlan}
                  disabled={planLoading}
                >
                  {planLoading ? "Generating..." : "Generate 30-Day Plan"}
                </button>
              </div>

              <div className="panel output-panel">
                <h2>Your 30-Day Plan</h2>
                {marketingPlan ? (
                  <p style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}>
                    {marketingPlan}
                  </p>
                ) : (
                  <div className="empty-state">
                    Click Generate 30-Day Plan to create a schedule.
                  </div>
                )}
              </div>
            </div>
          )}

          {active === "Saved History" && (
            <div className="panel space-y-3">
              <h2>Saved History ({savedItems.length})</h2>
              {savedItems.length === 0 ? (
                <div className="empty-state">No saved items yet.</div>
              ) : (
                savedItems.map((item) => {
                  const text = formatItemText(item);
                  return (
                    <div
                      key={item.id}
                      className="border rounded-xl p-4 bg-gray-50 space-y-2"
                    >
                      <div className="flex justify-between items-center gap-2">
                        <span className="badge">{item.content_type}</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            className="chip-btn"
                            onClick={() => {
                              navigator.clipboard?.writeText(text);
                              setCopiedId(item.id);
                              setTimeout(() => setCopiedId(null), 2000);
                            }}
                          >
                            <Copy size={13} />{" "}
                            {copiedId === item.id ? "Copied" : "Copy"}
                          </button>
                          <button
                            type="button"
                            className="chip-btn"
                            onClick={() => handleDeleteHistory(item.id)}
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </div>
                      <div className="font-semibold">{item.prompt_summary}</div>
                      <p
                        className="text-sm text-gray-700"
                        style={{ whiteSpace: "pre-line" }}
                      >
                        {text}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {active === "My Business" && (
            <div className="panel form-panel profile-form">
              <h2>Business Profile</h2>
              <label className="field">
                <span>Business name</span>
                <input
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                />
              </label>
              <label className="field">
                <span>Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {businessTypes.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </label>
              <label className="field">
                <span>Phone</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
              <button
                type="button"
                className="primary-btn"
                onClick={handleSaveProfile}
                disabled={savingProfile}
              >
                {savingProfile ? "Saving..." : "Save Profile"}
              </button>
            </div>
          )}

          {active === "Growth Insights" && (
            <div className="stats-grid">
              <Stat
                title="Total Saved Items"
                value={String(contentCount)}
                note="All generated assets"
                icon={<BarChart3 size={18} />}
              />
              <Stat
                title="Growth Score"
                value={growthScore}
                note={`${business} · ${city}`}
                icon={<Sparkles size={18} />}
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function Stat({
  title,
  value,
  note,
  icon,
}: {
  title: string;
  value: string;
  note: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

function Action({
  icon,
  title,
  desc,
  tag,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tag?: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className="action-card" onClick={onClick}>
      <div className="action-icon">{icon}</div>
      <div>
        <div className="action-title">
          {title}
          {tag && <span>{tag}</span>}
        </div>
        <p>{desc}</p>
      </div>
    </button>
  );
}
