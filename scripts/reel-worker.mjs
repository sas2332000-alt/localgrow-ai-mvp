import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const R2_BUCKET = process.env.R2_BUCKET_NAME;
const R2_PUBLIC_BASE = (process.env.R2_PUBLIC_BASE_URL || "").replace(/\/$/, "");
const GCP_TTS_API_KEY = process.env.GOOGLE_CLOUD_TTS_API_KEY;

function pickVoice(language) {
  if (String(language).toLowerCase() === "hindi") {
    return { languageCode: "hi-IN", name: "hi-IN-Standard-A" };
  }
  return { languageCode: "mr-IN", name: "mr-IN-Standard-A" };
}

async function synthesizeVoiceToFile(text, language, outMp3Path) {
  if (!GCP_TTS_API_KEY) {
    throw new Error("GOOGLE_CLOUD_TTS_API_KEY is missing.");
  }
  const voice = pickVoice(language);
  const res = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(GCP_TTS_API_KEY)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: { text },
        voice,
        audioConfig: { audioEncoding: "MP3", speakingRate: 0.98 },
      }),
    }
  );
  const data = await res.json();
  if (!res.ok || !data.audioContent) {
    throw new Error(data.error?.message || "Google Cloud TTS failed.");
  }
  fs.writeFileSync(outMp3Path, Buffer.from(data.audioContent, "base64"));
}

async function downloadIfHttp(url, outPath) {
  if (!url || !/^https?:\/\//i.test(url)) return false;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download asset: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buf);
  return true;
}

function escapeDrawtext(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ");
}

function renderVerticalMp4({ audioPath, logoPath, productPath, scriptJson, outMp4Path }) {
  const shop = escapeDrawtext(scriptJson.shop_name || "Local Grow AI");
  const city = escapeDrawtext(scriptJson.city || "");
  const hook = escapeDrawtext(scriptJson.hook || "");
  const cta = escapeDrawtext(scriptJson.cta || `${shop} • ${city}`);

  const inputs = ["-loop", "1", "-t", "28", "-i", productPath || logoPath];
  const hasLogo = Boolean(logoPath && fs.existsSync(logoPath));
  if (hasLogo) inputs.push("-loop", "1", "-t", "28", "-i", logoPath);
  inputs.push("-i", audioPath);

  const audioIdx = hasLogo ? 2 : 1;
  const filterParts = [
    "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1[bg]",
  ];

  let lastVideo = "bg";
  if (hasLogo) {
    filterParts.push(
      "[1:v]scale=160:160:force_original_aspect_ratio=decrease[logo]",
      `[${lastVideo}][logo]overlay=48:48[v1]`
    );
    lastVideo = "v1";
  }

  filterParts.push(
    `[${lastVideo}]drawbox=x=0:y=1380:w=1080:h=540:color=black@0.65:t=fill,` +
      `drawtext=text='${hook}':fontcolor=yellow:fontsize=46:x=(w-text_w)/2:y=1470:box=0,` +
      `drawtext=text='${shop} • ${city}':fontcolor=white:fontsize=38:x=(w-text_w)/2:y=1640:box=0,` +
      `drawtext=text='${cta}':fontcolor=#4ade80:fontsize=34:x=(w-text_w)/2:y=1740:box=0[vout]`
  );

  execFileSync(
    "ffmpeg",
    [
      "-y",
      ...inputs,
      "-filter_complex",
      filterParts.join(";"),
      "-map",
      "[vout]",
      "-map",
      `${audioIdx}:a`,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-pix_fmt",
      "yuv420p",
      "-r",
      "30",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-shortest",
      "-movflags",
      "+faststart",
      outMp4Path,
    ],
    { stdio: "pipe" }
  );
}

async function uploadToR2(filePath, key, contentType) {
  const body = fs.readFileSync(filePath);
  await r2.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );
  return R2_PUBLIC_BASE ? `${R2_PUBLIC_BASE}/${key}` : key;
}

async function refundCredit(job) {
  const { data: biz } = await supabase
    .from("businesses")
    .select("reel_credits")
    .eq("id", job.business_id)
    .single();

  const current = Number(biz?.reel_credits ?? 0);
  await supabase
    .from("businesses")
    .update({ reel_credits: current + 1 })
    .eq("id", job.business_id);

  await supabase.from("credit_ledger").insert({
    business_id: job.business_id,
    job_id: job.id,
    delta: 1,
    reason: "render_refund",
  });
}

async function processOneJob(job) {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), `reel-${job.id}-`));
  const startedAt = Date.now();
  const scriptJson = job.script_json || {};

  try {
    await supabase
      .from("reel_jobs")
      .update({ status: "voice_rendering", updated_at: new Date().toISOString() })
      .eq("id", job.id);

    const ttsText = scriptJson.voiceover_tts || scriptJson.voiceover || "";
    const audioPath = path.join(workDir, "voice.mp3");
    await synthesizeVoiceToFile(ttsText, scriptJson.language, audioPath);

    await supabase
      .from("reel_jobs")
      .update({ status: "video_rendering", updated_at: new Date().toISOString() })
      .eq("id", job.id);

    const logoPath = path.join(workDir, "logo.png");
    const productPath = path.join(workDir, "product.jpg");
    const hasLogo = await downloadIfHttp(scriptJson.logo_url, logoPath);
    const firstPhoto = Array.isArray(scriptJson.product_photos)
      ? scriptJson.product_photos[0]
      : "";
    const hasProduct = await downloadIfHttp(firstPhoto, productPath);

    if (!hasLogo && !hasProduct) {
      throw new Error("No valid logo_url or product_photos asset downloaded.");
    }

    const mp4Path = path.join(workDir, "reel.mp4");
    renderVerticalMp4({
      audioPath,
      logoPath: hasLogo ? logoPath : null,
      productPath: hasProduct ? productPath : null,
      scriptJson,
      outMp4Path: mp4Path,
    });

    const audioKey = `reels/${job.business_id}/${job.id}/voice.mp3`;
    const videoKey = `reels/${job.business_id}/${job.id}/reel.mp4`;
    const audioUrl = await uploadToR2(audioPath, audioKey, "audio/mpeg");
    const videoUrl = await uploadToR2(mp4Path, videoKey, "video/mp4");

    const durationSec = Math.round((Date.now() - startedAt) / 1000);
    await supabase
      .from("reel_jobs")
      .update({
        status: "ready",
        audio_url: audioUrl,
        video_url: videoUrl,
        error_log: `rendered_in_${durationSec}s`,
        updated_at: new Date().toISOString(),
      })
      .eq("id", job.id);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const nextRetries = Number(job.retries ?? 0) + 1;

    if (nextRetries <= 1) {
      // One automatic retry
      await supabase
        .from("reel_jobs")
        .update({
          status: "queued",
          retries: nextRetries,
          error_log: `retry_1: ${msg}`,
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);
    } else {
      await supabase
        .from("reel_jobs")
        .update({
          status: "failed",
          retries: nextRetries,
          error_log: msg,
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);
      await refundCredit(job);
    }
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

async function runOnce() {
  const { data: jobs, error } = await supabase
    .from("reel_jobs")
    .select("*")
    .eq("status", "queued")
    .order("created_at", { ascending: true })
    .limit(1);

  if (error || !jobs || jobs.length === 0) return;
  await processOneJob(jobs[0]);
}

async function main() {
  const once = process.argv.includes("--once");
  if (once) {
    await runOnce();
    return;
  }
  while (true) {
    await runOnce();
    await new Promise((r) => setTimeout(r, 4000));
  }
}

main();
