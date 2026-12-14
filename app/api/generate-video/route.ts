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
            "FAL_KEY missing hai. Vercel Environment Variables mein FAL_KEY set karke redeploy karein.",
        },
        { status: 500 }
      );
    }

    const response = await fetch("https://fal.run/fal-ai/veo3.1", {
      method: "POST",
      headers: {
        Authorization: `Key ${falKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        aspect_ratio: "9:16",
        duration: "8s",
        generate_audio: true,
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
        { error: "Response mein videoUrl nahi aaya" },
        { status: 502 }
      );
    }

    return NextResponse.json({ videoUrl });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Error generating AI video",
      },
      { status: 500 }
    );
  }
}
