"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Copy, Download, Loader2, RefreshCw, Video } from "lucide-react";

type ReelJobRow = {
  id: string;
  template_type: string;
  status: string;
  script_json: {
    shop_name?: string;
    city?: string;
    hook?: string;
    voiceover?: string;
    caption?: string;
    cta?: string;
  };
  video_url: string | null;
  error_log: string | null;
  created_at: string;
};

type AnimatedReelPanelProps = {
  userId: string;
  businessId?: string;
  shopName: string;
  city: string;
  businessType: string;
  language: string;
  defaultHook: string;
  defaultCaption: string;
  defaultLogoUrl?: string;
  credits: number;
  onCreditsChange: (nextCredits: number) => void;
};

function statusLabel(status: string) {
  if (status === "queued") return "Queue mein hai (worker ka intezar)";
  if (status === "voice_rendering") return "Voice ban rahi hai...";
  if (status === "video_rendering") return "Video render ho raha hai...";
  if (status === "ready") return "Ready";
  if (status === "failed") return "Failed (credit refund check karein)";
  return status;
}

export default function AnimatedReelPanel({
  userId,
  businessId,
  shopName,
  city,
  businessType,
  language,
  defaultHook,
  defaultCaption,
  defaultLogoUrl = "",
  credits,
  onCreditsChange,
}: AnimatedReelPanelProps) {
  const [templateType, setTemplateType] = useState<
    "problem_solution" | "offer_reel" | "product_showcase"
  >("problem_solution");
  const [hook, setHook] = useState(
    defaultHook || "शेतकामात तण आणि वेळ दोन्ही वाचवायचेत? Power Weeder पाहा!"
  );
  const [voiceover, setVoiceover] = useState(
    "गारगोटीतील शेतकऱ्यांसाठी वर्षा ऑटो घेऊन आले आहे पावर वीडर. ₹149 डेमो ऑफर, आजच संपर्क करा."
  );
  const [caption, setCaption] = useState(
    defaultCaption || `${shopName}, ${city} — आजच संपर्क करा.`
  );
  const [cta, setCta] = useState(`${shopName}, ${city} — WhatsApp वर संपर्क करा`);
  const [logoUrl, setLogoUrl] = useState(defaultLogoUrl);
  const [productPhotoUrl, setProductPhotoUrl] = useState("");
  const [offerExpiry, setOfferExpiry] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [jobs, setJobs] = useState<ReelJobRow[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function fetchJobs() {
    if (!businessId) return;
    const { data, error } = await supabase
      .from("reel_jobs")
      .select("id, template_type, status, script_json, video_url, error_log, created_at")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false })
      .limit(10);

    if (!error && Array.isArray(data)) {
      setJobs(data as ReelJobRow[]);
    }
  }

  useEffect(() => {
    fetchJobs();
    const timer = setInterval(() => {
      fetchJobs();
    }, 5000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessId]);

  async function handleCreateReel(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!businessId) {
      setErrorMsg("Pehle My Business mein profile save karein.");
      return;
    }
    if (!logoUrl.trim()) {
      setErrorMsg("Customer ka asli logo URL zaroori hai.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reels/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId,
          ownerId: userId,
          templateType,
          shopName,
          city,
          businessType,
          language,
          hook,
          voiceover,
          caption,
          cta,
          logoUrl: logoUrl.trim(),
          productPhotos: productPhotoUrl.trim() ? [productPhotoUrl.trim()] : [],
          offerExpiry: offerExpiry || undefined,
          onScreenText: [shopName, city, hook],
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Reel job create nahi ho paya.");
        return;
      }

      if (typeof data.remainingCredits === "number") {
        onCreditsChange(data.remainingCredits);
      }
      await fetchJobs();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  function loadIntoEditorForRerender(job: ReelJobRow) {
    const s = job.script_json || {};
    setHook(s.hook || hook);
    setVoiceover(s.voiceover || voiceover);
    setCaption(s.caption || caption);
    setCta(s.cta || cta);
    if (
      job.template_type === "offer_reel" ||
      job.template_type === "product_showcase" ||
      job.template_type === "problem_solution"
    ) {
      setTemplateType(job.template_type);
    }
    setErrorMsg("Price/text update karke 'Animated Reel Banao' dobara dabayein.");
  }

  return (
    <div className="studio-layout">
      <form className="panel form-panel" onSubmit={handleCreateReel}>
        <div className="panel-header">
          <div>
            <span className="eyebrow">TEMPLATE REEL ENGINE</span>
            <h2>Animated Reel Banao</h2>
            <p className="muted">Credits balance: <b>{credits}</b></p>
          </div>
          <span className="badge">1080×1920 MP4</span>
        </div>

        <label className="field">
          <span>Template</span>
          <select
            value={templateType}
            onChange={(e) =>
              setTemplateType(
                e.target.value as
                  | "problem_solution"
                  | "offer_reel"
                  | "product_showcase"
              )
            }
          >
            <option value="problem_solution">Problem → Solution → CTA</option>
            <option value="offer_reel">Offer Reel</option>
            <option value="product_showcase">Product Showcase</option>
          </select>
        </label>

        <label className="field">
          <span>Hook (Screen Text)</span>
          <input value={hook} onChange={(e) => setHook(e.target.value)} required />
        </label>

        <label className="field">
          <span>Voiceover Script ({language})</span>
          <textarea
            rows={3}
            value={voiceover}
            onChange={(e) => setVoiceover(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Logo URL (Required)</span>
          <input
            type="url"
            placeholder="https://.../logo.png"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Product Photo URL (Optional)</span>
          <input
            type="url"
            placeholder="https://.../product.jpg"
            value={productPhotoUrl}
            onChange={(e) => setProductPhotoUrl(e.target.value)}
          />
        </label>

        <div className="two-col">
          <label className="field">
            <span>End Card CTA</span>
            <input value={cta} onChange={(e) => setCta(e.target.value)} />
          </label>
          <label className="field">
            <span>Offer Expiry (Optional)</span>
            <input
              type="date"
              value={offerExpiry}
              onChange={(e) => setOfferExpiry(e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          <span>Caption</span>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
        </label>

        {errorMsg && <div className="error-box">{errorMsg}</div>}

        <button
          type="submit"
          className="primary-btn full"
          disabled={submitting || credits < 1}
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" size={16} /> Queue mein bhej rahe hain...
            </>
          ) : (
            <>
              <Video size={16} /> Animated Reel Banao (1 Credit)
            </>
          )}
        </button>
      </form>

      <div className="panel output-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">RENDER QUEUE</span>
            <h2>Your Animated Reels</h2>
          </div>
          <button type="button" className="chip-btn" onClick={fetchJobs}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {jobs.length === 0 ? (
          <div className="empty-state">
            Abhi koi animated reel job nahi hai. Left side se pehla reel queue karein.
          </div>
        ) : (
          <div style={{ display: "grid", gap: "14px" }}>
            {jobs.map((job) => (
              <div
                key={job.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "14px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span className="badge">{job.template_type}</span>
                  <b>{statusLabel(job.status)}</b>
                </div>

                <div style={{ fontSize: "14px", fontWeight: 600 }}>
                  {job.script_json?.hook || "Reel"}
                </div>

                {job.video_url && (
                  <>
                    <video
                      src={job.video_url}
                      controls
                      style={{ width: "100%", maxHeight: "360px", borderRadius: "10px" }}
                    />
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      <a
                        href={job.video_url}
                        download
                        className="primary-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download size={15} /> Download MP4
                      </a>
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => {
                          navigator.clipboard?.writeText(job.script_json?.caption || "");
                          setCopiedId(job.id);
                          setTimeout(() => setCopiedId(null), 2000);
                        }}
                      >
                        <Copy size={15} /> {copiedId === job.id ? "Copied!" : "Copy Caption"}
                      </button>
                    </div>
                  </>
                )}

                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => loadIntoEditorForRerender(job)}
                >
                  Price/text badlo aur dobara render karo
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
