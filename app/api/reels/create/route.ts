import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }
  return createClient(supabaseUrl, serviceRoleKey);
}
const ALLOWED_TEMPLATES = new Set([
  "problem_solution",
  "offer_reel",
  "product_showcase",
]);

function normalizeMarathiNumbers(text: string): string {
  // Minimal starter normalizer; expand with a full Indian/Marathi number-to-words helper in worker
  return text.replace(/₹\s*149\b/g, "एकशे एकोणपन्नास रुपये");
}

function validateReelInput(body: Record<string, unknown>) {
  const businessId = String(body.businessId || "").trim();
  const ownerId = String(body.ownerId || "").trim();
  const templateType = String(body.templateType || "problem_solution").trim();
  const shopName = String(body.shopName || "").trim();
  const city = String(body.city || "").trim();
  const language = String(body.language || "Marathi").trim();
  const hook = String(body.hook || "").trim();
  const voiceover = String(body.voiceover || "").trim();
  const cta = String(body.cta || "").trim();
  const caption = String(body.caption || "").trim();
  const logoUrl = String(body.logoUrl || "").trim();
  const offerExpiry = body.offerExpiry ? new Date(String(body.offerExpiry)) : null;

  if (!businessId || !ownerId) {
    return { ok: false as const, error: "businessId and ownerId are required." };
  }
  if (!ALLOWED_TEMPLATES.has(templateType)) {
    return { ok: false as const, error: "Invalid templateType." };
  }
  if (!shopName || !city || !hook || !voiceover) {
    return { ok: false as const, error: "shopName, city, hook, and voiceover are required." };
  }
  if (!logoUrl) {
    return { ok: false as const, error: "Customer uploaded logo is required before rendering." };
  }
  if (offerExpiry && !Number.isNaN(offerExpiry.getTime()) && offerExpiry < new Date()) {
    return { ok: false as const, error: "Offer date has already expired." };
  }

  return {
    ok: true as const,
    scriptJson: {
      shop_name: shopName,
      city,
      business_type: String(body.businessType || "Agriculture & Machinery").trim(),
      language,
      template_type: templateType,
      hook,
      voiceover,
      voiceover_tts: normalizeMarathiNumbers(voiceover),
      scenes: Array.isArray(body.scenes) ? body.scenes : [],
      on_screen_text: Array.isArray(body.onScreenText) ? body.onScreenText : [],
      caption,
      cta: cta || `${shopName}, ${city} — WhatsApp वर संपर्क करा`,
      logo_url: logoUrl,
      product_photos: Array.isArray(body.productPhotos) ? body.productPhotos : [],
      duration_target_sec: 28,
      aspect_ratio: "1080x1920",
      fps: 30,
    },
  };
}

export async function POST(req: NextRequest) {
  const admin = getAdminClient();
if (!admin) {
  return NextResponse.json(
    { error: "Server config error: SUPABASE_SERVICE_ROLE_KEY is missing." },
    { status: 500 }
  );
}
  try {
    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: "Server Supabase env vars missing." },
        { status: 500 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;
    const checked = validateReelInput(body);
    if (!checked.ok) {
      return NextResponse.json({ error: checked.error }, { status: 400 });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey);
    const businessId = String(body.businessId).trim();
    const ownerId = String(body.ownerId).trim();
    const templateType = String(body.templateType || "problem_solution").trim();

    // 1. Check & debit 1 credit from businesses.reel_credits
   let { data: biz, error: bizErr } = await admin
  .from("businesses")
  .select("id, owner_id, reel_credits")
  .eq("id", businessId)
  .eq("owner_id", ownerId)
  .maybeSingle();

if (!biz) {
  const fallback = await admin
    .from("businesses")
    .select("id, owner_id, reel_credits")
    .eq("owner_id", ownerId)
    .limit(1)
    .maybeSingle();
  biz = fallback.data ?? null;
  if (!biz) {
    return NextResponse.json(
      {
        error: `Business not found. ownerId=${ownerId} | businessId=${businessId} | err1=${bizErr?.message || "none"} | err2=${fallback.error?.message || "none"}`,
      },
      { status: 404 }
    );
  }
}
    const currentCredits = Number(biz.reel_credits ?? 0);
    if (currentCredits < 1) {
      return NextResponse.json(
        { error: "No reel credits remaining." },
        { status: 402 }
      );
    }

    const { data: updatedBiz, error: debitErr } = await admin
      .from("businesses")
      .update({ reel_credits: currentCredits - 1 })
      .eq("id", businessId)
      .eq("reel_credits", currentCredits)
      .select("reel_credits")
      .single();

    if (debitErr || !updatedBiz) {
      return NextResponse.json(
        { error: "Credit debit conflict, please retry." },
        { status: 409 }
      );
    }

    // 2. Insert queued reel job
    const { data: job, error: jobErr } = await admin
      .from("reel_jobs")
      .insert({
        business_id: businessId,
        owner_id: ownerId,
        template_type: templateType,
        status: "queued",
        script_json: checked.scriptJson,
      })
      .select()
      .single();

    if (jobErr || !job) {
      // Refund debit if job insert failed
      await admin
        .from("businesses")
        .update({ reel_credits: updatedBiz.reel_credits + 1 })
        .eq("id", businessId);

      return NextResponse.json(
        { error: "Could not create reel job." },
        { status: 500 }
      );
    }

    // 3. Record debit in credit_ledger
    await admin.from("credit_ledger").insert({
      business_id: businessId,
      job_id: job.id,
      delta: -1,
      reason: "render_debit",
    });

    return NextResponse.json({
      ok: true,
      job,
      remainingCredits: updatedBiz.reel_credits,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected error" },
      { status: 500 }
    );
  }
}
