"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ReviewHelperContent() {
  const searchParams = useSearchParams();
  const shop = searchParams.get("shop") || "Our Business";
  const city = searchParams.get("city") || "";
  const googleUrl = searchParams.get("url") || "";

  const [rating, setRating] = useState<number>(5);
  const [lang, setLang] = useState<"Hinglish" | "Marathi" | "English">("Hinglish");
  const [reviewText, setReviewText] = useState("");
  const [copied, setCopied] = useState(false);

  const buildAutoReview = (selectedRating: number, selectedLang: "Hinglish" | "Marathi" | "English") => {
    const place = city ? `${shop} (${city})` : shop;

    if (selectedLang === "Marathi") {
      if (selectedRating >= 4) {
        return `${place} येथे खूप छान अनुभव आला! सर्व्हिस आणि क्वालिटी उत्तम आहे. नक्की भेट द्या!`;
      }
      return `${place} येथे अनुभव ठीक होता, पण सर्व्हिसमध्ये थोडी सुधारणा होऊ शकते.`;
    }

    if (selectedLang === "English") {
      if (selectedRating >= 4) {
        return `Had a great experience at ${place}! Excellent service and quality. Highly recommended!`;
      }
      return `Visited ${place}. Good effort, though there is some room for improvement in service.`;
    }

    if (selectedRating >= 4) {
      return `${place} par bahut badhiya experience raha! Service aur quality dono top class hain. Zaroor visit karein!`;
    }
    return `${place} par experience thik raha, thodi si improvement se aur bhi behtar ho sakta hai.`;
  };

  useEffect(() => {
    setReviewText(buildAutoReview(rating, lang));
  }, [rating, lang, shop, city]);

  const handleStarClick = (star: number) => {
    setRating(star);
    setReviewText(buildAutoReview(star, lang));
  };

  const handleCopyAndOpen = async () => {
    try {
      await navigator.clipboard.writeText(reviewText);
      setCopied(true);
    } catch {
      // Clipboard fallback
    }

    if (googleUrl) {
      window.open(googleUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <main style={{ maxWidth: "460px", margin: "32px auto", padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: "16px", padding: "20px", background: "#fff" }}>
        <p style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb", margin: 0 }}>QUICK REVIEW</p>
        <h1 style={{ fontSize: "22px", margin: "6px 0 4px" }}>{shop}</h1>
        {city && <p style={{ fontSize: "13px", color: "#6b7280", margin: "0 0 16px" }}>{city}</p>}

        <p style={{ fontSize: "14px", fontWeight: 600, marginBottom: "8px" }}>
          1. Rating par touch karein (review apne aap likha aayega):
        </p>
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => handleStarClick(star)}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: "10px",
                border: rating === star ? "2px solid #f59e0b" : "1px solid #d1d5db",
                background: rating === star ? "#fef3c7" : "#f9fafb",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {star} ★
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          {(["Hinglish", "Marathi", "English"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLang(item)}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: lang === item ? "1px solid #2563eb" : "1px solid #d1d5db",
                background: lang === item ? "#eff6ff" : "#fff",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
          2. Auto-generated review (chaahein toh edit karein):
        </label>
        <textarea
          rows={4}
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <button
          type="button"
          onClick={handleCopyAndOpen}
          disabled={!googleUrl}
          style={{
            width: "100%",
            marginTop: "14px",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {copied ? "Copied! Ab Google par Paste karein" : "Copy & Open Google Review"}
        </button>

        <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "10px", textAlign: "center" }}>
          Button dabate hi review copy ho jayega — Google page khulne par bas Paste karke Post kar dein.
        </p>
      </div>
    </main>
  );
}

export default function ReviewHelperPage() {
  return (
    <Suspense fallback={<div style={{ padding: "24px", textAlign: "center" }}>Loading...</div>}>
      <ReviewHelperContent />
    </Suspense>
  );
}
