import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = String(body?.prompt || "").trim();

    if (!prompt) {
      return NextResponse.json(
        { error: "Video prompt is required" },
        { status: 400 }
      );
    }

    const falKey = process.env.FAL_KEY;
    if (!falKey) {
      return NextResponse.json(
        {
          error:
            "FAL_KEY missing hai. Vercel / .env.local mein FAL_KEY add karein.",
        },
        { status: 500 }
      );
    }

    // fal.ai video endpoint (apne preferred video model endpoint se adjust kar sakte hain)
    const response = await fetch("https://fal.run/fal-ai/kling-video/v1.6/pro/text-to-video", {
      method: "POST",
      headers: {
        Authorization: `Key ${falKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        duration: "5",
        aspect_ratio: "9:16",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.detail || data?.error || "AI video generation failed" },
        { status: response.status }
      );
    }

    const videoUrl =
      data?.video?.url ||
      data?.output?.video_url ||
      data?.video_url ||
      "";

    if (!videoUrl) {
      return NextResponse.json(
        { error: "Video URL response mein nahi mila" },
        { status: 502 }
      );
    }

    return NextResponse.json({ videoUrl });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unexpected error generating video",
      },
      { status: 500 }
    );
  }
}
