import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        {
          error:
            "Server config error: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing.",
        },
        { status: 500 }
      );
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const businessId = String(body.businessId ?? "").trim();
    const ownerId = String(body.ownerId ?? body.userId ?? "").trim();
    const logoUrl = String(body.logoUrl ?? body.logo_url ?? "").trim();
    const productPhotoUrl = String(
      body.productPhotoUrl ?? body.product_photo_url ?? ""
    ).trim();
    const caption = String(body.caption ?? "").trim();
    const endCardCta = String(
      body.endCardCta ?? body.end_card_cta ?? ""
    ).trim();
    const offerExpiry = String(
      body.offerExpiry ?? body.offer_expiry ?? ""
    ).trim();
    const language = String(body.language ?? "Marathi").trim();
    const shopName = String(body.shopName ?? body.shop_name ?? "").trim();
    const city = String(body.city ?? "").trim();
    const businessType = String(
      body.businessType ?? body.business_type ?? ""
    ).trim();

    const hook = String(
      body.hook ?? body.title ?? body.defaultHook ?? caption ?? shopName ?? ""
    ).trim();

    const voiceoverText = String(
      body.voiceoverText ??
        body.voiceover_text ??
        body.voiceover ??
        body.script ??
        body.text ??
        caption ??
        hook ??
        ""
    ).trim();

    if (!ownerId) {
      return NextResponse.json({ error: "ownerId is required." }, { status: 400 });
    }

    if (!logoUrl || !isValidHttpUrl(logoUrl)) {
      return NextResponse.json(
        { error: "Valid public Logo URL (http/https) is required." },
        { status: 400 }
      );
    }

    if (productPhotoUrl && !isValidHttpUrl(productPhotoUrl)) {
      return NextResponse.json(
        { error: "Product Photo URL must be a valid http/https URL." },
        { status: 400 }
      );
    }

    if (!hook || !voiceoverText) {
      return NextResponse.json(
        { error: "Hook and voiceover text are required." },
        { status: 400 }
      );
    }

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

    const nextCredits = currentCredits - 1;

    const { error: debitErr } = await admin
      .from("businesses")
      .update({ reel_credits: nextCredits })
      .eq("id", biz.id)
      .eq("reel_credits", currentCredits);

    if (debitErr) {
      return NextResponse.json(
        { error: `Failed to debit credit: ${debitErr.message}` },
        { status: 500 }
      );
    }

    const { data: job, error: jobErr } = await admin
      .from("reel_jobs")
      .insert({
        business_id: biz.id,
        owner_id: ownerId,
        status: "queued",
        attempts: 0,
        language,
        shop_name: shopName || null,
        city: city || null,
        business_type: businessType || null,
        hook,
        voiceover_text: voiceoverText,
        caption: caption || null,
        end_card_cta: endCardCta || null,
        offer_expiry: offerExpiry || null,
        logo_url: logoUrl,
        product_photo_url: productPhotoUrl || null,
      })
      .select("id, status, created_at")
      .single();

    if (jobErr || !job) {
      await admin
        .from("businesses")
        .update({ reel_credits: currentCredits })
        .eq("id", biz.id);

      return NextResponse.json(
        {
          error: `Failed to create reel job: ${jobErr?.message || "unknown error"}`,
        },
        { status: 500 }
      );
    }

    const { error: ledgerErr } = await admin.from("credit_ledger").insert({
      business_id: biz.id,
      owner_id: ownerId,
      job_id: job.id,
      delta: -1,
      reason: "render_debit",
    });

    if (ledgerErr) {
      console.error("credit_ledger insert failed:", ledgerErr.message);
    }

    return NextResponse.json(
      {
        job,
        remainingCredits: nextCredits,
        resolvedBusinessId: biz.id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
