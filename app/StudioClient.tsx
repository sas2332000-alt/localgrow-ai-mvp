"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  ClipboardList,
  Cloud,
  Copy,
  Download,
  FileImage,
  History,
  LayoutDashboard,
  Lightbulb,
  Loader2,
  LogOut,
  Menu,
  MessageSquareText,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Store,
  Trash2,
  TrendingUp,
  WandSparkles,
  X,
  Zap,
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

const serviceOptions = [
  "Reels & Short Video Creation",
  "Festival & Offer Posters",
  "Full Social Media Management",
  "Local WhatsApp & Festive Campaigns",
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

const festivalPresets = [
  {
    id: "gudi-padwa",
    label: "Gudi Padwa / New Year",
    offer: "Gudi Padwa Special Festive Collection & Offer",
    hookMr: "गुढीपाडव्याच्या सणात तुमच्या स्टाईलला द्या नवा लूक! ✨",
    hookEn: "Upgrade your festive look this Gudi Padwa! ✨",
    captionMr: "नव्या वर्षाची सुरुवात खास कलेक्शनसोबत! आजच भेट द्या आणि सणाच्या ऑफर्सचा लाभ घ्या.",
    captionEn: "Start the new season in style! Visit us today for exclusive festive picks and offers.",
  },
  {
    id: "shiv-jayanti",
    label: "Shiv Jayanti",
    offer: "Shiv Jayanti Special Traditional & Festive Range",
    hookMr: "शिवजयंती निमित्त खास पारंपारिक व सणासुदीचे कलेक्शन! 🚩",
    hookEn: "Special festive & traditional picks for Shiv Jayanti! 🚩",
    captionMr: "शिवजयंतीच्या हार्दिक शुभेच्छा! खास कलेक्शन आणि माहितीसाठी आजच संपर्क साधा.",
    captionEn: "Celebrating Shiv Jayanti with fresh arrivals—visit our store or message us today.",
  },
  {
    id: "ganeshotsav",
    label: "Ganeshotsav",
    offer: "Ganeshotsav Festive Dhamaka & Combo Offer",
    hookMr: "गणपती बाप्पाच्या आगमनासाठी खास सणासुदीचा बेत! 🙏",
    hookEn: "Festive ready for Ganeshotsav with special picks! 🙏",
    captionMr: "बाप्पाच्या स्वागतासाठी नवीन कलेक्शन आणि खास ऑफर्स सुरू. लवकर भेट द्या!",
    captionEn: "Fresh festive arrivals and special offers are live—drop by early for the best choices!",
  },
  {
    id: "diwali",
    label: "Diwali",
    offer: "Diwali Grand Festive Sale & Gift Picks",
    hookMr: "दिवाळीच्या सणात घरभर आणि स्टाईलमध्ये उजळण! 🪔",
    hookEn: "Brighten up your celebrations with Diwali specials! 🪔",
    captionMr: "दिवाळीच्या खास ऑफर्स आणि नवीन कलेक्शनसाठी आजच भेट द्या.",
    captionEn: "Shop our Diwali specials and festive range—visit us today for great deals.",
  },
  {
    id: "weekend-sale",
    label: "Weekend Special Offer",
    offer: "Weekend Special Offer — Limited Time Picks",
    hookMr: "या वीकेंडला चुकवू नका — खास मर्यादित ऑफर! 🔥",
    hookEn: "Don't miss this weekend's special offer! 🔥",
    captionMr: "फक्त या वीकेंडपुरते खास पर्याय आणि ऑफर. आजच भेट द्या किंवा मेसेज करा.",
    captionEn: "Special weekend picks and offers available for a limited time—visit or message us today.",
  },
];

export default function StudioClient() {
  const [leadName, setLeadName] = useState("");
  const [leadItem, setLeadItem] = useState("");
  const [followUpStage, setFollowUpStage] = useState<
    "First Reminder" | "Offer Update" | "Final Check-in"
  >("First Reminder");
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const [active, setActive] = useState("Overview");
  const [businessId, setBusinessId] = useState<string | undefined>(undefined);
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

  const [selectedFestivalId, setSelectedFestivalId] = useState<string>(
    festivalPresets[0].id
  );

  const activeFestival =
    festivalPresets.find((item) => item.id === selectedFestivalId) ||
    festivalPresets[0];

  const FREE_GENERATION_LIMIT = 3;
  const UPI_ID = "https://rzp.io/rzp/qR2fxGkG";
  const PRO_PRICE = 299;
  const SUPPORT_WHATSAPP = "7219471213";

  const [usedGenerations, setUsedGenerations] = useState<number>(0);
  const [isProUnlocked, setIsProUnlocked] = useState<boolean>(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);
  const [unlockCodeInput, setUnlockCodeInput] = useState<string>("");
  const [unlockError, setUnlockError] = useState<string>("");

  useEffect(() => {
    try {
      const savedCount = Number(
        localStorage.getItem("localgrow_used_gens") || "0"
      );
      const savedPro = localStorage.getItem("localgrow_is_pro") === "true";
      if (!Number.isNaN(savedCount)) setUsedGenerations(savedCount);
      setIsProUnlocked(savedPro);
    } catch {
      // ignore storage errors
    }
  }, []);

  const [reviewInput, setReviewInput] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("localgrow_review_input");
      if (saved) {
        setReviewInput(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      if (reviewInput.trim()) {
        localStorage.setItem("localgrow_review_input", reviewInput);
      } else {
        localStorage.removeItem("localgrow_review_input");
      }
    } catch {
      // ignore storage errors
    }
  }, [reviewInput]);

  const [customerRating, setCustomerRating] = useState<number>(5);
  const [customerReviewText, setCustomerReviewText] = useState("");
  const [replyLanguage, setReplyLanguage] = useState<
    "Hinglish" | "Marathi" | "English"
  >("Hinglish");
  const [generatedReply, setGeneratedReply] = useState("");
  const [qrCopied, setQrCopied] = useState(false);
  const [replyCopied, setReplyCopied] = useState(false);

  const rawReview = reviewInput.trim();
  const googleReviewUrl = !rawReview
    ? ""
    : rawReview.startsWith("http://") || rawReview.startsWith("https://")
      ? rawReview
      : `https://search.google.com/local/writereview?placeid=${encodeURIComponent(rawReview)}`;

  const helperReviewPageUrl = googleReviewUrl
    ? `${typeof window !== "undefined" ? window.location.origin : "https://localgrowai.in"}/review?shop=${encodeURIComponent(business || "Our Business")}&city=${encodeURIComponent(city || "")}&url=${encodeURIComponent(googleReviewUrl)}`
    : "";

  const googleReviewQrUrl = helperReviewPageUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(helperReviewPageUrl)}`
    : "";

  const canRunGeneration = () => {
    if (isProUnlocked) return true;
    if (usedGenerations < FREE_GENERATION_LIMIT) return true;
    setShowUpgradeModal(true);
    return false;
  };

  const recordGenerationUse = () => {
    if (isProUnlocked) return;
    const nextCount = usedGenerations + 1;
    setUsedGenerations(nextCount);
    try {
      localStorage.setItem("localgrow_used_gens", String(nextCount));
    } catch {
      // ignore storage errors
    }
  };

  const handleGenerateReviewReply = () => {
    if (!canRunGeneration()) return;

    const shopName = business || "LocalGrow AI";
    const areaText = city ? ` (${city})` : "";
    const cleanReview = customerReviewText.trim();

    let draft = "";
    if (replyLanguage === "Marathi") {
      draft =
        customerRating >= 4
          ? `नमस्कार! ${shopName}${areaText} ला ${customerRating} स्टार रेटिंग आणि छान अभिप्राय दिल्याबद्दल खूप खूप धन्यवाद. ${cleanReview ? `"${cleanReview}" या शब्दांबद्दल मनःपूर्वक आभार. ` : ""}पुन्हा नक्की भेट द्या!`
          : `नमस्कार! ${shopName}${areaText} ला ${customerRating} स्टार रेटिंग दिल्याबद्दल धन्यवाद. तुमच्या अनुभवाबद्दल आम्ही दिलगीर आहोत आणि आम्ही नक्की सुधारणा करू. कृपया आम्हाला संपर्क करा जेणेकरून आम्ही तुमचा अनुभव सुधारू शकू.`;
    } else if (replyLanguage === "English") {
      draft =
        customerRating >= 4
          ? `Thank you for the ${customerRating}-star rating for ${shopName}${areaText}! ${cleanReview ? `We appreciate your feedback: "${cleanReview}". ` : ""}We look forward to serving you again soon.`
          : `Thank you for sharing your ${customerRating}-star feedback for ${shopName}${areaText}. We're sorry your experience fell short and are working to improve. Please reach out to us so we can make it right.`;
    } else {
      draft =
        customerRating >= 4
          ? `Namaste! ${shopName}${areaText} ko ${customerRating}-star rating aur pyare feedback ke liye bahut-bahut dhanyawad. ${cleanReview ? `Aapke review ("${cleanReview}") se humein bahut motivation mila. ` : ""}Aage bhi aise hi seva ka mauka dein!`
          : `Namaste! ${shopName}${areaText} par ${customerRating}-star feedback dene ke liye dhanyawad. Aapko jo kami mehsoos hui uske liye khed hai, hum zaroor sudhar karenge. Kripya humein sampark karein taaki hum aapka anubhav behtar bana sakein.`;
    }

    setGeneratedReply(draft);
    if (typeof recordGenerationUse === "function") {
      recordGenerationUse();
    }
  };

  const handleShareReviewQr = async () => {
    if (!helperReviewPageUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${business || "Our Business"} - Google Review`,
          text: `Apna review aur rating yahan share karein:`,
          url: googleReviewUrl,
        });
        return;
      } catch {
        // Share cancel hone par copy fallback chalega
      }
    }
    await navigator.clipboard.writeText(googleReviewUrl);
    setQrCopied(true);
    setTimeout(() => setQrCopied(false), 2000);
  };

  const handleUnlockPro = async () => {
    const cleanCode = unlockCodeInput.trim().toUpperCase();
    if (!cleanCode) {
      setUnlockError("Kripya apna Pro code daalein.");
      return;
    }

    try {
      setUnlockError("");
      const res = await fetch("/api/unlock-pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: cleanCode }),
      });
      const data = await res.json();

      if (!res.ok || !data?.valid) {
        setUnlockError(
          data?.message || "Galat ya pehle se use kiya hua code hai."
        );
        return;
      }

      setIsProUnlocked(true);
      setShowUpgradeModal(false);
      setUnlockError("");
      try {
        localStorage.setItem("localgrow_is_pro", "true");
      } catch {
        // ignore storage errors
      }
    } catch {
      setUnlockError("Code verify karne mein dikkat aayi. Dobara try karein.");
    }
  };

  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
    business || "LocalGrow AI"
  )}&am=${PRO_PRICE}&cu=INR&tn=${encodeURIComponent("LocalGrow AI Pro Monthly")}`;

  const upiQrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiIntentUrl
  )}`;

  const [output, setOutput] = useState<{
    hook: string;
    script: string;
    caption: string;
    hashtags: string;
  } | null>(null);

  const [posterBadge, setPosterBadge] = useState("SPECIAL OFFER");
  const [posterOffer, setPosterOffer] = useState(
    "Flat 20% Off on New Collection"
  );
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

  const [savedItems, setSavedItems] = useState<SavedGeneration[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<string>("all");
  const [copiedItemId, setCopiedItemId] = useState<string | null>(null);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquiryService, setEnquiryService] = useState(serviceOptions[0]);
  const [enquiryNotes, setEnquiryNotes] = useState("");
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const [reelPhotos, setReelPhotos] = useState<string[]>([]);
  const [reelVideoUrl, setReelVideoUrl] = useState<string>("");
  const [reelVideoBuilding, setReelVideoBuilding] = useState<boolean>(false);
  const [reelVideoProgress, setReelVideoProgress] = useState<string>("");
  const [aiVideoUrl, setAiVideoUrl] = useState<string>("");
const [aiVideoLoading, setAiVideoLoading] = useState<boolean>(false);
const [aiVideoError, setAiVideoError] = useState<string>("");

  function openEnquiryModal() {
    setEnquiryName(user?.email?.split("@")[0] || "");
    setEnquiryPhone(phone === "+91 98765 43210" ? "" : phone);
    setEnquirySubmitted(false);
    setEnquiryOpen(true);
  }

  const buildFollowUpMessage = () => {
    const customer =
      leadName.trim() || (language === "Marathi" ? "मित्र" : "there");
    const item =
      leadItem.trim() ||
      (language === "Marathi"
        ? "तुम्ही विचारलेली माहिती"
        : "the item you enquired about");
    const shop = business || "our store";
    const loc = city ? ` (${city})` : "";
    const contact = phone ? `\n📞 ${phone}` : "";

    if (language === "Marathi") {
      if (followUpStage === "Offer Update") {
        return `नमस्कार ${customer} 🙏\n*${shop}${loc}* कडून खास अपडेट — *${item}* साठी आजच खास ऑफर / नवीन पर्याय उपलब्ध आहेत.\n\nतुम्हाला आवडल्यास आज भेट द्या किंवा या मेसेजला रिप्लाय करा.${contact}`;
      }
      if (followUpStage === "Final Check-in") {
        return `नमस्कार ${customer} 🙏\n*${shop}${loc}* मधून एक शेवटची विचारपूस — *${item}* बाबत काही प्रश्न किंवा मदत हवी असल्यास नक्की कळवा. आम्ही नेहमी सेवेत आहोत!${contact}`;
      }
      return `नमस्कार ${customer} 🙏\n*${shop}${loc}* मधून बोलत आहोत. तुम्ही *${item}* बद्दल विचारणा केली होती—तुम्हाला काही अधिक माहिती किंवा पर्याय पाहायचे असतील तर नक्की कळवा.${contact}`;
    }

    if (followUpStage === "Offer Update") {
      return `Hi ${customer} 🙏\nQuick update from *${shop}${loc}* — we have a special offer / fresh options ready for *${item}*.\n\nFeel free to drop by or reply here if you'd like to check it out.${contact}`;
    }
    if (followUpStage === "Final Check-in") {
      return `Hi ${customer} 🙏\nJust a quick final check-in from *${shop}${loc}* regarding *${item}*. Let us know if you have any questions or need help—happy to assist anytime!${contact}`;
    }
    return `Hi ${customer} 🙏\nFollowing up from *${shop}${loc}* regarding *${item}*. Let me know if you'd like more details, pricing, or options!${contact}`;
  };

  async function handleEnquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnquirySubmitting(true);

    const cleanName = enquiryName.trim() || business || "Shop Owner";
    const cleanPhone = enquiryPhone.trim() || "Not provided";
    const cleanNotes =
      enquiryNotes.trim() || "Interested in growing local business";

    try {
      await supabase.from("service_enquiries").insert({
        user_id: user?.id,
        business_id: businessId,
        contact_name: cleanName,
        phone: cleanPhone,
        business_name: business,
        city,
        service_type: enquiryService,
        notes: cleanNotes,
      });
    } catch {
      // Optional table
    }

    const summaryText =
      `Hello LocalGrow AI Team! New Marketing Enquiry:\n` +
      `• Name: ${cleanName}\n` +
      `• Business: ${business} (${category}, ${city})\n` +
      `• Phone: ${cleanPhone}\n` +
      `• Service: ${enquiryService}\n` +
      `• Notes: ${cleanNotes}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(summaryText)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setEnquirySubmitting(false);
    setEnquirySubmitted(true);
  }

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

  function handleReelPhotosUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []).slice(0, 5);
    if (!files.length) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(typeof reader.result === "string" ? reader.result : "");
            reader.onerror = () => resolve("");
            reader.readAsDataURL(file);
          })
      )
    ).then((loaded) => {
      const valid = loaded.filter(Boolean);
      if (valid.length) setReelPhotos(valid);
    });
  }

  async function handleGenerate15SecReelVideo() {
    if (!output || reelVideoBuilding) return;
    setReelVideoBuilding(true);
    setReelVideoProgress("Preparing 15s vertical reel...");

    try {
      const width = 720;
      const height = 1280;
      const totalSeconds = 15;
      const fps = 30;
      const totalFrames = totalSeconds * fps;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      if (typeof MediaRecorder === "undefined") {
        throw new Error("MediaRecorder is not supported in this browser.");
      }

      const stream = canvas.captureStream(fps);
      const mimeCandidates = [
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm",
        "video/mp4",
      ];
      const mimeType =
        mimeCandidates.find((type) => MediaRecorder.isTypeSupported(type)) ||
        "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      const loadedImgs = await Promise.all(
        reelPhotos.map((src) => loadHtmlImage(src).catch(() => null))
      );
      const validImgs = loadedImgs.filter(
        (img): img is HTMLImageElement => img !== null
      );

      const scriptParts = output.script
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(
          (line) =>
            line.length > 0 &&
            !/^🎬\s*रील स्क्रिप्ट/i.test(line) &&
            !/^🎬\s*Reel Script/i.test(line)
        );

      const scene1Text = output.hook || topic || business;
      const scene2Text =
        scriptParts.slice(1, 3).join(" ") ||
        output.caption ||
        `${business} (${city}) — ${topic}`;
      const scene3Text = `${business.toUpperCase()} • ${city}\n${phone || "Visit Store Today"}`;

      const scenes = [
        { label: "HOOK (0–5s)", text: scene1Text, accent: "#facc15" },
        { label: "OFFER & DETAILS (5–10s)", text: scene2Text, accent: "#38bdf8" },
        { label: "VISIT TODAY (10–15s)", text: scene3Text, accent: "#4ade80" },
      ];

      const stopPromise = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          const finalMime = recorder.mimeType || mimeType || "video/webm";
          resolve(new Blob(chunks, { type: finalMime }));
        };
        recorder.onerror = () => reject(new Error("Recording failed"));
      });

      recorder.start(250);

      for (let frame = 0; frame < totalFrames; frame++) {
        const elapsedSec = frame / fps;
        const sceneIdx = Math.min(2, Math.floor(elapsedSec / 5));
        const scene = scenes[sceneIdx];

        if (frame % fps === 0) {
          setReelVideoProgress(
            `Rendering ${Math.min(15, Math.floor(elapsedSec) + 1)}s / 15s...`
          );
        }

        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#0f172a");
        bgGrad.addColorStop(0.5, "#1e293b");
        bgGrad.addColorStop(1, "#090d16");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        if (validImgs.length > 0) {
          const img = validImgs[sceneIdx % validImgs.length];
          const scale = Math.max(width / img.width, height / img.height);
          const drawW = img.width * scale;
          const drawH = img.height * scale;
          const drawX = (width - drawW) / 2;
          const drawY = (height - drawH) / 2;
          ctx.drawImage(img, drawX, drawY, drawW, drawH);

          ctx.fillStyle = "rgba(9, 13, 22, 0.58)";
          ctx.fillRect(0, 0, width, height);
        }

        const progressRatio = (frame + 1) / totalFrames;
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fillRect(36, 36, width - 72, 8);
        ctx.fillStyle = scene.accent;
        ctx.fillRect(36, 36, (width - 72) * progressRatio, 8);

        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(36, 68, width - 72, 54);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 22px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(business.toUpperCase(), 54, 102);

        ctx.fillStyle = scene.accent;
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(scene.label, width - 54, 102);

        ctx.fillStyle = "rgba(9, 13, 22, 0.88)";
        ctx.fillRect(36, 780, width - 72, 390);
        ctx.strokeStyle = scene.accent;
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 780, width - 72, 390);

        ctx.fillStyle = scene.accent;
        ctx.font = "bold 24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${category} • ${city}`, width / 2, 830);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 36px sans-serif";
        wrapCanvasText(
          ctx,
          scene.text.slice(0, 220),
          width / 2,
          895,
          width - 120,
          48
        );

        await new Promise((r) => setTimeout(r, 1000 / fps));
      }

      recorder.stop();
      const videoBlob = await stopPromise;
      const url = URL.createObjectURL(videoBlob);
      setReelVideoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setReelVideoProgress("15s Reel ready to download!");
    } catch (err: unknown) {
      setReelVideoProgress(
        err instanceof Error ? err.message : "Could not build video."
      );
    } finally {
      setReelVideoBuilding(false);
    }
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

    async function handleGenerateRealisticAiVideo() {
  if (!output || aiVideoLoading) return;
  setAiVideoLoading(true);
  setAiVideoError("");

  try {
    const visualPrompt =
      `Realistic vertical 9:16 short reel video for ${business} (${category}) in ${city}. ` +
      `Scene: ${output.hook}. Story context: ${topic}. ` +
      `Authentic Indian shop/lifestyle characters, natural lighting, cinematic camera movement, upbeat background music vibe.`;

    const res = await fetch("/api/generate-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: visualPrompt }),
    });

    const data = await res.json();
    if (!res.ok || !data?.videoUrl) {
      throw new Error(data?.error || "Failed to generate realistic AI video");
    }

    {aiVideoUrl && (
  <video
    key={aiVideoUrl}
    src={aiVideoUrl}
    controls
    style={{
      width: "100%",
      maxWidth: "280px",
      borderRadius: "12px",
      border: "1px solid #d1d5db",
    }}
  />
)}

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function fetchSavedHistory(bizId: string) {
    setHistoryLoading(true);
    try {
      const { data, error } = await supabase
        .from("content_generations")
        .select("*")
        .eq("business_id", bizId)
        .order("created_at", { ascending: false })
        .limit(50);

      if (!error && Array.isArray(data)) {
        setSavedItems(data as SavedGeneration[]);
        setContentCount(data.length);
      }
    } catch {
      // Ignore fetch error
    } finally {
      setHistoryLoading(false);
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
        setBusiness(biz.name || "My Shop");
        setCategory(biz.category || "Clothing & Fashion");
        setCity(biz.city || "Gargoti");
        if (biz.goal) setGoal(biz.goal);

        await fetchSavedHistory(biz.id);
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
    setBusinessId(undefined);
    setContentCount(0);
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
          .update({ name: business, category, city, goal, phone })
          .eq("id", businessId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("businesses")
          .insert({
            owner_id: user.id,
            name: business,
            category,
            city,
            goal,
            phone,
          })
          .select()
          .single();
        if (error) throw error;
        if (data) setBusinessId(data.id);
      }
      localStorage.setItem("localgrow_phone", phone);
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
    await fetchSavedHistory(bizId);
  }

  async function handleDeleteHistoryItem(id: string) {
    try {
      await supabase.from("content_generations").delete().eq("id", id);
      setSavedItems((prev) => prev.filter((item) => item.id !== id));
      setContentCount((c) => Math.max(0, c - 1));
    } catch {
      alert("Could not delete item.");
    }
  }

  function formatHistoryText(item: SavedGeneration): string {
    const r = item.result || {};
    if (item.content_type === "reel_and_caption") {
      return [r.hook, r.script, r.caption, r.hashtags]
        .filter(
          (x): x is string => typeof x === "string" && x.trim().length > 0
        )
        .join("\n\n");
    }
    if (item.content_type === "offer_poster") {
      return [r.badge, r.headline, r.subtext, r.cta]
        .filter(
          (x): x is string => typeof x === "string" && x.trim().length > 0
        )
        .join("\n\n");
    }
    if (item.content_type === "30_day_plan") {
      return typeof r.plan === "string" ? r.plan : "";
    }
    return JSON.stringify(r, null, 2);
  }

  function handleReuseHistoryItem(item: SavedGeneration) {
    const r = item.result || {};
    if (item.content_type === "reel_and_caption") {
      setOutput({
        hook: String(r.hook || ""),
        script: String(r.script || ""),
        caption: String(r.caption || ""),
        hashtags: String(r.hashtags || ""),
      });
      setTopic(item.prompt_summary || topic);
      setActive("AI Content Studio");
      return;
    }
    if (item.content_type === "offer_poster") {
      setPosterData({
        badge: String(r.badge || "SPECIAL OFFER"),
        headline: String(r.headline || "SPECIAL OFFER"),
        subtext: String(r.subtext || ""),
        cta: String(r.cta || "Visit Store Today"),
      });
      setPosterBadge(String(r.badge || "SPECIAL OFFER"));
      setPosterOffer(item.prompt_summary || "");
      setActive("Poster Studio");
      return;
    }
    if (item.content_type === "30_day_plan") {
      setMarketingPlan(String(r.plan || ""));
      setActive("Marketing Planner");
    }
  }

  async function handleGenerateContent() {
    if (!canRunGeneration()) return;
    setLoading(true);
    setErrorMsg("");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const shop = business.trim() || "आमचे शॉप";
    const loc = city.trim() || "गारगोटी";
    const itemTopic = topic.trim() || "नवीन कलेक्शन आणि खास ऑफर";

    function handleReelPhotosUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []).slice(0, 5);
    if (!files.length) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(typeof reader.result === "string" ? reader.result : "");
            reader.onerror = () => resolve("");
            reader.readAsDataURL(file);
          })
      )
    ).then((loaded) => {
      const valid = loaded.filter(Boolean);
      if (valid.length) setReelPhotos(valid);
    });
  }

  async function handleGenerate15SecReelVideo() {
    if (!output || reelVideoBuilding) return;
    setReelVideoBuilding(true);
    setReelVideoProgress("Preparing 15s vertical reel...");

    try {
      const width = 720;
      const height = 1280;
      const totalSeconds = 15;
      const fps = 30;
      const totalFrames = totalSeconds * fps;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      if (typeof MediaRecorder === "undefined") {
        throw new Error("MediaRecorder is not supported in this browser.");
      }

      const stream = canvas.captureStream(fps);
      const mimeCandidates = [
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm",
        "video/mp4",
      ];
      const mimeType =
        mimeCandidates.find((type) => MediaRecorder.isTypeSupported(type)) ||
        "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      const loadedImgs = await Promise.all(
        reelPhotos.map((src) => loadHtmlImage(src).catch(() => null))
      );
      const validImgs = loadedImgs.filter(
        (img): img is HTMLImageElement => img !== null
      );

      const scriptParts = output.script
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(
          (line) =>
            line.length > 0 &&
            !/^🎬\s*रील स्क्रिप्ट/i.test(line) &&
            !/^🎬\s*Reel Script/i.test(line)
        );

      const scene1Text = output.hook || topic || business;
      const scene2Text =
        scriptParts.slice(1, 3).join(" ") ||
        output.caption ||
        `${business} (${city}) — ${topic}`;
      const scene3Text = `${business.toUpperCase()} • ${city}\n${phone || "Visit Store Today"}`;

      const scenes = [
        { label: "HOOK (0–5s)", text: scene1Text, accent: "#facc15" },
        { label: "OFFER & DETAILS (5–10s)", text: scene2Text, accent: "#38bdf8" },
        { label: "VISIT TODAY (10–15s)", text: scene3Text, accent: "#4ade80" },
      ];

      const stopPromise = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          const finalMime = recorder.mimeType || mimeType || "video/webm";
          resolve(new Blob(chunks, { type: finalMime }));
        };
        recorder.onerror = () => reject(new Error("Recording failed"));
      });

      recorder.start(250);

      for (let frame = 0; frame < totalFrames; frame++) {
        const elapsedSec = frame / fps;
        const sceneIdx = Math.min(2, Math.floor(elapsedSec / 5));
        const scene = scenes[sceneIdx];

        if (frame % fps === 0) {
          setReelVideoProgress(
            `Rendering ${Math.min(15, Math.floor(elapsedSec) + 1)}s / 15s...`
          );
        }

        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#0f172a");
        bgGrad.addColorStop(0.5, "#1e293b");
        bgGrad.addColorStop(1, "#090d16");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        if (validImgs.length > 0) {
          const img = validImgs[sceneIdx % validImgs.length];
          const scale = Math.max(width / img.width, height / img.height);
          const drawW = img.width * scale;
          const drawH = img.height * scale;
          const drawX = (width - drawW) / 2;
          const drawY = (height - drawH) / 2;
          ctx.drawImage(img, drawX, drawY, drawW, drawH);

          ctx.fillStyle = "rgba(9, 13, 22, 0.58)";
          ctx.fillRect(0, 0, width, height);
        }

        // Top progress bar (15s timeline)
        const progressRatio = (frame + 1) / totalFrames;
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fillRect(36, 36, width - 72, 8);
        ctx.fillStyle = scene.accent;
        ctx.fillRect(36, 36, (width - 72) * progressRatio, 8);

        // Business & Scene Pill
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(36, 68, width - 72, 54);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 22px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(business.toUpperCase(), 54, 102);

        ctx.fillStyle = scene.accent;
        ctx.font = "bold 20px sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(scene.label, width - 54, 102);

        // Lower Caption Card
        ctx.fillStyle = "rgba(9, 13, 22, 0.88)";
        ctx.fillRect(36, 780, width - 72, 390);
        ctx.strokeStyle = scene.accent;
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 780, width - 72, 390);

        ctx.fillStyle = scene.accent;
        ctx.font = "bold 24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${category} • ${city}`, width / 2, 830);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 36px sans-serif";
        wrapCanvasText(
          ctx,
          scene.text.slice(0, 220),
          width / 2,
          895,
          width - 120,
          48
        );

        await new Promise((r) => setTimeout(r, 1000 / fps));
      }

      recorder.stop();
      const videoBlob = await stopPromise;
      const url = URL.createObjectURL(videoBlob);
      setReelVideoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setReelVideoProgress("15s Reel ready to download!");
    } catch (err: unknown) {
      setReelVideoProgress(
        err instanceof Error ? err.message : "Could not build video."
      );
    } finally {
      setReelVideoBuilding(false);
    }
  }

    function extractTextFromUnknown(val: unknown): string {
      if (!val) return "";
      if (typeof val === "string") return val.trim();
      if (Array.isArray(val)) {
        return val
          .map((item) => extractTextFromUnknown(item))
          .filter(Boolean)
          .join("\n\n");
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

    function tryParseJsonFromText(raw: string): Record<string, unknown> {
      const trimmed = raw.trim();
      if (!trimmed) return {};
      const cleaned = trimmed
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      try {
        const parsed = JSON.parse(cleaned);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return parsed as Record<string, unknown>;
        }
      } catch {
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) {
          try {
            const inner = JSON.parse(match[0]);
            if (
              inner &&
              typeof inner === "object" &&
              !Array.isArray(inner)
            ) {
              return inner as Record<string, unknown>;
            }
          } catch {
            return {};
          }
        }
      }
      return {};
    }

    function buildSmartReelPack(apiObj: Record<string, unknown>) {
      const rawTextBlob =
        typeof apiObj?.text === "string"
          ? apiObj.text
          : typeof apiObj?.content === "string"
            ? apiObj.content
            : typeof apiObj?.output === "string"
              ? apiObj.output
              : typeof apiObj?.response === "string"
                ? apiObj.response
                : "";

      const parsedEmbedded = tryParseJsonFromText(rawTextBlob);
      const merged = { ...parsedEmbedded, ...apiObj };

      const candidateHook = String(
        merged?.hook ||
          merged?.reel_hook ||
          merged?.reelHook ||
          merged?.title ||
          ""
      ).trim();

      let candidateScript = extractTextFromUnknown(
        merged?.script ??
          merged?.reelScript ??
          merged?.reel_script ??
          merged?.voiceover ??
          merged?.body ??
          ""
      );

      if (!candidateScript && rawTextBlob && !rawTextBlob.trim().startsWith("{")) {
        candidateScript = rawTextBlob.trim();
      }

      const candidateCaption = String(merged?.caption || "").trim();
      const candidateHashtags = String(merged?.hashtags || "").trim();

      const cleanShopTag = shop.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, "");
      const cleanLocTag = loc.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, "");

      if (language === "Marathi") {
        const angleIndex = Math.floor(Math.random() * 3);
        const detailLines = [
          `${shop} (${loc}) मध्ये "${itemTopic}" वर आज खास संधी — थेट दुकानात येऊन खात्री करा आणि निवडक पर्याय पहा.`,
          `${loc} मधील ग्राहकांसाठी ${shop} कडून "${itemTopic}" साठी मर्यादित कालावधीचा खास फायदा — आजच भेट द्या.`,
          `${tone} अंदाजात ${shop} (${loc}) घेऊन आले आहे "${itemTopic}" — गुणवत्ता, योग्य दर आणि थेट मार्गदर्शन एकाच ठिकाणी.`,
        ];
        const hooks = [
          candidateHook ||
            `${loc} मध्ये "${itemTopic}" शोधताय? मग ही खास माहिती चुकवू नका!`,
          `${shop} (${loc}) कडून "${itemTopic}" साठी आजची खास अपडेट — शेवटपर्यंत नक्की पाहा.`,
          `${itemTopic} बाबत ${loc} मधील खरे ग्राहक काय निवडतात? ${shop} ची ही झलक पाहा.`,
        ];
        const detailLine = detailLines[angleIndex];
        const hook = hooks[angleIndex];
        return {
          hook,
          script:
            candidateScript ||
            `🎬 रील स्क्रिप्ट (${shop} — ${loc})\n\n` +
              `१. हुक (०–३ सेकंद):\n"${loc} मध्ये असाल आणि "${itemTopic}" बद्दल खास माहिती हवी असेल, तर हा व्हिडिओ अजिबात स्किप करू नका!"\n\n` +
              `२. मुख्य माहिती (३–१५ सेकंद):\n"${detailLine}"\n\n` +
              `३. कॉल टू ॲक्शन (१५–२० सेकंद):\n"आजच ${shop}, ${loc} येथे भेट द्या किंवा अधिक माहितीसाठी लगेच मेसेज करा!"`,
          caption:
            candidateCaption ||
            `${itemTopic} — ${shop} (${loc}) येथे खास संधी! आजच भेट द्या आणि अनुभव घ्या.`,
          hashtags:
            candidateHashtags ||
            `#${cleanShopTag || "LocalBusiness"} #${cleanLocTag || "Offers"} #ShopLocal`,
        };
      }

      if (language === "Hindi") {
        return {
          hook:
            candidateHook ||
            `${loc} वालों के लिए खास अपडेट! "${itemTopic}" के लिए ${shop} ज़रूर देखें — वीडियो पूरा देखें!`,
          script:
            candidateScript ||
            `🎬 रील स्क्रिप्ट (${shop} — ${loc})\n\n` +
              `1. हुक (0–3 सेकंड):\n"${loc} में हैं और "${itemTopic}" से जुड़ी खास चीज़ देखनी है? यह रील मिस मत कीजिए!"\n\n` +
              `2. मुख्य बात (3–15 सेकंड):\n"${shop} (${loc}) में "${itemTopic}" शानदार क्वालिटी और ${tone.toLowerCase()} अंदाज़ में उपलब्ध है, परिवार या दोस्तों के साथ आने के लिए बढ़िया विकल्प."\n\n` +
              `3. कॉल टू एक्शन (15–20 सेकंड):\n"आज ही ${shop}, ${loc} आएं या मैसेज करके जानकारी लें!"`,
          caption:
            candidateCaption ||
            `${itemTopic} — ${shop}, ${loc} में खास मौका! आज ही विज़िट करें।`,
          hashtags:
            candidateHashtags ||
            `#${cleanShopTag} #${cleanLocTag} #हिंदीरील्स #लोकलशॉप #नयाकलेक्शन #ऑफर`,
        };
      }

      return {
        hook:
          candidateHook ||
          `In ${loc} looking for "${itemTopic}"? Check out ${shop} before you miss it!`,
        script:
          candidateScript ||
          `🎬 Reel Script (${shop} — ${loc})\n\n` +
            `1. Hook (0–3 sec):\n"In ${loc} and looking for "${itemTopic}"? Watch this quick reel first!"\n\n` +
            `2. Main Value (3–15 sec):\n"At ${shop} in ${loc}, we bring you "${itemTopic}" with great quality and a ${tone.toLowerCase()} local experience."\n\n` +
            `3. Call to Action (15–20 sec):\n"Visit ${shop} in ${loc} today or DM us for details!"`,
        caption:
          candidateCaption ||
          `${itemTopic} at ${shop}, ${loc}. Visit us today!`,
        hashtags:
          candidateHashtags ||
          `#${cleanShopTag} #${cleanLocTag} #ReelsScript #LocalBusiness #NewArrivals`,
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
          prompt: `Write a natural, engaging short Instagram/WhatsApp reel script in ${language} (${tone} tone) for ${shop} (${category}) in ${loc} about: ${itemTopic}. Return valid JSON with keys hook, script, caption, hashtags.`,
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
        (typeof data.result === "object" && data.result
          ? (data.result as Record<string, unknown>)
          : typeof data.data === "object" && data.data
            ? (data.data as Record<string, unknown>)
            : data) || {};

      const pack = buildSmartReelPack(r);
      setOutput(pack);
      setContentCount((c) => c + 1);
      recordGenerationUse();

      try {
        await saveGenerationToDB("reel_and_caption", itemTopic, pack);
      } catch {
        // Ignore cloud save failure
      }
    } catch {
      const pack = buildSmartReelPack({});
      setOutput(pack);
      setContentCount((c) => c + 1);
      recordGenerationUse();
      try {
        await saveGenerationToDB("reel_and_caption", itemTopic, pack);
      } catch {
        // Ignore
      }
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

      const finalPlan = generatedPlan || getFallback30DayPlan();
      setMarketingPlan(finalPlan);
      setContentCount((c) => c + 1);
      await saveGenerationToDB("30_day_plan", goal, { plan: finalPlan });
    } catch {
      const fallbackPlan = getFallback30DayPlan();
      setMarketingPlan(fallbackPlan);
      try {
        await saveGenerationToDB("30_day_plan", goal, { plan: fallbackPlan });
      } catch {
        // Ignore
      }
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
      if (!res.ok)
        throw new Error(data.error || "Failed to generate poster text");

      const fb = getLocalizedFallback();
      const r = data.result || {};
      const finalPoster = {
        badge: r.badge || fb.badge,
        headline: r.headline || fb.headline,
        subtext: r.subtext || fb.subtext,
        cta: r.cta || fb.cta,
      };
      setPosterData(finalPoster);
      setContentCount((c) => c + 1);
      await saveGenerationToDB(
        "offer_poster",
        offerRaw || finalPoster.headline,
        finalPoster
      );
    } catch {
      const fb = getLocalizedFallback();
      setPosterData(fb);
      try {
        await saveGenerationToDB("offer_poster", offerRaw || fb.headline, fb);
      } catch {
        // Ignore
      }
    } finally {
      clearTimeout(timeoutId);
      setPosterLoading(false);
    }
  }

  function loadHtmlImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      if (!src) {
        reject(new Error("Empty image source"));
        return;
      }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image load failed"));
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

    const activeBgSrc =
      customBgImage || occasionBackgrounds[selectedOccasionId] || "";
    let hasBgImage = false;

    if (activeBgSrc) {
      try {
        const bgImg = await loadHtmlImage(activeBgSrc);
        const scale = Math.max(1080 / bgImg.width, 1080 / bgImg.height);
        const drawW = bgImg.width * scale;
        const drawH = bgImg.height * scale;
        const drawX = (1080 - drawW) / 2;
        const drawY = (1080 - drawH) / 2;
        ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);
        hasBgImage = true;
      } catch {
        hasBgImage = false;
      }
    }

    // Jab background photo ho: photo clear dikhegi aur text neeche dark banner mein aayega
    if (hasBgImage) {
      const bannerTop = 665;
      const bannerGrad = ctx.createLinearGradient(0, bannerTop - 60, 0, 1080);
      bannerGrad.addColorStop(0, "rgba(10, 15, 28, 0)");
      bannerGrad.addColorStop(0.22, "rgba(10, 15, 28, 0.88)");
      bannerGrad.addColorStop(1, "rgba(10, 15, 28, 0.96)");
      ctx.fillStyle = bannerGrad;
      ctx.fillRect(0, bannerTop - 60, 1080, 1080 - (bannerTop - 60));

      // Top-left logo (agar upload kiya hai)
      if (businessLogo) {
        try {
          const logoImg = await loadHtmlImage(businessLogo);
          ctx.save();
          ctx.beginPath();
          ctx.arc(88, 88, 46, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(logoImg, 42, 42, 92, 92);
          ctx.restore();
        } catch {
          // Ignore logo error
        }
      }

      // Top-right badge pill
      ctx.fillStyle = posterTheme.accent;
      ctx.fillRect(680, 48, 352, 48);
      ctx.fillStyle = "#111827";
      ctx.font = "bold 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(posterData.badge.toUpperCase(), 856, 80);

      // Bottom Banner Content
      ctx.textAlign = "center";
      ctx.fillStyle = posterTheme.accent;
      ctx.font = "900 48px sans-serif";
      const endHeadlineY = wrapCanvasText(
        ctx,
        posterData.headline,
        540,
        740,
        940,
        56
      );

      ctx.fillStyle = "#f8fafc";
      ctx.font = "28px sans-serif";
      wrapCanvasText(
        ctx,
        posterData.subtext,
        540,
        endHeadlineY + 42,
        920,
        36
      );

      // Bottom divider + Shop Name, CTA & Phone
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(80, 955);
      ctx.lineTo(1000, 955);
      ctx.stroke();

      ctx.fillStyle = posterTheme.accent;
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(
        `${business.toUpperCase()}  •  ${posterData.cta}`,
        540,
        1002
      );

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "24px sans-serif";
      ctx.fillText(`${city}  •  ${phone}`, 540, 1040);
      return;
    }

    // Default layout (jab background photo na ho)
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

    let hasLogo = false;
    if (businessLogo) {
      try {
        const logoImg = await loadHtmlImage(businessLogo);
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
        hasLogo = true;
      } catch {
        hasLogo = false;
      }
    }

    const titleY = hasLogo ? 185 : 145;
    const subHeaderY = hasLogo ? 228 : 195;
    const badgeY = hasLogo ? 262 : 248;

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
    wrapCanvasText(
      ctx,
      posterData.subtext,
      540,
      subtextStartY,
      subtextMaxWidth,
      46
    );

    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(140, 815, 800, 145);
    ctx.fillStyle = posterTheme.accent;
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(posterData.cta, 540, 875);

    ctx.fillStyle = posterTheme.text;
    ctx.font = "28px sans-serif";
    ctx.fillText(`${city}   •   ${phone}`, 540, 928);
  }

  async function createPosterFile(): Promise<File> {
    const canvas = document.createElement("canvas");
    await drawPosterToCanvas(canvas);

    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => {
        if (b) {
          resolve(b);
        } else {
          reject(new Error("Canvas toBlob failed"));
        }
      }, "image/png")
    );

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
    return `${posterData.badge} (${posterTheme.name})\n${posterData.headline}\n${city || ""}${
      phone ? ` • ${phone}` : ""
    }`.trim();
  }

  function shareCaption() {
    return `${posterData.badge} — ${posterTheme.name}\n${posterData.headline}\n${city || ""}${
      phone ? ` • ${phone}` : ""
    }`.trim();
  }

  function handleShareWhatsAppText() {
    const text = encodeURIComponent(buildPosterShareText());
    window.open(`[https://wa.me/?text=$](https://wa.me/?text=$){text}`, "_blank", "noopener,noreferrer");
  }

  async function handleSharePosterImage() {
    const shareText = buildPosterShareText();
    try {
      const file = await createPosterFile();
      if (file && navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: posterData.badge || "Poster",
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
        <Loader2 className="animate-spin" size="{28}"/>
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

  const nav = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "AI Content Studio", icon: WandSparkles },
    { name: "Poster Studio", icon: FileImage },
    { name: "WhatsApp & Google Hub", icon: Send },
    { name: "Marketing Planner", icon: CalendarDays },
    { name: "Saved History", icon: History },
    { name: "My Business", icon: Store },
    { name: "Growth Insights", icon: BarChart3 },
  ];

  const previewBg =
    customBgImage || occasionBackgrounds[selectedOccasionId] || "";
  const filteredHistory = savedItems.filter((item) =>
    historyFilter === "all" ? true : item.content_type === historyFilter
  );

  const reelCount = savedItems.filter(
    (i) => i.content_type === "reel_and_caption"
  ).length;
  const posterCount = savedItems.filter(
    (i) => i.content_type === "offer_poster"
  ).length;
  const planCount = savedItems.filter(
    (i) => i.content_type === "30_day_plan"
  ).length;
  const totalInsightsCount = savedItems.length;

  const marathiCount = savedItems.filter(
    (i) => i.language === "Marathi"
  ).length;
  const hindiCount = savedItems.filter((i) => i.language === "Hindi").length;
  const englishCount = savedItems.filter(
    (i) => i.language === "English"
  ).length;

  const pct = (part: number) =>
    totalInsightsCount > 0 ? Math.round((part / totalInsightsCount) * 100) : 0;

  const readinessScore = Math.min(
    (businessId ? 25 : 10) +
      Math.min(reelCount * 10, 30) +
      Math.min(posterCount * 10, 30) +
      (planCount > 0 ? 15 : 0),
    100
  );

  const growthScoreValue =
    contentCount > 0 ? `${Math.min(60 + contentCount * 5, 98)}/100` : "—";

  return (
    <main className="shell">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size="{21}"/>
          </div>
          <div>
            <b>LocalGrow</b>
            <span> AI</span>
          </div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="business-switch">
          <div className="business-avatar">
            {(business || "LG").slice(0, 2).toUpperCase()}
          </div>
          <div>
            <b>{business || "My Shop"}</b>
            <small>{city || "Gargoti"}</small>
          </div>
        </div>
        <nav>
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                type="button"
                className={`nav-item ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setMobileOpen(false);
                  if (
                    (item.name === "Saved History" ||
                      item.name === "Growth Insights") &&
                    businessId
                  ) {
                    fetchSavedHistory(businessId);
                  }
                }}
              >
                <Icon size={18}/>
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={18}/>
            </div>
            <div>
              <b>Need a hand?</b>
              <p>Our growth team can help you get started.</p>
            </div>
          </div>
          <button type="button" className="nav-item" onClick={handleLogout}>
            <LogOut size={18}/>
            <span>Logout</span>
          </button>
          <div className="profile">
            <div className="profile-avatar">
              {user?.email?.[0]?.toUpperCase() || "S"}
            </div>
            <div>
              <b>{user?.email?.split("@")[0] || "User"}</b>
            </div>
          </div>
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
            <Menu size="{20}"/>
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <b>{active}</b>
          </div>
          <div className="top-actions">
            <div className="trial-pill">
              <Cloud size="{14}"/> {businessId ? "Cloud Synced" : "Local"} •{" "}
              {contentCount} created
            </div>
            <button
              type="button"
              className="icon-btn"
              title="Logout"
              onClick={handleLogout}
            >
              <LogOut size={18}/>
            </button>
            <div className="top-avatar">
              {user?.email?.[0]?.toUpperCase() || "S"}
            </div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">LOCALGROW AI WORKSPACE</div>
              <h1>{active === "Overview" ? `Welcome, ${business} 👋` : active}</h1>
              <p className="subhead">
                Let’s make your business the first choice in {city}.
              </p>
            </div>
            <button
              type="button"
              className="primary-btn"
              onClick={() => setActive("AI Content Studio")}
            >
              <Plus size="{17}"/> Create with AI
            </button>
          </div>

          {active === "Overview" && (
  <>
    <div className="notice">
      <div className="notice-icon">
        <Lightbulb size={19} />
      </div>
      <div>
        <b>
          {businessId
            ? "Your business is connected to Cloud"
            : "Save your business profile"}
        </b>
        <p>
          {businessId
            ? "All your AI reel scripts, posters, and 30-day plans are saved in Saved History."
            : "Complete your shop profile so your campaigns stay saved."}
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          if (businessId) {
            fetchSavedHistory(businessId);
            setActive("Saved History");
          } else {
            setActive("My Business");
          }
        }}
      >
        {businessId ? "View saved history" : "Set up business"}{" "}
        <span>→</span>
      </button>
    </div>

    <div className="stats-grid">
      <Stat
        title="Content created"
        value={String(contentCount)}
        note="Saved in Supabase Cloud"
        icon={<MessageSquareText size={18} />}
      />
      <Stat
        title="Campaigns"
        value={contentCount > 0 ? "Active" : "0"}
        note="Ready to publish"
        icon={<Zap size={18} />}
      />
      <Stat
        title="Business profile"
        value={businessId ? "Saved" : "Draft"}
        note={`${business} · ${city}`}
        icon={<Store size={18} />}
      />
      <Stat
        title="Growth score"
        value={growthScoreValue}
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
        desc="Create a scroll-stopping short video"
        tag="POPULAR"
        onClick={() => setActive("AI Content Studio")}
      />
      <Action
        icon={<FileImage size={18} />}
        title="Make an offer poster"
        desc="Prepare a promotion for your store"
        tag="NEW"
        onClick={() => setActive("Poster Studio")}
      />
      <Action
        icon={<History size={18} />}
        title="Open saved history"
        desc="View, copy & reuse past scripts and posters"
        onClick={() => {
          if (businessId) fetchSavedHistory(businessId);
          setActive("Saved History");
        }}
      />
    </div>

    <div className="lower-grid">
      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>Recommended next steps</h3>
            <p>A simple checklist to get moving</p>
          </div>
          <ClipboardList size={20} />
        </div>
        <Checklist
          text="Save your business details to cloud"
          onClick={() => setActive("My Business")}
        />
        <Checklist
          text="Generate your first reel script"
          onClick={() => setActive("AI Content Studio")}
        />
        <Checklist
          text="Create a downloadable offer poster"
          onClick={() => setActive("Poster Studio")}
        />
      </div>

      <div className="panel service-panel">
        <div className="service-icon">
          <Sparkles size={20} />
        </div>
        <h3>Want us to do the marketing?</h3>
        <p>
          Get help with reels, posters, social media management and local
          campaigns from the LocalGrow team.
        </p>
        <button
          type="button"
          className="outline-btn"
          onClick={openEnquiryModal}
        >
          Explore marketing services →
        </button>
      </div>
    </div>
  </>
)}

          {active === "AI Content Studio" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">AI CONTENT STUDIO</span>
                    <h2>Create Reels, Hooks & Captions</h2>
                  </div>
                  <span className="badge">AI STUDIO</span>
                </div>
                <label className="field">
                  <span>Business Name</span>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. S S Men's Collection"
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
                    placeholder="What are you promoting today?"
                  />
                </label>
                <div className="two-col">
                  <label className="field">
                    <span>Language</span>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      {["Marathi", "Hindi", "English"].map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Tone</span>
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                    >
                      {["Friendly", "Professional", "Bold", "Festive"].map(
                        (t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        )
                      )}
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
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">LIVE AI</span>
                    <h2>Your AI content</h2>
                    <p className="muted">Automatically saved to your account.</p>
                  </div>
                  <span className="badge">AI STUDIO</span>
                </div>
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
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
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
                      <button
                        type="button"
                        className="primary-btn"
                        onClick={() => {
                          setPosterOffer(topic);
                          setPosterData((prev) => ({
                            ...prev,
                            headline: topic.toUpperCase(),
                            subtext: output.caption.slice(0, 110),
                          }));
                          setActive("Poster Studio");
                        }}
                      >
                        <FileImage size="{16}"/> Turn into Poster →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    Fill in your details and click Generate with AI.
                  </div>
                )}
              </div>
            </div>
          )}
          <div
                      style={{
                        borderTop: "1px solid #e5e7eb",
                        paddingTop: "14px",
                        marginTop: "6px",
                        display: "grid",
                        gap: "10px",
                      }}
                    >
                      <small style={{ fontWeight: 700, color: "#111827" }}>
                        FREE 15-SEC REEL VIDEO MAKER (NO API COST)
                      </small>
                      <label className="field">
                        <span>Upload up to 5 Shop / Product Photos (Optional)</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleReelPhotosUpload}
                        />
                      </label>
                      {reelPhotos.length > 0 && (
                        <div style={{ fontSize: "12px", color: "#059669" }}>
                          {reelPhotos.length} photo(s) selected for slide transitions.
                        </div>
                      )}
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          className="primary-btn"
                          onClick={handleGenerate15SecReelVideo}
                          disabled={reelVideoBuilding}
                        >
                          {reelVideoBuilding
                            ? reelVideoProgress || "Building 15s Video..."
                            : "Create 15s Reel Video"}
                        </button>
                        {reelVideoUrl && (
                          <a
                            href={reelVideoUrl}
                            download={`${(business || "Reel").replace(/\s+/g, "_")}_15s_Reel.webm`}
                            className="secondary-btn"
                            style={{ textDecoration: "none" }}
                          >
                            <Download size={15} /> Download 15s Video
                          </a>
                        )}
                      </div>
                      {reelVideoUrl && (
                        <video
                          src={reelVideoUrl}
                          controls
                          style={{
                            width: "100%",
                            maxWidth: "280px",
                            borderRadius: "12px",
                            border: "1px solid #d1d5db",
                          }}
                        />
                      )}
                    </div>

          {active === "Poster Studio" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <div className="panel-head">
                  <div>
                    <h3>
                      <FileImage size="{19}"/> AI Poster Studio
                    </h3>
                    <p>Generate ready-to-share offer posters.</p>
                  </div>
                  <span className="beta-pill">LIVE AI</span>
                </div>
                <label>
                  Calendar Occasion (Festivals, Jayanti, Punyatithi, Days)
                </label>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const selected = posterOccasions.find(
                      (item) => item.id === e.target.value
                    );
                    if (selected) applyPosterOccasion(selected);
                  }}
                  style={{ marginBottom: "10px" }}
                >
                  <option value="" disabled>
                    -- Select Festival / Jayanti / Punyatithi / Important Day --
                  </option>
                  {posterOccasions.map((occ) => (
                    <option key={occ.id} value={occ.id}>
                      [{occ.categoryTag}] {occ.label}
                    </option>
                  ))}
                </select>
                <label>Quick Templates</label>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "10px",
                  }}
                >
                  {posterTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      className="chip-btn"
                      onClick={() => applyPosterTemplate(tpl)}
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
                <label>Business Logo (Optional)</label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                  />
                  {businessLogo && (
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => setBusinessLogo("")}
                    >
                      Remove Logo
                    </button>
                  )}
                </div>
                <label>Background Photo (Festival / Jayanti / Custom)</label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCustomBgUpload}
                  />
                  {customBgImage && (
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => setCustomBgImage("")}
                    >
                      Reset BG
                    </button>
                  )}
                </div>
                <label>Shop / Business Name</label>
                <input
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                />
                <label>Offer or Festival Occasion</label>
                <textarea
                  value={posterOffer}
                  onChange={(e) => setPosterOffer(e.target.value)}
                  rows={2}
                  placeholder="e.g. Diwali 25% Discount on Kids Wear"
                />
                <label>Poster Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>Marathi</option>
                  <option>Hindi</option>
                  <option>English</option>
                </select>
                <label>Contact Number (shown on poster)</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <label>Poster Design Style</label>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "14px",
                    flexWrap: "wrap",
                  }}
                >
                  {posterLayouts.map((layout) => (
                    <button
                      key={layout.id}
                      type="button"
                      className="chip-btn"
                      onClick={() => setPosterLayout(layout.id)}
                      style={{
                        border:
                          posterLayout === layout.id
                            ? "2px solid #2563eb"
                            : undefined,
                        fontWeight: posterLayout === layout.id ? 700 : 500,
                      }}
                    >
                      {layout.label}
                    </button>
                  ))}
                </div>
                <label>Poster Color Theme</label>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  {posterThemes.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setPosterTheme(t)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "8px",
                        border:
                          posterTheme.name === t.name
                            ? "2px solid #2563eb"
                            : "1px solid #d1d5db",
                        background: t.bg1,
                        color: "#fff",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="primary-btn full"
                  onClick={handleGeneratePoster}
                  disabled={posterLoading}
                >
                  {posterLoading
                    ? "Designing Poster Text..."
                    : "Generate Poster Text"}
                </button>
              </div>

              <div className="panel output-panel">
                <div className="panel-head">
                  <div>
                    <h3>Live Poster Preview</h3>
                    <p>Square 1080×1080 format for WhatsApp & Instagram.</p>
                  </div>
                </div>
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: previewBg ? "flex-end" : "center",
                    minHeight: "420px",
                    backgroundImage: previewBg
                      ? `url("${previewBg}")`
                      : `linear-gradient(135deg, ${posterTheme.bg1}, ${posterTheme.bg2})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    border:
                      posterLayout === "classic"
                        ? `4px solid ${posterTheme.accent}`
                        : posterLayout === "bold-banner"
                          ? "2px solid rgba(255,255,255,0.35)"
                          : `3px dashed ${posterTheme.accent}`,
                    borderRadius: posterLayout === "spotlight" ? "28px" : "16px",
                    padding: previewBg ? "0px" : "28px 20px",
                    textAlign: "center",
                    color: posterTheme.text,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                    marginBottom: "16px",
                  }}
                >
                  {previewBg && (
                    <div
                      style={{
                        position: "absolute",
                        top: "14px",
                        left: "14px",
                        right: "14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        pointerEvents: "none",
                      }}
                    >
                      {businessLogo ? (
                        <img
                          src={businessLogo}
                          alt="Business Logo"
                          style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "999px",
                            objectFit: "cover",
                            border: `2px solid ${posterTheme.accent}`,
                          }}
                        />
                      ) : (
                        <span />
                      )}
                      <span
                        style={{
                          background: posterTheme.accent,
                          color: "#111827",
                          fontWeight: 800,
                          fontSize: "11px",
                          padding: "4px 12px",
                          borderRadius: "999px",
                        }}
                      >
                        {posterData.badge}
                      </span>
                    </div>
                  )}

                  <div
                    style={
                      previewBg
                        ? {
                            background:
                              "linear-gradient(to top, rgba(10, 15, 28, 0.96) 75%, rgba(10, 15, 28, 0.78) 92%, rgba(10, 15, 28, 0) 100%)",
                            color: "#ffffff",
                            padding: "28px 16px 14px",
                            textAlign: "center",
                          }
                        : undefined
                    }
                  >
                    {!previewBg && businessLogo && (
                      <img
                        src={businessLogo}
                        alt="Business Logo"
                        style={{
                          width: "52px",
                          height: "52px",
                          borderRadius: "999px",
                          objectFit: "cover",
                          margin: "0 auto 10px",
                          display: "block",
                          border: `2px solid ${posterTheme.accent}`,
                        }}
                      />
                    )}
                    {!previewBg && (
                      <>
                        <div
                          style={{
                            fontWeight: 800,
                            fontSize: "18px",
                            letterSpacing: "1px",
                          }}
                        >
                          {business.toUpperCase()}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            opacity: 0.88,
                            marginBottom: "16px",
                          }}
                        >
                          {category} • {city}
                        </div>
                        <span
                          style={{
                            background: posterTheme.accent,
                            color: "#111827",
                            fontWeight: 800,
                            fontSize: "12px",
                            padding: "5px 14px",
                            borderRadius: "999px",
                            display: "inline-block",
                            marginBottom: "14px",
                          }}
                        >
                          {posterData.badge}
                        </span>
                      </>
                    )}
                    <h2
                      style={{
                        color: posterTheme.accent,
                        fontSize: previewBg ? "22px" : "30px",
                        fontWeight: 900,
                        margin: "4px 0 6px",
                        lineHeight: 1.2,
                      }}
                    >
                      {posterData.headline}
                    </h2>
                    <p
                      style={{
                        fontSize: previewBg ? "13px" : "15px",
                        opacity: 0.95,
                        maxWidth: "360px",
                        margin: previewBg ? "0 auto 10px" : "0 auto 20px",
                        lineHeight: 1.45,
                      }}
                    >
                      {posterData.subtext}
                    </p>
                    <div
                      style={{
                        background: previewBg
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(0,0,0,0.32)",
                        borderRadius: "10px",
                        padding: previewBg ? "8px 10px" : "12px",
                      }}
                    >
                      <div
                        style={{
                          color: posterTheme.accent,
                          fontWeight: 700,
                          fontSize: previewBg ? "13px" : "15px",
                        }}
                      >
                        {previewBg
                          ? `${business.toUpperCase()} • ${posterData.cta}`
                          : posterData.cta}
                      </div>
                      <div style={{ fontSize: "12px", marginTop: "3px" }}>
                        {city} • {phone}
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ display: "grid", gap: "8px" }}>
                  <button
                    type="button"
                    className="primary-btn full"
                    onClick={downloadPosterPNG}
                  >
                    <Download size="{17}"/> Download Poster (PNG)
                  </button>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                    }}
                  >
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={handleSharePosterImage}
                    >
                      WA Status / Share
                    </button>
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={handleCopyForInstagram}
                    >
                      {copiedForIg
                        ? "IG Text Copied + PNG!"
                        : "Instagram Post / Story"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {active === "WhatsApp & Google Hub" && (
            <>
              <div className="studio-layout">
                <div className="panel form-panel">
                  <div className="panel-header">
                    <div>
                      <span className="eyebrow">GOOGLE MAPS & WHATSAPP</span>
                      <h2>Direct Chat Link & Broadcast</h2>
                      <p className="muted">
                        Google Business Profile aur WhatsApp Status ke liye
                        instant tools.
                      </p>
                    </div>
                    <span className="badge">2026 GROWTH</span>
                  </div>

                  <div className="content-piece">
                    <small>YOUR GOOGLE MAPS WHATSAPP LINK</small>
                    <p style={{ fontWeight: 700, wordBreak: "break-all" }}>
                      {`[https://wa.me/91$](https://wa.me/91$){phone.replace(/\D/g, "").slice(-10)}`}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#64748b",
                        marginTop: "6px",
                      }}
                    >
                      Is link ko apne Google Business Profile → Edit Profile →
                      Contact → Chat (WhatsApp) mein paste karein taaki Maps par
                      seedha Message button dikhe.
                    </p>
                    <button
                      type="button"
                      className="secondary-btn"
                      style={{ marginTop: "10px" }}
                      onClick={() =>
                        navigator.clipboard?.writeText(
                          `[https://wa.me/91$](https://wa.me/91$){phone.replace(/\D/g, "").slice(-10)}`
                        )
                      }
                    >
                      <Copy size="{14}"/> Copy WhatsApp Link
                    </button>
                  </div>

                  <div className="content-piece">
                    <small>QUICK WHATSAPP BROADCAST TEMPLATE</small>
                    <p style={{ whiteSpace: "pre-line", fontSize: "13px" }}>
                      {language === "Marathi"
                        ? `नमस्कार! 🙏 *${business} (${city})* मध्ये नवीन कलेक्शन आणि खास ऑफर्स सुरू झाल्या आहेत!\n\n📍 पत्ता: ${city}\n📞 संपर्क: ${phone}\n\nआजच भेट द्या किंवा या मेसेजला रिप्लाय करा!`
                        : `Hello! 🙏 New arrivals & special offers are live at *${business} (${city})*!\n\n📍 Location: ${city}\n📞 Call/WhatsApp: ${phone}\n\nVisit us today or reply here for details!`}
                    </p>
                    <button
                      type="button"
                      className="primary-btn"
                      style={{ marginTop: "10px" }}
                      onClick={() => {
                        const msg =
                          language === "Marathi"
                            ? `नमस्कार! 🙏 *${business} (${city})* मध्ये नवीन कलेक्शन आणि खास ऑफर्स सुरू झाल्या आहेत!\n\n📍 पत्ता: ${city}\n📞 संपर्क: ${phone}\n\nआजच भेट द्या किंवा या मेसेजला रिप्लाय करा!`
                            : `Hello! 🙏 New arrivals & special offers are live at *${business} (${city})*!\n\n📍 Location: ${city}\n📞 Call/WhatsApp: ${phone}\n\nVisit us today or reply here for details!`;
                        window.open(
                          `[https://wa.me/?text=$](https://wa.me/?text=$){encodeURIComponent(msg)}`,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }}
                    >
                      <Send size="{15}"/> Share on WhatsApp
                    </button>
                  </div>
                </div>

                <div className="panel output-panel">
                  <div className="panel-header">
                    <div>
                      <span className="eyebrow">GOOGLE REVIEWS</span>
                      <h2>Ready-to-Use Review Replies</h2>
                      <p className="muted">
                        Customers ke Google reviews par fast reply karke local
                        ranking badhayein.
                      </p>
                    </div>
                  </div>

                  <div className="generated">
                    <div className="content-piece">
                      <small>5-STAR REVIEW REPLY ({language.toUpperCase()})</small>
                      <p style={{ fontSize: "13px" }}>
                        {language === "Marathi"
                          ? `खूप खूप धन्यवाद! 🙏 ${business} (${city}) ला भेट दिल्याबद्दल आणि ५-स्टार रिव्ह्यू दिल्याबद्दल आम्ही आभारी आहोत. लवकरच पुन्हा भेट द्या!`
                          : `Thank you so much for your 5-star review! 🙏 We are glad you loved your experience at ${business} (${city}). Looking forward to serving you again soon!`}
                      </p>
                      <button
                        type="button"
                        className="chip-btn"
                        style={{ marginTop: "8px" }}
                        onClick={() =>
                          navigator.clipboard?.writeText(
                            language === "Marathi"
                              ? `खूप खूप धन्यवाद! 🙏 ${business} (${city}) ला भेट दिल्याबद्दल आणि ५-स्टार रिव्ह्यू दिल्याबद्दल आम्ही आभारी आहोत. लवकरच पुन्हा भेट द्या!`
                              : `Thank you so much for your 5-star review! 🙏 We are glad you loved your experience at ${business} (${city}). Looking forward to serving you again soon!`
                          )
                        }
                      >
                        <Copy size="{13}"/> Copy Reply
                      </button>
                    </div>

                    <div className="content-piece">
                      <small>ASK CUSTOMER FOR GOOGLE REVIEW (WHATSAPP)</small>
                      <p style={{ fontSize: "13px" }}>
                        {language === "Marathi"
                          ? `नमस्कार! *${business}, ${city}* मधून खरेदी केल्याबद्दल धन्यवाद. तुमचा अनुभव कसा होता हे आम्हाला Google वर रिव्ह्यू देऊन नक्की कळवा! 🙏`
                          : `Hi! Thank you for visiting *${business}, ${city}*. We would love your feedback—please leave us a quick rating on Google! 🙏`}
                      </p>
                      <button
                        type="button"
                        className="secondary-btn"
                        style={{ marginTop: "8px" }}
                        onClick={() => {
                          const revText =
                            language === "Marathi"
                              ? `नमस्कार! *${business}, ${city}* मधून खरेदी केल्याबद्दल धन्यवाद. तुमचा अनुभव कसा होता हे आम्हाला Google वर रिव्ह्यू देऊन नक्की कळवा! 🙏`
                              : `Hi! Thank you for visiting *${business}, ${city}*. We would love your feedback—please leave us a quick rating on Google! 🙏`;
                          window.open(
                            `[https://wa.me/?text=$](https://wa.me/?text=$){encodeURIComponent(revText)}`,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }}
                      >
                        <Send size="{14}"/> Send Review Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel form-panel" style={{ marginTop: "16px" }}>
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">LEAD CONVERSION</span>
                    <h2>Customer Follow-Up Message Generator</h2>
                    <p className="muted">
                      Purani enquiries ke liye polite WhatsApp reminder aur quick
                      share.
                    </p>
                  </div>
                  <span className="badge">SALES</span>
                </div>

                <div className="two-col">
                  <label className="field">
                    Customer Name
                    <input
                      type="text"
                      placeholder="e.g. Rahul / Priya"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                  </label>

                  <label className="field">
                    Enquired Item / Service
                    <input
                      type="text"
                      placeholder="e.g. Wedding Suit, Festive Combo"
                      value={leadItem}
                      onChange={(e) => setLeadItem(e.target.value)}
                    />
                  </label>
                </div>

                <label className="field">
                  Follow-Up Stage
                  <select
                    value={followUpStage}
                    onChange={(e) =>
                      setFollowUpStage(
                        e.target.value as
                          | "First Reminder"
                          | "Offer Update"
                          | "Final Check-in"
                      )
                    }
                  >
                    <option value="First Reminder">First Reminder</option>
                    <option value="Offer Update">Offer Update</option>
                    <option value="Final Check-in">Final Check-in</option>
                  </select>
                </label>

                <div className="content-piece">
                  <small>READY FOLLOW-UP MESSAGE ({language.toUpperCase()})</small>
                  <p style={{ whiteSpace: "pre-line", fontSize: "13px" }}>
                    {buildFollowUpMessage()}
                  </p>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() =>
                      navigator.clipboard?.writeText(buildFollowUpMessage())
                    }
                  >
                    <Copy size="{14}"/> Copy Message
                  </button>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => {
                      const cleanPhone = phone.replace(/\D/g, "");
                      const whatsappUrl = cleanPhone
                        ? `[https://wa.me/91$](https://wa.me/91$){cleanPhone.slice(-10)}?text=${encodeURIComponent(
                            buildFollowUpMessage()
                          )}`
                        : `[https://wa.me/?text=$](https://wa.me/?text=$){encodeURIComponent(buildFollowUpMessage())}`;
                      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
                    }}
                  >
                    <Send size="{14}"/> Open in WhatsApp
                  </button>
                </div>
              </div>

              <div className="panel form-panel" style={{ marginTop: "16px" }}>
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">GOOGLE BUSINESS & REVIEWS</span>
                    <h2>Review QR & AI Reply Assistant</h2>
                  </div>
                  <span className="badge">GROWTH</span>
                </div>

                <div className="two-col">
                  <div>
                    <label className="field">
                      <span>Google Place ID ya Review Link</span>
                      <input
                        type="text"
                        value={reviewInput}
                        onChange={(e) => setReviewInput(e.target.value)}
                        placeholder="e.g. ChIJ... ya [https://g.page/r/](https://g.page/r/)..."
                      />
                    </label>

                    {googleReviewUrl && (
                      <div style={{ marginTop: "12px" }}>
                        <img
                          src={googleReviewQrUrl}
                          alt="Google Review QR Code"
                          width={180}
                          height={180}
                        />
                        <p style={{ wordBreak: "break-all", fontSize: "12px" }}>
                          {googleReviewUrl}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={handleShareReviewQr}
                          >
                            {qrCopied ? "Link Copied!" : "Share / Copy QR Link"}
                          </button>
                          <a
                            href={googleReviewQrUrl}
                            download="google-review-qr.png"
                            className="btn-secondary"
                          >
                            Download QR
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="two-col">
                      <label className="field">
                        <span>Customer Rating (1 - 5)</span>
                        <select
                          value={customerRating}
                          onChange={(e) =>
                            setCustomerRating(Number(e.target.value))
                          }
                        >
                          <option value={5}>5 Stars</option>
                          <option value={4}>4 Stars</option>
                          <option value={3}>3 Stars</option>
                          <option value={2}>2 Stars</option>
                          <option value={1}>1 Star</option>
                        </select>
                      </label>

                      <label className="field">
                        <span>Reply Language</span>
                        <select
                          value={replyLanguage}
                          onChange={(e) =>
                            setReplyLanguage(
                              e.target.value as
                                | "Hinglish"
                                | "Marathi"
                                | "English"
                            )
                          }
                        >
                          <option value="Hinglish">Hinglish</option>
                          <option value="Marathi">Marathi</option>
                          <option value="English">English</option>
                        </select>
                      </label>
                    </div>

                    <label className="field" style={{ marginTop: "8px" }}>
                      <span>Customer Review Text</span>
                      <textarea
                        rows={3}
                        value={customerReviewText}
                        onChange={(e) => setCustomerReviewText(e.target.value)}
                        placeholder="Customer ne kya likha hai yahan paste karein..."
                      />
                    </label>

                    <button
                      type="button"
                      className="btn-primary"
                      style={{ marginTop: "8px" }}
                      onClick={handleGenerateReviewReply}
                    >
                      Generate AI Reply
                    </button>

                    {generatedReply && (
                      <div style={{ marginTop: "12px" }}>
                        <p>{generatedReply}</p>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={async () => {
                            await navigator.clipboard.writeText(generatedReply);
                            setReplyCopied(true);
                            setTimeout(() => setReplyCopied(false), 2000);
                          }}
                        >
                          {replyCopied ? "Reply Copied!" : "Copy Reply"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {active === "Marketing Planner" && (
            <div className="studio-layout">
              <div className="panel form-panel">
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">30-DAY PLANNER</span>
                    <h2>Monthly Marketing Calendar</h2>
                  </div>
                  <span className="badge">AI PLANNER</span>
                </div>
                <label className="field">
                  <span>Business Name</span>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                  />
                </label>
                <label className="field">
                  <span>City / Area</span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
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
                  {planLoading
                    ? "Creating 30-Day Plan..."
                    : "Generate 30-Day Plan"}
                </button>
              </div>

              <div className="panel output-panel">
                <div className="panel-header">
                  <div>
                    <span className="eyebrow">ACTION SCHEDULE</span>
                    <h2>Your 30-Day Plan</h2>
                  </div>
                </div>
                {marketingPlan ? (
                  <div className="generated">
                    <p style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}>
                      {marketingPlan}
                    </p>
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => navigator.clipboard?.writeText(marketingPlan)}
                    >
                      Copy 30-Day Plan
                    </button>
                  </div>
                ) : (
                  <div className="empty-state">
                    Details check karke <b>Generate 30-Day Plan</b> dabao—poora 30
                    din ka schedule yahan aa jayega.
                  </div>
                )}
              </div>
            </div>
          )}

          {active === "Saved History" && (
            <div className="panel">
              <div
                className="panel-head"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div>
                  <h3>
                    <History size="{19}"/> Saved History ({filteredHistory.length})
                  </h3>
                  <p>
                    Aapke sabhi purane reel scripts, posters, aur 30-day plans
                    yahan safe hain.
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {[
                    { id: "all", label: "All" },
                    { id: "reel_and_caption", label: "Reels & Captions" },
                    { id: "offer_poster", label: "Posters" },
                    { id: "30_day_plan", label: "30-Day Plans" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className="chip-btn"
                      onClick={() => setHistoryFilter(tab.id)}
                      style={{
                        border:
                          historyFilter === tab.id
                            ? "2px solid #2563eb"
                            : undefined,
                        fontWeight: historyFilter === tab.id ? 700 : 500,
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                  {businessId && (
                    <button
                      type="button"
                      className="chip-btn"
                      onClick={() => fetchSavedHistory(businessId)}
                      title="Refresh history"
                    >
                      <RefreshCw size="{14}"/> Refresh
                    </button>
                  )}
                </div>
              </div>

              {historyLoading ? (
                <div className="empty-state">Loading saved items...</div>
              ) : filteredHistory.length === 0 ? (
                <div className="empty-state">
                  Abhi is category mein koi saved item nahi hai. AI Content Studio,
                  Poster Studio, ya Marketing Planner mein kuch banayein—woh apne
                  aap yahan save ho jayega!
                </div>
              ) : (
                <div style={{ display: "grid", gap: "14px" }}>
                  {filteredHistory.map((item) => {
                    const typeBadge =
                      item.content_type === "reel_and_caption"
                        ? "REEL & CAPTION"
                        : item.content_type === "offer_poster"
                          ? "POSTER"
                          : item.content_type === "30_day_plan"
                            ? "30-DAY PLAN"
                            : item.content_type.toUpperCase();

                    const formatted = formatHistoryText(item);
                    const dateStr = item.created_at
                      ? new Date(item.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "";

                    return (
                      <div
                        key={item.id}
                        style={{
                          border: "1px solid #e5e7eb",
                          borderRadius: "12px",
                          padding: "16px",
                          background: "#fafafa",
                          display: "grid",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "8px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <span className="badge">{typeBadge}</span>
                            <span
                              style={{ fontSize: "12px", color: "#6b7280" }}
                            >
                              {item.language} • {dateStr}
                            </span>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              flexWrap: "wrap",
                            }}
                          >
                            <button
                              type="button"
                              className="chip-btn"
                              onClick={() => handleReuseHistoryItem(item)}
                            >
                              Open in Studio
                            </button>
                            <button
                              type="button"
                              className="chip-btn"
                              onClick={() => {
                                navigator.clipboard?.writeText(formatted);
                                setCopiedItemId(item.id);
                                setTimeout(() => setCopiedItemId(null), 2000);
                              }}
                            >
                              <Copy size="{13}"/>{" "}
                              {copiedItemId === item.id ? "Copied!" : "Copy"}
                            </button>
                            <button
                              type="button"
                              className="chip-btn"
                              onClick={() => handleDeleteHistoryItem(item.id)}
                              style={{ color: "#dc2626" }}
                            >
                              <Trash2 size="{13}"/> Delete
                            </button>
                          </div>
                        </div>

                        {item.prompt_summary && (
                          <div style={{ fontWeight: 700, fontSize: "15px" }}>
                            {item.prompt_summary}
                          </div>
                        )}

                        <p
                          style={{
                            margin: 0,
                            whiteSpace: "pre-line",
                            fontSize: "14px",
                            lineHeight: 1.55,
                            color: "#374151",
                            maxHeight: "180px",
                            overflowY: "auto",
                          }}
                        >
                          {formatted}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {active === "My Business" && (
            <div className="panel form-panel profile-form">
              <div className="panel-head">
                <div>
                  <h3>
                    <Store size="{19}"/> Business profile
                  </h3>
                  <p>Saved permanently in your Supabase cloud database.</p>
                </div>
              </div>
              <label>Business name</label>
              <input
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
              />
              <label>Business category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {businessTypes.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <label>City / area</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <label>Contact phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <label>Main business goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option>Bring more customers to my shop</option>
                <option>Increase online enquiries</option>
                <option>Promote new products</option>
                <option>Build social media followers</option>
              </select>
              <button
                type="button"
                className="primary-btn"
                onClick={handleSaveProfile}
                disabled={savingProfile}
              >
                {savingProfile ? "Saving..." : "Save profile to Cloud"}
              </button>
            </div>
          )}

          {active === "Growth Insights" && (
            <div style={{ display: "grid", gap: "18px" }}>
              <div className="stats-grid">
                <Stat
                  title="Marketing Readiness"
                  value={`${readinessScore}/100`}
                  note={`${business} (${city})`}
                  icon={<TrendingUp size={18}/>}
                />
                <Stat
                  title="Reels & Scripts"
                  value={String(reelCount)}
                  note={`${pct(reelCount)}% of total content`}
                  icon={<WandSparkles size={18}/>}
                />
                <Stat
                  title="Offer Posters"
                  value={String(posterCount)}
                  note={`${pct(posterCount)}% of total content`}
                  icon={<FileImage size={18}/>}
                />
                <Stat
  title="30-Day Plans"
  value={String(planCount)}
  note={planCount > 0 ? "Strategy active" : "Create your first plan"}
  icon={<CalendarDays size={18} />}
/>
              </div>

              <div className="lower-grid">
                <div className="panel" style={{ display: "grid", gap: "14px" }}>
                  <div className="panel-head">
                    <div>
                      <h3>Content & Language Mix</h3>
                      <p>Breakdown of your saved marketing assets</p>
                    </div>
                    <BarChart3 size="{20}"/>
                  </div>

                  {[
                    {
                      label: "Reels & Captions",
                      count: reelCount,
                      color: "#2563eb",
                    },
                    {
                      label: "Offer Posters",
                      count: posterCount,
                      color: "#059669",
                    },
                    {
                      label: "30-Day Plans",
                      count: planCount,
                      color: "#d97706",
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      style={{ display: "grid", gap: "5px" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "13px",
                          fontWeight: 600,
                        }}
                      >
                        <span>{row.label}</span>
                        <span>
                          {row.count} ({pct(row.count)}%)
                        </span>
                      </div>
                      <div
                        style={{
                          height: "8px",
                          background: "#e5e7eb",
                          borderRadius: "999px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${pct(row.count)}%`,
                            height: "100%",
                            background: row.color,
                            borderRadius: "999px",
                            transition: "width 0.3s ease",
                          }}
                        />
                      </div>
                    </div>
                  ))}

                  <div
                    style={{
                      borderTop: "1px solid #e5e7eb",
                      paddingTop: "12px",
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <span>
                      <b>Marathi:</b> {marathiCount}
                    </span>
                    <span>
                      <b>Hindi:</b> {hindiCount}
                    </span>
                    <span>
                      <b>English:</b> {englishCount}
                    </span>
                  </div>
                </div>

                <div className="panel" style={{ display: "grid", gap: "12px" }}>
                  <div className="panel-head">
                    <div>
                      <h3>Smart Growth Recommendations</h3>
                      <p>
                        Tailored for {category} in {city}
                      </p>
                    </div>
                    <Lightbulb size="{20}"/>
                  </div>

                  <Checklist
                    text={
                      reelCount < 3
                        ? `Create ${3 - reelCount} more local ${language} reels to boost reach in ${city}`
                        : "Great consistency! Keep posting 2–3 reels every week"
                    }
                    onClick={() => setActive("AI Content Studio")}
                  />
                  <Checklist
                    text={
                      posterCount < 2
                        ? "Design an upcoming festival or weekend offer poster for WhatsApp Status"
                        : "Share your latest offer poster on WhatsApp Status & Instagram"
                    }
                    onClick={() => setActive("Poster Studio")}
                  />
                  <Checklist
  text={
    planCount > 0
      ? `Review and execute this week's "${goal}" marketing roadmap tasks`
      : "Generate a 30-day marketing calendar to stay consistent"
  }
  onClick={() => setActive("Marketing Planner")}
/>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={openEnquiryModal}
                  >
                    Get 1-on-1 Growth Help from LocalGrow Team →
                  </button>
                </div>
              </div>
            </div>
          )}

          <footer>
            © 2026 LocalGrow AI{" "}
            <span>Built for local business growth in Maharashtra</span>
          </footer>
        </div>
      </section>

      {enquiryOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 60,
          }}
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="panel"
            style={{
              width: "100%",
              maxWidth: "460px",
              padding: "24px",
              borderRadius: "16px",
              background: "#ffffff",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              display: "grid",
              gap: "12px",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span className="eyebrow">LOCALGROW SERVICES</span>
                <h3 style={{ margin: "2px 0 0" }}>Marketing Service Enquiry</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setEnquiryOpen(false)}
                aria-label="Close modal"
              >
                <X size={18}/>
              </button>
            </div>

            {enquirySubmitted ? (
              <div style={{ display: "grid", gap: "12px", padding: "8px 0" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#059669",
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size="{20}"/>
                  <span>Enquiry Ready & Sent!</span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#4b5563",
                    lineHeight: 1.5,
                  }}
                >
                  Aapki details{" "}
                  <b>
                    {business} ({city})
                  </b>{" "}
                  ke liye tayar kar di gayi hain aur WhatsApp compose window
                  khul gayi hai.
                </p>
                <button
                  type="button"
                  className="primary-btn full"
                  onClick={() => setEnquiryOpen(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleEnquirySubmit}
                style={{ display: "grid", gap: "10px" }}
              >
                <label className="field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </label>
                <label className="field">
                  <span>Phone / WhatsApp Number</span>
                  <input
                    type="tel"
                    required
                    value={enquiryPhone}
                    onChange={(e) => setEnquiryPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label className="field">
                  <span>Service Needed</span>
                  <select
                    value={enquiryService}
                    onChange={(e) => setEnquiryService(e.target.value)}
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Campaign Details / Notes</span>
                  <textarea
                    rows={3}
                    value={enquiryNotes}
                    onChange={(e) => setEnquiryNotes(e.target.value)}
                    placeholder="Tell us about your upcoming festival, offer, or goal..."
                  />
                </label>
                <button
                  type="submit"
                  className="primary-btn full"
                  disabled={enquirySubmitting}
                >
                  <Send size="{15}"/>{" "}
                  {enquirySubmitting
                    ? "Submitting..."
                    : "Send Enquiry via WhatsApp"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {showUpgradeModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 9999,
          }}
        >
          <div
            className="panel"
            style={{
              width: "100%",
              maxWidth: "420px",
              backgroundColor: "#ffffff",
              padding: "20px",
              borderRadius: "16px",
            }}
          >
            <div className="panel-header">
              <div>
                <span className="eyebrow">PRO SUBSCRIPTION</span>
                <h2>Unlock Unlimited LocalGrow AI</h2>
                <p className="muted">
                  3 free generations complete ho gaye hain. Unlimited access ke
                  liye ₹{PRO_PRICE}/mahina UPI se pay karein.
                </p>
              </div>
            </div>

            <div style={{ textAlign: "center", margin: "12px 0" }}>
              <img
                src={upiQrImageUrl}
                alt="UPI QR Code"
                style={{
                  width: "180px",
                  height: "180px",
                  margin: "0 auto",
                  borderRadius: "10px",
                }}
              />
              <p
                style={{ fontSize: "13px", fontWeight: 700, marginTop: "8px" }}
              >
                UPI ID: {UPI_ID}
              </p>
              <p style={{ fontSize: "12px", color: "#64748b" }}>
                Amount: ₹{PRO_PRICE} / month
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginBottom: "12px",
              }}
            >
              <a
                href="[https://rzp.io/rzp/qR2fxGkG](https://rzp.io/rzp/qR2fxGkG)"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  display: "block",
                  textAlign: "center",
                  textDecoration: "none",
                }}
              >
                Pay ₹299 with Razorpay
              </a>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  const proofMsg = `Namaste! Maine LocalGrow AI Pro (₹${PRO_PRICE}/mo) ke liye UPI payment kar diya hai. Mera business: ${
                    business || ""
                  } (${city || ""}). Kripya Pro code bhej dein.`;
                  window.open(
                    `[https://wa.me/$](https://wa.me/$){SUPPORT_WHATSAPP}?text=${encodeURIComponent(proofMsg)}`,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
              >
                Send Payment Proof on WhatsApp
              </button>
            </div>

            <label className="field">
              Enter Pro Unlock Code (after payment)
              <input
                type="text"
                placeholder="e.g. LOCALGROWPRO"
                value={unlockCodeInput}
                onChange={(e) => setUnlockCodeInput(e.target.value)}
              />
            </label>

            {unlockError && (
              <p
                style={{
                  color: "#dc2626",
                  fontSize: "12px",
                  marginTop: "6px",
                }}
              >
                {unlockError}
              </p>
            )}

            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "12px",
                justifyContent: "space-between",
              }}
            >
              <button
                type="button"
                className="primary-btn"
                onClick={handleUnlockPro}
              >
                Activate Pro
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setShowUpgradeModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
  return currentY;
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

function Checklist({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button type="button" className="check-row" onClick={onClick}>
      <span className="check-circle" />
      {text}
      <span className="check-arrow">→</span>
    </button>
  );
}
