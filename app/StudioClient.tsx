"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";
import {
  BarChart3,
  CalendarDays,
  CircleHelp,
  ClipboardList,
  Download,
  FileImage,
  LayoutDashboard,
  Lightbulb,
  Loader2,
  LogOut,
  Menu,
  MessageSquareText,
  Plus,
  Sparkles,
  Store,
  WandSparkles,
  Zap,
} from "lucide-react";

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
  { name: "Royal Magenta", bg1: "#831843", bg2: "#db2777", accent: "#fde68a", text: "#ffffff" },
  { name: "Crimson Gold", bg1: "#7f1d1d", bg2: "#dc2626", accent: "#facc15", text: "#fef9c3" },
  { name: "Midnight Purple", bg1: "#3b0764", bg2: "#7e22ce", accent: "#f472b6", text: "#ffffff" },
  { name: "Teal Mint", bg1: "#134e4a", bg2: "#0d9488", accent: "#fef08a", text: "#ffffff" },
];

const posterLayouts = [
  { id: "classic", label: "Classic Frame" },
  { id: "bold-banner", label: "Bold Banner" },
  { id: "spotlight", label: "Royal Spotlight" },
] as const;

const occasionBackgrounds: Record<string, string> = {
  "shivaji-jayanti": "/occasions/shivaji-jayanti.jpg",
  "ambedkar-jayanti": "/occasions/ambedkar-jayanti.jpg",
  "savitribai-jayanti": "/occasions/savitribai-jayanti.jpg",
  "gandhi-jayanti": "/occasions/gandhi-jayanti.jpg",
  "punyatithi-tribute": "/occasions/tribute-bg.jpg",
  "republic-day": "/occasions/republic-day.jpg",
  "maharashtra-din": "/occasions/maharashtra-din.jpg",
  "independence-day": "/occasions/independence-day.jpg",
  "makar-sankranti": "/occasions/makar-sankranti.jpg",
  "gudi-padwa": "/occasions/gudi-padwa.jpg",
  ganeshotsav: "/occasions/ganeshotsav.jpg",
  diwali: "/occasions/diwali.jpg",
  eid: "/occasions/eid.jpg",
  christmas: "/occasions/christmas.jpg",
};

const posterTemplates = [
  {
    id: "flat-sale",
    label: "Flat Sale",
    badge: "FLAT 20% OFF",
    offer: "Weekend Dhamaka: Flat 20% Off on New Collection",
    headline: "FLAT 20% OFF!",
    subtext: "Fresh trendy collection now available in store.",
    cta: "Visit Store Today",
  },
  {
    id: "new-arrival",
    label: "New Arrival",
    badge: "NEW STOCK",
    offer: "Just Arrived: Latest Trendy Collection",
    headline: "NEW ARRIVAL ALERT!",
    subtext: "Exclusive designs just landed — grab your favorite pick.",
    cta: "Shop Fresh Stock",
  },
  {
    id: "festive-diwali",
    label: "Diwali / Festive",
    badge: "FESTIVE SPECIAL",
    offer: "Festive Celebration Offer: Special Combo & Discounts",
    headline: "SHUBH FESTIVE OFFER!",
    subtext: "Celebrate the festival in style with special family deals.",
    cta: "Celebrate With Us",
  },
  {
    id: "gudi-eid",
    label: "Gudi Padwa / Eid",
    badge: "SEASON SPECIAL",
    offer: "Auspicious Season Special: Extra Savings for You",
    headline: "FESTIVE DHAMAKA!",
    subtext: "Make your occasion memorable with our special collection.",
    cta: "Visit Today",
  },
];

const posterOccasions = [
  {
    id: "shivaji-jayanti",
    categoryTag: "Mahapurush Jayanti",
    label: "Shivaji Maharaj Jayanti",
    badge: "SHIV JAYANTI SPECIAL",
    offer: "Chhatrapati Shivaji Maharaj Jayanti Special Offer & Greetings",
    headline: "SHIV JAYANTI WISHES!",
    subtext:
      "Honoring the legacy of Chhatrapati Shivaji Maharaj with special store greetings & offers.",
    cta: "Visit Store Today",
  },
  {
    id: "ambedkar-jayanti",
    categoryTag: "Mahapurush Jayanti",
    label: "Dr. Ambedkar Jayanti",
    badge: "BHIM JAYANTI TRIBUTE",
    offer: "Dr. Babasaheb Ambedkar Jayanti Greetings & Special Offer",
    headline: "JAI BHIM • JAYANTI SPECIAL!",
    subtext:
      "Remembering Bharat Ratna Dr. Babasaheb Ambedkar with warm wishes and store deals.",
    cta: "Celebrate & Shop",
  },
  {
    id: "savitribai-jayanti",
    categoryTag: "Mahapurush Jayanti",
    label: "Savitribai Phule Jayanti",
    badge: "KRANTIJYOTI JAYANTI",
    offer: "Krantijyoti Savitribai Phule Jayanti Greetings & Special Offer",
    headline: "SAVITRIBAI PHULE JAYANTI!",
    subtext:
      "Saluting Krantijyoti Savitribai Phule with respectful wishes and special offers.",
    cta: "Visit Today",
  },
  {
    id: "gandhi-jayanti",
    categoryTag: "Important Day",
    label: "Gandhi Jayanti",
    badge: "GANDHI JAYANTI",
    offer: "Mahatma Gandhi Jayanti Greetings & Swadeshi Special",
    headline: "GANDHI JAYANTI WISHES!",
    subtext: "Paying tribute to Bapu with special local offers and warm greetings.",
    cta: "Visit Store Today",
  },
  {
    id: "punyatithi-tribute",
    categoryTag: "Punyatithi / Death Day",
    label: "Punyatithi / Smriti Din",
    badge: "VANDAN & TRIBUTE",
    offer: "Humble Tribute & Remembrance Message on Punyatithi",
    headline: "VINAMRA ABHIVADAN!",
    subtext:
      "Paying heartfelt tribute and remembering their noble work on this solemn day.",
    cta: "Humble Tribute",
  },
  {
    id: "republic-day",
    categoryTag: "Important Day",
    label: "Republic Day (26 Jan)",
    badge: "REPUBLIC DAY SALE",
    offer: "Republic Day Celebration: Special Tricolor & Store Offer",
    headline: "HAPPY REPUBLIC DAY!",
    subtext: "Celebrating the spirit of our Constitution with special offers for you.",
    cta: "Shop Republic Offer",
  },
  {
    id: "maharashtra-din",
    categoryTag: "Important Day",
    label: "Maharashtra Din (1 May)",
    badge: "MAHARASHTRA DIN",
    offer: "Maharashtra Din Special Greetings & Local Offer",
    headline: "MAHARASHTRA DIN WISHES!",
    subtext:
      "Celebrating Maharashtra Din with pride and special offers for local shoppers.",
    cta: "Visit Store Today",
  },
  {
    id: "independence-day",
    categoryTag: "Important Day",
    label: "Independence Day (15 Aug)",
    badge: "INDEPENDENCE SPECIAL",
    offer: "Independence Day Special Offer & Freedom Deals",
    headline: "HAPPY INDEPENDENCE DAY!",
    subtext: "Celebrate freedom with special festive savings at our store.",
    cta: "Grab Freedom Deal",
  },
  {
    id: "makar-sankranti",
    categoryTag: "Festival",
    label: "Makar Sankranti",
    badge: "TIL-GUL OFFER",
    offer: "Makar Sankranti Special: Sweet Deals & Festive Greetings",
    headline: "TIL-GUL GHYA, GOD BOLA!",
    subtext:
      "Wishing you sweetness, joy, and special festive offers this Sankranti.",
    cta: "Visit Store Today",
  },
  {
    id: "gudi-padwa",
    categoryTag: "Festival",
    label: "Gudi Padwa",
    badge: "NAVVARSH OFFER",
    offer: "Gudi Padwa & Marathi New Year Special Offer",
    headline: "GUDI PADWYACHA HARDIK SHUBHECHHA!",
    subtext: "Welcome the new year with auspicious deals and fresh arrivals.",
    cta: "Celebrate New Year",
  },
  {
    id: "ganeshotsav",
    categoryTag: "Festival",
    label: "Ganeshotsav",
    badge: "GANPATI BAPPA MORYA",
    offer: "Ganeshotsav Special Festive Collection & Offer",
    headline: "GANPATI BAPPA MORYA!",
    subtext: "Bring festive joy home with special Ganeshotsav offers.",
    cta: "Shop Festive Deals",
  },
  {
    id: "diwali",
    categoryTag: "Festival",
    label: "Diwali",
    badge: "DIWALI DHAMAKA",
    offer: "Diwali Special Offer: Festive Discounts & Gift Deals",
    headline: "HAPPY DIWALI!",
    subtext: "Light up your celebrations with special Diwali offers and new stock.",
    cta: "Celebrate Diwali With Us",
  },
  {
    id: "eid",
    categoryTag: "Festival",
    label: "Eid Mubarak",
    badge: "EID SPECIAL",
    offer: "Eid Mubarak Special Greetings & Festive Offer",
    headline: "EID MUBARAK!",
    subtext:
      "Wishing peace, happiness, and special festive offers for you and family.",
    cta: "Visit Store Today",
  },
  {
    id: "christmas",
    categoryTag: "Festival",
    label: "Christmas & New Year",
    badge: "FESTIVE OFFER",
    offer: "Christmas & Year-End Special Offer",
    headline: "MERRY CHRISTMAS!",
    subtext: "Celebrate the season with special holiday offers and new arrivals.",
    cta: "Explore Offers",
  },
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
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [business, setBusiness] = useState("S S Men’s Collection");
  const [category, setCategory] = useState("Clothing & Fashion");
  const [city, setCity] = useState("Gargoti");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [goal, setGoal] = useState("Bring more customers to my shop");
  const [savingProfile, setSavingProfile] = useState(false);

  const [topic, setTopic] = useState("New arrivals for this weekend");
  const [tone, setTone] = useState("Friendly");
  const [language, setLanguage] = useState("Marathi");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [contentCount, setContentCount] = useState(0);
  const [output, setOutput] = useState<{
    hook: string;
    script: string;
    caption: string;
    hashtags: string;
  } | null>(null);

  const [posterBadge, setPosterBadge] = useState("SPECIAL OFFER");
  const [posterOffer, setPosterOffer] = useState("");
  const [posterData, setPosterData] = useState<{
    badge: string;
    headline: string;
    subtext: string;
    cta: string;
  }>({
    badge: "SPECIAL OFFER",
    headline: "FLAT 20% OFF!",
    subtext: "Fresh trendy collection now available in store.",
    cta: "Visit Store Today",
  });
  const [posterTheme, setPosterTheme] = useState(posterThemes[0]);
  const [posterLayout, setPosterLayout] =
    useState<(typeof posterLayouts)[number]["id"]>("classic");
  const [copiedForIg, setCopiedForIg] = useState(false);
  const [posterLoading, setPosterLoading] = useState(false);

  const [businessLogo, setBusinessLogo] = useState<string>("");
  const [customBgImage, setCustomBgImage] = useState<string>("");
  const [selectedOccasionId, setSelectedOccasionId] = useState<string>("");

  const [planLoading, setPlanLoading] = useState(false);
  const [marketingPlan, setMarketingPlan] = useState("");

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setBusinessLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleCustomBgUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomBgImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function applyPosterOccasion(occ: (typeof posterOccasions)[number]) {
    setSelectedOccasionId(occ.id);
    const shop = business || "My Shop";
    const loc = city || "Gargoti";

    if (language === "Marathi") {
      const isTribute = occ.id === "punyatithi-tribute";
      const marathiData = isTribute
        ? {
            badge: "विनम्र अभिवादन",
            headline: "पुण्यतिथी निमित्त विनम्र अभिवादन",
            subtext: `${shop}, ${loc} तर्फे स्मृतीस विनम्र अभिवादन व आदरांजली.`,
            cta: "विनम्र अभिवादन",
          }
        : {
            badge: occ.badge,
            headline: `${occ.label} — हार्दिक शुभेच्छा!`,
            subtext: `${shop} (${loc}) तर्फे ${occ.label} निमित्त खास शुभेच्छा व ऑफर!`,
            cta: "आजच भेट द्या",
          };

      setPosterBadge(marathiData.badge);
      setPosterOffer(`${occ.label} — ${shop} (${loc})`);
      setPosterData(marathiData);
      return;
    }

    if (language === "Hindi") {
      const isTribute = occ.id === "punyatithi-tribute";
      const hindiData = isTribute
        ? {
            badge: "विनम्र श्रद्धांजलि",
            headline: "पुण्यतिथि पर विनम्र श्रद्धांजलि",
            subtext: `${shop}, ${loc} की ओर से भावपूर्ण श्रद्धांजलि और नमन.`,
            cta: "विनम्र नमन",
          }
        : {
            badge: occ.badge,
            headline: `${occ.label} — हार्दिक शुभकामनाएं!`,
            subtext: `${shop} (${loc}) की ओर से ${occ.label} की शुभकामनाएं और खास ऑफर!`,
            cta: "आज ही विज़िट करें",
          };

      setPosterBadge(hindiData.badge);
      setPosterOffer(`${occ.label} — ${shop} (${loc})`);
      setPosterData(hindiData);
      return;
    }

    setPosterBadge(occ.badge);
    setPosterOffer(occ.offer);
    setPosterData({
      badge: occ.badge,
      headline: occ.headline,
      subtext: occ.subtext,
      cta: occ.cta,
    });
  }

  function applyPosterTemplate(tpl: (typeof posterTemplates)[number]) {
    setPosterBadge(tpl.badge);
    setPosterOffer(tpl.offer);
    setPosterData({
      badge: tpl.badge,
      headline: tpl.headline,
      subtext: tpl.subtext,
      cta: tpl.cta,
    });
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadUserData(session.user.id);
      } else {
        setAuthChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadUserData(session.user.id);
      } else {
        setAuthChecking(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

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
        setBusiness(biz.name || "My Shop");
        setCategory(biz.category);
        setCity(biz.city);
        if (biz.goal) setGoal(biz.goal);

        const { count } = await supabase
          .from("content_generations")
          .select("*", { count: "exact", head: true })
          .eq("business_id", biz.id);

        if (typeof count === "number") setContentCount(count);
      }
    } catch {
      // No business saved yet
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
        setAuthMessage(
          "Account ban gaya! Agar email confirmation on hai toh inbox check karein."
        );
      }
    } catch (err: unknown) {
      setAuthMessage(
        err instanceof Error ? err.message : "Authentication failed"
      );
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setBusinessId(null);
    setContentCount(0);
    setOutput(null);
  }

  async function ensureBusinessExists(): Promise<string | null> {
    if (!user) return null;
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

    if (error || !data) return null;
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
      alert("Business profile saved permanently to Supabase!");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : JSON.stringify(err));
    } finally {
      setSavingProfile(false);
    }
  }

  async function saveGenerationToDB(
    type: string,
    promptSummary: string,
    resultJson: unknown
  ) {
    const bizId = await ensureBusinessExists();
    if (!bizId) return;
    await supabase.from("content_generations").insert({
      business_id: bizId,
      content_type: type,
      language,
      prompt_summary: promptSummary,
      result: resultJson,
    });
  }

  async function handleGenerateContent() {
    setLoading(true);
    setErrorMsg("");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const shop = business.trim() || "आमचे दुकान";
    const loc = city.trim() || "गारगोटी";
    const itemTopic = topic.trim() || "नवीन कलेक्शन आणि खास ऑफर";

    function extractTextFromUnknown(val: unknown): string {
      if (!val) return "";
      if (typeof val === "string") return val.trim();
      if (Array.isArray(val)) {
        return val
          .map((item) => extractTextFromUnknown(item))
          .filter(Boolean)
          .join("\n");
      }
      if (typeof val === "object") {
        const obj = val as Record<string, unknown>;
        return [
          obj.hook,
          obj.script,
          obj.reelScript,
          obj.reel_script,
          obj.voiceover,
          obj.body,
          obj.text,
          obj.content,
        ]
          .map((x) => (typeof x === "string" ? x.trim() : ""))
          .filter(Boolean)
          .join("\n\n");
      }
      return "";
    }

    function buildSmartReelPack(apiObj: Record<string, unknown>) {
      const candidateHook = String(
        apiObj?.hook || apiObj?.reel_hook || apiObj?.reelHook || apiObj?.title || ""
      ).trim();

      const candidateScript = extractTextFromUnknown(
        apiObj?.script ??
          apiObj?.reelScript ??
          apiObj?.reel_script ??
          apiObj?.voiceover ??
          apiObj?.body ??
          apiObj?.text ??
          ""
      );

      const candidateCaption = String(apiObj?.caption || "").trim();
      const candidateHashtags = String(apiObj?.hashtags || "").trim();

      if (language === "Marathi") {
        return {
          hook:
            candidateHook ||
            `${loc} मधल्यांसाठी खास बातमी! "${itemTopic}" — व्हिडिओ शेवटपर्यंत नक्की पहा.`,
          script:
            candidateScript ||
            `🎬 रील स्क्रिप्ट (${shop} — ${loc})\n\n` +
              `१. हुक (०–३ सेकंद):\n"${loc} मध्ये असाल तर हा व्हिडिओ अजिबात स्किप करू नका! ${itemTopic} बद्दल खास माहिती."\n\n` +
              `२. मुख्य माहिती (३–१५ सेकंद):\n"${shop} मध्ये ${category} साठी ${tone.toLowerCase()} अंदाजात खास वस्तू/ऑफर उपलब्ध आहेत. क्वालिटी आणि किंमत दोन्ही एकदम भारी आहेत."\n\n` +
              `३. कॉल टू ॲक्शन (१५–२० सेकंद):\n"आजच ${shop}, ${loc} येथे भेट द्या किंवा लगेच DM/कॉल करा!"`,
          caption:
            candidateCaption ||
            `${itemTopic} — ${shop} (${loc}) येथे खास संधी! आजच भेट द्या आणि फरक अनुभवा.`,
          hashtags:
            candidateHashtags ||
            `#${shop.replace(/\s+/g, "")} #${loc.replace(/\s+/g, "")} #मराठीरील #स्थानिकव्यवसाय #ऑफर`,
        };
      }

      if (language === "Hindi") {
        return {
          hook:
            candidateHook ||
            `${loc} वालों के लिए खास अपडेट! "${itemTopic}" — वीडियो पूरा ज़रूर देखें.`,
          script:
            candidateScript ||
            `🎬 रील स्क्रिप्ट (${shop} — ${loc})\n\n` +
              `1. हुक (0–3 सेकंड):\n"${loc} में हैं तो यह रील मिस मत कीजिए! ${itemTopic} की खास डिटेल."\n\n` +
              `2. मुख्य बात (3–15 सेकंड):\n"${shop} में ${category} के लिए ${tone.toLowerCase()} अंदाज़ में शानदार कलेक्शन और ऑफर मौजूद है. क्वालिटी एकदम भरोसेमंद है."\n\n` +
              `3. कॉल टू एक्शन (15–20 सेकंड):\n"आज ही ${shop}, ${loc} विज़िट करें या WhatsApp/DM पर मैसेज करें!"`,
          caption:
            candidateCaption ||
            `${itemTopic} — ${shop} (${loc}) में खास मौका! आज ही आएं और बेहतरीन डील पाएं.`,
          hashtags:
            candidateHashtags ||
            `#${shop.replace(/\s+/g, "")} #${loc.replace(/\s+/g, "")} #हिंदीरील्स #लोकलशॉप #ऑफर`,
        };
      }

      return {
        hook: candidateHook || `Stop scrolling if you're in ${loc}: ${itemTopic} is here!`,
        script:
          candidateScript ||
          `🎬 Reel Script (${shop} — ${loc})\n\n` +
            `1. Hook (0–3 sec):\n"If you're in ${loc}, don't scroll past ${itemTopic}!"\n\n` +
            `2. Main Value (3–15 sec):\n"At ${shop}, we've brought fresh ${category} options in a ${tone.toLowerCase()} vibe made for local shoppers."\n\n` +
            `3. Call to Action (15–20 sec):\n"Visit ${shop} in ${loc} today or message us to book yours!"`,
        caption:
          candidateCaption || `${itemTopic} at ${shop}, ${loc}. Drop by today and check it out!`,
        hashtags:
          candidateHashtags ||
          `#${shop.replace(/\s+/g, "")} #${loc.replace(/\s+/g, "")} #ReelsScript #LocalBusiness #ShopLocal`,
      };
    }

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "content",
          business: shop,
          businessName: shop,
          category,
          topic: itemTopic,
          prompt: `Write a short Instagram/WhatsApp reel script in ${language} (${tone} tone) for ${shop} (${category}) in ${loc} about: ${itemTopic}. Return JSON with hook, script, caption, hashtags.`,
          city: loc,
          language,
          tone,
        }),
      });

      const rawText = await res.text();
      let data: Record<string, unknown> = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error("Invalid server response");
      }

      if (!res.ok) {
        throw new Error(String(data.error || "Failed to generate content"));
      }

      const r =
        (typeof data.result === "object" && data.result !== null
          ? (data.result as Record<string, unknown>)
          : typeof data.data === "object" && data.data !== null
          ? (data.data as Record<string, unknown>)
          : data) || {};

      const pack = buildSmartReelPack(r);
      setOutput(pack);
      setContentCount((c) => c + 1);

      try {
        await saveGenerationToDB("reel_and_caption", itemTopic, pack);
      } catch {
        // Ignore cloud save failure
      }
    } catch {
      const pack = buildSmartReelPack({});
      setOutput(pack);
      setContentCount((c) => c + 1);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  function getFallback30DayPlan() {
    const shop = business || "My Shop";
    const loc = city || "Gargoti";
    const cat = category || "Business";

    if (language === "Marathi") {
      return `📅 ${shop} (${cat}, ${loc}) साठी ३० दिवसांचा मार्केटिंग प्लॅन

आठवडा १: ओळख आणि विश्वास
- दिवस १–३: दुकानाचा व्हिडिओ, नवीन स्टॉक आणि ${loc} मधील ग्राहकांसाठी खास स्वागत संदेश.
- दिवस ४–७: ग्राहकांचे अनुभव (Reviews), 'तुम्हाला काय आवडते?' पोल आणि व्हॉट्सॲप ब्रॉडकास्ट.

आठवडा २: ऑफर्स आणि नवीन कलेक्शन
- दिवस ८–११: आठवड्यातील खास ऑफर पोस्टर आणि रील स्क्रिप्ट.
- दिवस १२–१४: कॉम्बो डील किंवा मर्यादित काळाची सवलत (${goal}).

आठवडा ३: स्थानिक ग्राहक वाढवा
- दिवस १५–१८: सण/सुट्टीच्या दिवशी पोस्टर शेअरिंग आणि स्थानिक हॅशटॅग्स.
- दिवस १९–२१: जुन्या ग्राहकांना पुन्हा भेट देण्यासाठी खास आमंत्रण/कूपन.

आठवडा ४: विक्री वाढ आणि आढावा
- दिवस २२–२६: सर्वाधिक मागणी असलेल्या वस्तूंचे रील व ऑफर पोस्टर.
- दिवस २७–३०: महिन्याचा आढावा, कोणती पोस्ट चालली ते पाहणे आणि पुढच्या महिन्याची तयारी.`;
    }

    if (language === "Hindi") {
      return `📅 ${shop} (${cat}, ${loc}) के लिए 30-दिन का मार्केटिंग प्लान

हफ्ता 1: पहचान और भरोसा
- दिन 1–3: शॉप का परिचय रील, नया कलेक्शन और ${loc} के ग्राहकों के लिए मैसेज.
- दिन 4–7: कस्टमर फीडबैक, पोल और WhatsApp स्टेटस/ब्रॉडकास्ट अपडेट.

हफ्ता 2: ऑफर्स और प्रमोशन
- दिन 8–11: वीकेंड या खास ऑफर का पोस्टर और शॉर्ट रील स्क्रिप्ट.
- दिन 12–14: कॉम्बो ऑफर या सीमित समय की छूट (${goal}).

हफ्ता 3: लोकल कस्टमर ग्रोथ
- दिन 15–18: फेस्टिव/मौसमी पोस्टर और लोकल हैशटैग के साथ रील्स.
- दिन 19–21: पुराने ग्राहकों को दोबारा बुलाने के लिए खास ऑफर.

हफ्ता 4: रिपीट सेल और रिव्यू
- दिन 22–26: बेस्ट-सेलिंग आइटम्स के रील्स और ऑफर पोस्टर.
- दिन 27–30: महीने का रिजल्ट देखें, टॉप पोस्ट नोट करें और अगले महीने का प्लान बनाएं.`;
    }

    return `📅 30-Day Marketing Plan for ${shop} (${cat}, ${loc})

Week 1: Visibility & Local Trust
- Days 1–3: Introduce ${shop} in ${loc}, showcase best-selling items, and post a welcome reel.
- Days 4–7: Share customer proof/highlights, run a quick poll, and send a WhatsApp update.

Week 2: Offers & New Arrivals
- Days 8–11: Launch a weekend/special offer poster + short hook reel.
- Days 12–14: Push a bundle/combo deal aligned with "${goal}".

Week 3: Local Reach & Engagement
- Days 15–18: Publish festival/occasion posters and reels with local ${loc} tags.
- Days 19–21: Re-engage past buyers with a limited-time store reminder.

Week 4: Conversion & Monthly Review
- Days 22–26: Highlight top-demand products with clear call-to-action posters.
- Days 27–30: Review which posts got most replies/visits and plan next month's promos.`;
  }

  async function handleGeneratePlan() {
    setPlanLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "planner",
          business,
          businessName: business,
          category,
          city,
          language,
          goal,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate plan");

      const generatedPlan =
        data.plan ||
        data.marketingPlan ||
        data.output ||
        data.content ||
        data.response ||
        data.result?.plan ||
        data.result?.marketingPlan ||
        data.result?.content ||
        data.result?.text ||
        (typeof data.result === "string" ? data.result : "") ||
        (typeof data === "string" ? data : "");

      setMarketingPlan(generatedPlan || getFallback30DayPlan());
      setContentCount((c) => c + 1);
      await saveGenerationToDB("30_day_plan", goal, {
        plan: generatedPlan || getFallback30DayPlan(),
      });
    } catch {
      setMarketingPlan(getFallback30DayPlan());
    } finally {
      clearTimeout(timeoutId);
      setPlanLoading(false);
    }
  }

  async function handleGeneratePoster() {
    setPosterLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const lang = language || "English";
    const offerRaw = posterOffer.trim();
    const badgeRaw = posterBadge.trim();

    function getLocalizedFallback() {
      if (lang === "Marathi") {
        return {
          badge: badgeRaw || "विशेष ऑफर",
          headline: offerRaw ? offerRaw.toUpperCase() : "खास ऑफर सुरू!",
          subtext: `${business} • ${category}, ${city}. आजच दुकानाला भेट द्या आणि खास सवलतीचा लाभ घ्या!`,
          cta: "आजच भेट द्या",
        };
      }
      if (lang === "Hindi") {
        return {
          badge: badgeRaw || "खास ऑफर",
          headline: offerRaw ? offerRaw.toUpperCase() : "स्पेशल ऑफर जारी!",
          subtext: `${business} • ${category}, ${city}. आज ही शॉप पर आएं और शानदार छूट का फायदा उठाएं!`,
          cta: "आज ही विज़िट करें",
        };
      }
      return {
        badge: badgeRaw || "SPECIAL OFFER",
        headline: offerRaw ? offerRaw.toUpperCase() : "SPECIAL OFFER AVAILABLE NOW",
        subtext: `${business} • ${category} in ${city}. Hurry, limited-time store offer!`,
        cta: "Visit Store Today",
      };
    }

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "poster",
          prompt: offerRaw,
          offer: offerRaw,
          badge: badgeRaw,
          businessName: business,
          category,
          city,
          language: lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate poster text");

      const fb = getLocalizedFallback();
      const r = data.result || {};
      setPosterData({
        badge: r.badge || fb.badge,
        headline: r.headline || fb.headline,
        subtext: r.subtext || fb.subtext,
        cta: r.cta || fb.cta,
      });
      setContentCount((c) => c + 1);
      await saveGenerationToDB("offer_poster", offerRaw, data.result);
    } catch {
      setPosterData(getLocalizedFallback());
    } finally {
      clearTimeout(timeoutId);
      setPosterLoading(false);
    }
  }

  function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function drawPosterToCanvas(canvas: HTMLCanvasElement) {
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, posterTheme.bg1);
    grad.addColorStop(1, posterTheme.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    const activeBgSrc = customBgImage || occasionBackgrounds[selectedOccasionId] || "";
    const bgImg = await loadHtmlImage(activeBgSrc);

    if (bgImg) {
      const scale = Math.max(1080 / bgImg.width, 1080 / bgImg.height);
      const drawW = bgImg.width * scale;
      const drawH = bgImg.height * scale;
      const drawX = (1080 - drawW) / 2;
      const drawY = (1080 - drawH) / 2;
      ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);

      ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
      ctx.fillRect(0, 0, 1080, 1080);
    }

    if (posterLayout === "classic") {
      ctx.strokeStyle = posterTheme.accent;
      ctx.lineWidth = 14;
      ctx.strokeRect(48, 48, 984, 984);
    } else if (posterLayout === "bold-banner") {
      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.fillRect(0, 0, 1080, 235);
      ctx.fillStyle = posterTheme.accent;
      ctx.fillRect(0, 235, 1080, 10);
    } else if (posterLayout === "spotlight") {
      ctx.strokeStyle = posterTheme.accent;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(540, 540, 445, 0, Math.PI * 2);
      ctx.stroke();
    }

    const logoImg = await loadHtmlImage(businessLogo);
    if (logoImg) {
      const logoSize = 84;
      const logoX = 540 - logoSize / 2;
      const logoY = 64;
      ctx.save();
      ctx.beginPath();
      ctx.arc(540, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
      ctx.restore();
    }

    const titleY = logoImg ? 185 : 145;
    const subHeaderY = logoImg ? 228 : 195;
    const badgeY = logoImg ? 262 : 248;

    ctx.fillStyle = posterTheme.text;
    ctx.font = "bold 42px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(business.toUpperCase(), 540, titleY);

    ctx.font = "28px sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(`${category} • ${city}, Maharashtra`, 540, subHeaderY);

    ctx.fillStyle = posterTheme.accent;
    ctx.fillRect(290, badgeY, 500, 58);
    ctx.fillStyle = "#111827";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(posterData.badge.toUpperCase(), 540, badgeY + 38);

    const headlineMaxWidth = posterLayout === "spotlight" ? 660 : 860;
    let headlineFontSize = 64;
    ctx.font = `900 ${headlineFontSize}px sans-serif`;
    while (
      headlineFontSize > 42 &&
      ctx.measureText(posterData.headline).width > headlineMaxWidth * 1.6
    ) {
      headlineFontSize -= 4;
      ctx.font = `900 ${headlineFontSize}px sans-serif`;
    }

    ctx.fillStyle = posterTheme.accent;
    ctx.font = `900 ${headlineFontSize}px sans-serif`;
    const headlineLineHeight = Math.round(headlineFontSize * 1.25);
    const headlineStartY = badgeY + 135;
    const headlineEndY = wrapCanvasText(
      ctx,
      posterData.headline,
      540,
      headlineStartY,
      headlineMaxWidth,
      headlineLineHeight
    );

    ctx.fillStyle = posterTheme.text;
    ctx.font = "34px sans-serif";
    const subtextStartY = Math.max(headlineEndY + 28, 635);
    const subtextMaxWidth = posterLayout === "spotlight" ? 640 : 820;
    wrapCanvasText(ctx, posterData.subtext, 540, subtextStartY, subtextMaxWidth, 46);

    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(140, 815, 800, 145);
    ctx.fillStyle = posterTheme.accent;
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(posterData.cta, 540, 875);

    ctx.fillStyle = posterTheme.text;
    ctx.font = "28px sans-serif";
    ctx.fillText(`${city}   |   ${phone}`, 540, 928);
  }

  async function createPosterFile(): Promise<File | null> {
    const canvas = document.createElement("canvas");
    await drawPosterToCanvas(canvas);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png")
    );
    if (!blob) return null;

    const safeName = `${(business || "Poster").replace(/\s+/g, "_")}_Offer_Poster.png`;
    return new File([blob], safeName, { type: "image/png" });
  }

  async function drawPosterCanvas() {
    const canvas = document.createElement("canvas");
    await drawPosterToCanvas(canvas);

    const link = document.createElement("a");
    link.download = `${business.replace(/\s+/g, "_")}_Offer_Poster.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function downloadPosterPNG() {
    await drawPosterCanvas();
  }

  function buildPosterShareText() {
    return `${posterBadge} (${posterTheme.name})\n${city || ""}${
      phone ? ` | ${phone}` : ""
    }`.trim();
  }

  function shareCaption() {
    return `${posterBadge} — ${posterTheme.name}\n${city || ""}${
      phone ? ` | ${phone}` : ""
    }`.trim();
  }

  function handleShareWhatsAppText() {
    const text = encodeURIComponent(buildPosterShareText());
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  async function handleSharePosterImage() {
    const shareText = buildPosterShareText();
    const file = await createPosterFile();

    try {
      if (file && navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: posterBadge || "Poster",
          text: shareText,
          files: [file],
        });
        return;
      }
    } catch {
      // Fallback
    }

    await downloadPosterPNG();
    handleShareWhatsAppText();
  }

  async function handleCopyForInstagram() {
    const igText = `${shareCaption()}\n#LocalBusiness #Offer #FestiveDeals #${(
      city || "India"
    ).replace(/\s+/g, "")}`;
    try {
      await navigator.clipboard.writeText(igText);
      setCopiedForIg(true);
      setTimeout(() => setCopiedForIg(false), 2500);
    } catch {
      // Ignore clipboard error
    }
    await downloadPosterPNG();
  }

  if (authChecking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <Loader2 size={28} className="animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f3f4f6",
          padding: "20px",
          fontFamily: "sans-serif",
        }}
      >
        <form
          onSubmit={handleAuthSubmit}
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#ffffff",
            padding: "28px",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            display: "grid",
            gap: "12px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "22px" }}>
            LocalGrow AI — {authMode === "login" ? "Login" : "Sign Up"}
          </h2>
          <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
            Apne business workspace aur saved content ke liye login karein.
          </p>

          <input
            type="email"
            required
            placeholder="Email address"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />
          <input
            type="password"
            required
            placeholder="Password (min 6 chars)"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />

          {authMessage && (
            <div
              style={{
                fontSize: "13px",
                color: "#dc2626",
                background: "#fef2f2",
                padding: "8px 10px",
                borderRadius: "8px",
              }}
            >
              {authMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={authLoading}
            style={{
              padding: "11px",
              borderRadius: "8px",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {authLoading
              ? "Please wait..."
              : authMode === "login"
              ? "Login"
              : "Create Account"}
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === "login" ? "signup" : "login");
              setAuthMessage("");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#2563eb",
              fontSize: "13px",
              cursor: "pointer",
              marginTop: "4px",
            }}
          >
            {authMode === "login"
              ? "Naya account banana hai? Sign Up karein"
              : "Pehle se account hai? Login karein"}
          </button>
        </form>
      </div>
    );
  }
