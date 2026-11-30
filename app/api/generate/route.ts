import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessName, category, topic, location, language, tone } = body;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: '[LIVE-V3] GEMINI_API_KEY missing' },
        { status: 500 }
      );
    }

    const shop = businessName || 'Our Shop';
    const loc = location || 'India';
    const lang = language || 'English';
    const item = topic || 'New Collection';
    const style = tone || 'Friendly';

    const prompt = `Write engaging social media content in ${lang} for business "${shop}" (category: ${category || 'Retail'}, location: ${loc}, tone: ${style}) promoting "${item}".
Return ONLY JSON with keys: "hook", "reelScript", "caption", "hashtags".`;

    const models = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
    let lastErr = 'No model responded';

    for (const model of models) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const clean = raw
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        let parsed: any;
        try {
          parsed = JSON.parse(clean);
        } catch {
          parsed = {
            hook: `${item} at ${shop}, ${loc}!`,
            reelScript: clean,
            caption: clean,
            hashtags: `#${shop.replace(/\s+/g, '')} #${loc.replace(/\s+/g, '')}`,
          };
        }
        return NextResponse.json({
          result: {
            hook: parsed.hook || '',
            reelScript: parsed.reelScript || '',
            caption: parsed.caption || '',
            hashtags: Array.isArray(parsed.hashtags)
              ? parsed.hashtags.join(' ')
              : parsed.hashtags || '',
          },
        });
      }
      lastErr = `${model}: ${data?.error?.message || res.status}`;
    }

    const safeErr = String(lastErr).replace(/gemma[^\s:)]*/gi, 'gemini-fallback');
    return NextResponse.json(
      { error: `[LIVE-V3] ${safeErr}` },
      { status: 500 }
    );
  } catch (err: any) {
    const safeMsg = String(err?.message || 'Server error').replace(
      /gemma[^\s:)]*/gi,
      'gemini-fallback'
    );
    return NextResponse.json(
      { error: `[LIVE-V3] ${safeMsg}` },
      { status: 500 }
    );
  }
}
